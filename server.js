'use strict';

const express = require('express');
const http = require('http');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.ALLOWED_ORIGIN || '*', methods: ['GET', 'POST'] },
  maxHttpBufferSize: 1e6
});

const PUBLIC_DIR = path.join(__dirname, 'public');
const UPLOAD_DIR = path.join(PUBLIC_DIR, 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const users = new Map();
let attendance = { active: false, list: [] };
let sharedFile = { active: false, url: '', page: 1, name: '', ownerId: '', diskPath: '', ext: '', locked: false };
let chatState = { locked: false, privateToTeacher: false };
let drawingStrokes = []; // برای ذخیره خطوط کشیده شده روی فایل

app.get('/health', (_req, res) => res.json({ ok: true }));

function cleanName(value, max = 40) {
  return String(value || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, max);
}
function isTeacher(user) { return !!user && user.role === 'teacher'; }
function canControlOthers(user) { return isTeacher(user); }
function canUseMedia(user, kind) {
  if (!user) return false;
  if (isTeacher(user)) return true;
  const access = user.access || {};
  return !!(access.full || access.limited || access.single === kind);
}
function publicUsers() {
  return Array.from(users.values()).map(({ id, name, role, handRaised, access }) => ({ id, name, role, handRaised, access }));
}
function clearSharedFile() {
  if (sharedFile.diskPath) fs.promises.unlink(sharedFile.diskPath).catch(() => {});
  sharedFile = { active: false, url: '', page: 1, name: '', ownerId: '', diskPath: '', ext: '', locked: false };
  drawingStrokes = [];
}
function validTarget(socket, targetId) {
  return typeof targetId === 'string' && targetId !== socket.id && users.has(targetId);
}

const ALLOWED_MIME = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.ms-excel': 'xls',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.ms-powerpoint': 'ppt',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
  'audio/mpeg': 'mp3',
  'audio/wav': 'wav',
  'audio/ogg': 'ogg'
};

app.post('/api/presentations', express.raw({ type: '*/*', limit: '50mb' }), async (req, res) => {
  const socketId = req.get('X-Socket-Id');
  const user = users.get(socketId);
  if (!user || !canUseMedia(user, 'file')) return res.status(403).json({ error: 'اجازه بارگذاری فایل را ندارید.' });
  const contentType = (req.get('Content-Type') || '').split(';')[0].trim();
  const ext = ALLOWED_MIME[contentType];
  if (!ext) return res.status(400).json({ error: 'نوع فایل مجاز نیست.' });
  if (!Buffer.isBuffer(req.body) || req.body.length < 8) return res.status(400).json({ error: 'فایل معتبر نیست.' });
  if (req.body.length > 50 * 1024 * 1024) return res.status(400).json({ error: 'حجم فایل بیش از ۵۰ مگابایت است.' });
  const id = crypto.randomBytes(18).toString('hex');
  const diskPath = path.join(UPLOAD_DIR, `${id}.${ext}`);
  try {
    await fs.promises.writeFile(diskPath, req.body, { flag: 'wx' });
    res.json({ url: `/uploads/${id}.${ext}`, ext: ext });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'ذخیره فایل انجام نشد.' });
  }
});

app.use(express.static(PUBLIC_DIR, { etag: true, maxAge: '1h' }));

io.on('connection', (socket) => {
  socket.on('join', (data = {}) => {
    if (users.has(socket.id)) return;
    const name = cleanName(data.name, 40);
    if (name.length < 2) return socket.emit('join-error', { message: 'نام باید حداقل ۲ حرف باشد.' });

    let role = 'student';
    if (data.role === 'teacher') {
      const expected = process.env.TEACHER_PASSWORD;
      const supplied = Buffer.from(typeof data.password === 'string' ? data.password : '');
      const expectedBuffer = Buffer.from(expected || '');
      if (!expected || supplied.length !== expectedBuffer.length || !crypto.timingSafeEqual(supplied, expectedBuffer)) {
        return socket.emit('join-error', { message: 'رمز معلم اشتباه است یا در سرور تنظیم نشده است.' });
      }
      role = 'teacher';
    }

    const user = {
      id: socket.id, name, role, handRaised: false,
      access: { full: false, limited: false, single: null }
    };
    users.set(socket.id, user);
    socket.emit('join-success', { name: user.name, role: user.role });
    socket.emit('access-state', user.access);
    io.emit('user-list', publicUsers());

    if (attendance.active) {
      socket.emit('attendance-started');
      socket.emit('attendance-marked', { list: attendance.list });
    }
    if (sharedFile.active) socket.emit('file-share-started', {
      active: true, url: sharedFile.url, page: sharedFile.page, name: sharedFile.name,
      ownerId: sharedFile.ownerId, ext: sharedFile.ext, locked: sharedFile.locked,
      strokes: drawingStrokes
    });
    socket.emit('chat-state', chatState);
  });

  socket.on('file-share-start', (payload = {}) => {
    const user = users.get(socket.id);
    if (!canUseMedia(user, 'file')) return;
    if (typeof payload.url !== 'string' || !/^\/uploads\/[a-f0-9]{36}\.(pdf|docx?|xlsx?|pptx?|jpe?g|png|gif|webp|mp4|webm|mp3|wav|ogg)$/.test(payload.url)) return;
    if (sharedFile.active && sharedFile.diskPath) clearSharedFile();
    const diskPath = path.join(UPLOAD_DIR, path.basename(payload.url));
    if (!fs.existsSync(diskPath)) return;
    const ext = payload.url.split('.').pop();
    sharedFile = {
      active: true, url: payload.url, page: 1, name: cleanName(payload.name, 120) || 'file',
      ownerId: socket.id, diskPath, ext, locked: false
    };
    drawingStrokes = [];
    io.emit('file-share-started', {
      active: true, url: sharedFile.url, page: 1, name: sharedFile.name,
      ownerId: sharedFile.ownerId, ext: sharedFile.ext, locked: false, strokes: []
    });
  });

  socket.on('file-share-page', (payload = {}) => {
    const user = users.get(socket.id);
    if (!sharedFile.active || !user || (sharedFile.ownerId !== socket.id && !isTeacher(user))) return;
    const page = Number(payload.page);
    if (!Number.isInteger(page) || page < 1 || page > 1000) return;
    sharedFile.page = page;
    drawingStrokes = [];
    io.emit('file-share-page', { page });
    io.emit('drawing-cleared');
  });

  socket.on('file-share-stop', () => {
    const user = users.get(socket.id);
    if (!sharedFile.active || !user || (sharedFile.ownerId !== socket.id && !isTeacher(user))) return;
    clearSharedFile();
    io.emit('file-share-stopped');
  });

  // ===== کشیدن روی فایل =====
  socket.on('draw-stroke', (payload = {}) => {
    const user = users.get(socket.id);
    if (!user || !isTeacher(user)) return;
    if (!sharedFile.active) return;
    if (!payload.stroke || typeof payload.stroke !== 'object') return;
    drawingStrokes.push(payload.stroke);
    socket.broadcast.emit('draw-stroke', payload.stroke);
  });

  socket.on('clear-drawing', () => {
    const user = users.get(socket.id);
    if (!user || !isTeacher(user)) return;
    drawingStrokes = [];
    io.emit('drawing-cleared');
  });

  // ===== کنترل چت =====
  socket.on('chat-lock', (payload = {}) => {
    const user = users.get(socket.id);
    if (!isTeacher(user)) return;
    chatState.locked = !!payload.locked;
    io.emit('chat-state', chatState);
  });

  socket.on('chat-private-teacher', (payload = {}) => {
    const user = users.get(socket.id);
    if (!isTeacher(user)) return;
    chatState.privateToTeacher = !!payload.privateToTeacher;
    io.emit('chat-state', chatState);
  });

  socket.on('delete-message', (payload = {}) => {
    const user = users.get(socket.id);
    if (!user) return;
    if (typeof payload.messageId !== 'string') return;
    // معلم می‌تواند هر پیامی را حذف کند؛ دانش‌آموز فقط پیام خودش را
    io.emit('message-deleted', { messageId: payload.messageId, byTeacher: isTeacher(user) });
  });

  socket.on('edit-message', (payload = {}) => {
    const user = users.get(socket.id);
    if (!user) return;
    if (typeof payload.messageId !== 'string' || typeof payload.newText !== 'string') return;
    const newText = payload.newText.trim().slice(0, 2000);
    if (!newText) return;
    io.emit('message-edited', { messageId: payload.messageId, newText, byName: user.name });
  });

  // ===== چت =====
  socket.on('chat', (data = {}) => {
    const user = users.get(socket.id);
    const message = typeof data.text === 'string' ? data.text.trim().slice(0, 2000) : '';
    if (!user || !message) return;
    if (chatState.locked && !isTeacher(user)) return;

    const msg = {
      id: crypto.randomBytes(8).toString('hex'),
      name: user.name,
      role: user.role,
      text: message,
      ts: Date.now()
    };

    if (chatState.privateToTeacher && !isTeacher(user)) {
      // پیام فقط برای معلم‌ها ارسال می‌شود
      users.forEach((u, id) => {
        if (isTeacher(u)) io.to(id).emit('chat', msg);
      });
      socket.emit('chat', msg);
    } else {
      io.emit('chat', msg);
    }
  });

  // ===== بقیه رویدادها =====
  socket.on('private-chat', (payload = {}) => {
    const user = users.get(socket.id);
    if (!user || !validTarget(socket, payload.to)) return;
    const message = typeof payload.text === 'string' ? payload.text.trim().slice(0, 2000) : '';
    if (!message) return;
    io.to(payload.to).emit('private-chat', { from: socket.id, fromName: user.name, text: message });
    socket.emit('private-chat-sent', { to: payload.to, text: message });
  });

  for (const event of ['webrtc-offer', 'webrtc-answer']) {
    socket.on(event, (payload = {}) => {
      if (!users.has(socket.id) || !validTarget(socket, payload.targetId) || !payload.sdp) return;
      io.to(payload.targetId).emit(event, { fromId: socket.id, sdp: payload.sdp });
    });
  }
  socket.on('webrtc-ice-candidate', (payload = {}) => {
    if (!users.has(socket.id) || !validTarget(socket, payload.targetId) || !payload.candidate) return;
    io.to(payload.targetId).emit('webrtc-ice-candidate', { fromId: socket.id, candidate: payload.candidate });
  });
  for (const event of ['request-stream', 'ice-restart-request']) {
    socket.on(event, (payload = {}) => {
      if (!users.has(socket.id) || !validTarget(socket, payload.targetId)) return;
      io.to(payload.targetId).emit(event, { fromId: socket.id });
    });
  }

  socket.on('video-stopped', () => {
    if (!users.has(socket.id)) return;
    socket.broadcast.emit('video-stopped', { fromId: socket.id });
  });

  socket.on('hand', (data = {}) => {
    const user = users.get(socket.id);
    if (!user) return;
    user.handRaised = !!data.handRaised;
    io.emit('user-list', publicUsers());
  });

  socket.on('lower-all-hands', () => {
    if (!canControlOthers(users.get(socket.id))) return;
    users.forEach(user => { user.handRaised = false; });
    io.emit('user-list', publicUsers());
    io.emit('lower-all-hands');
  });

  socket.on('grant-access', (payload = {}) => {
    const requester = users.get(socket.id);
    if (!isTeacher(requester)) {
      socket.emit('access-error', { message: 'فقط معلم می‌تواند دسترسی بدهد.' });
      return;
    }
    const target = users.get(payload.targetId);
    if (!target || target.role === 'teacher') return;
    const allowedSingles = ['mic', 'cam', 'share', 'file', 'record'];
    if (payload.type === 'full') target.access = { full: true, limited: false, single: null };
    else if (payload.type === 'limited') target.access = { full: false, limited: true, single: null };
    else if (payload.type === 'single' && allowedSingles.includes(payload.single)) target.access = { full: false, limited: false, single: payload.single };
    else if (payload.type === 'revoke') target.access = { full: false, limited: false, single: null };
    else return;
    io.to(payload.targetId).emit('access-state', target.access);
    io.emit('user-list', publicUsers());
    socket.emit('access-granted', { name: target.name, type: payload.type, single: payload.single });
  });

  socket.on('kick', (data = {}) => {
    if (!canControlOthers(users.get(socket.id))) return;
    const target = users.get(data.targetId);
    if (!target || target.role === 'teacher') return;
    io.to(target.id).emit('kicked', { name: target.name });
    users.delete(target.id);
    io.sockets.sockets.get(target.id)?.disconnect(true);
    io.emit('user-list', publicUsers());
  });

  // ===== ضبط =====
  socket.on('recording-started', () => {
    const user = users.get(socket.id);
    if (!user || !isTeacher(user)) return;
    io.emit('recording-started', { by: user.name });
  });
  socket.on('recording-stopped', () => {
    const user = users.get(socket.id);
    if (!user || !isTeacher(user)) return;
    io.emit('recording-stopped', { by: user.name });
  });

  // ===== حضور و غیاب =====
  socket.on('attendance-start', () => {
    if (!isTeacher(users.get(socket.id))) return;
    attendance = { active: true, list: [] };
    io.emit('attendance-started');
    io.emit('attendance-marked', { list: attendance.list });
  });
  socket.on('attendance-mark', () => {
    const user = users.get(socket.id);
    if (!attendance.active || !user) return;
    if (attendance.list.some(item => item.id === socket.id)) return;
    const time = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    attendance.list.push({ id: socket.id, name: user.name, time });
    io.emit('attendance-marked', { list: attendance.list });
  });
  socket.on('attendance-close', () => {
    if (!isTeacher(users.get(socket.id))) return;
    attendance.active = false;
    io.emit('attendance-closed');
  });

  socket.on('disconnect', () => {
    users.delete(socket.id);
    if (sharedFile.active && sharedFile.ownerId === socket.id) {
      clearSharedFile();
      io.emit('file-share-stopped');
    }
    io.emit('user-list', publicUsers());
  });
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`سرور کلاس در پورت ${PORT} اجرا می‌شود`);
});
