const express = require('express');
const http = require('http');
const path = require('path');
const crypto = require('crypto');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
  maxHttpBufferSize: 15 * 1024 * 1024
});

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

// ورود معلم فقط در سرور بررسی می‌شود. رمز را در Render با نام TEACHER_PASSWORD تنظیم کنید.
const loginAttempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const SESSION_MS = 12 * 60 * 60 * 1000;

function safeEqual(a, b) {
  const left = Buffer.from(String(a || ''), 'utf8');
  const right = Buffer.from(String(b || ''), 'utf8');
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function signToken(payload) {
  const secret = process.env.TEACHER_SESSION_SECRET || process.env.TEACHER_PASSWORD;
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${signature}`;
}

function verifyToken(token) {
  if (!process.env.TEACHER_PASSWORD || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const secret = process.env.TEACHER_SESSION_SECRET || process.env.TEACHER_PASSWORD;
  const expected = crypto.createHmac('sha256', secret).update(parts[0]).digest('base64url');
  if (!safeEqual(parts[1], expected)) return false;

  try {
    const payload = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    return payload.role === 'teacher' &&
      Number.isFinite(payload.exp) &&
      payload.exp > Date.now();
  } catch (_err) {
    return false;
  }
}

app.post('/api/teacher-login', (req, res) => {
  const now = Date.now();
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  let record = loginAttempts.get(ip);

  if (!record || now - record.startedAt > WINDOW_MS) {
    record = { count: 0, startedAt: now };
    loginAttempts.set(ip, record);
  }

  if (record.count >= MAX_ATTEMPTS) {
    return res.status(429).json({
      message: 'تعداد تلاش‌ها زیاد است. ۱۵ دقیقه دیگر دوباره امتحان کنید.'
    });
  }

  const configuredPassword = process.env.TEACHER_PASSWORD;
  if (!configuredPassword) {
    return res.status(503).json({
      message: 'ورود معلم هنوز در تنظیمات سرور فعال نشده است.'
    });
  }

  if (!safeEqual(req.body && req.body.password, configuredPassword)) {
    record.count += 1;
    return res.status(401).json({ message: 'رمز عبور اشتباه است.' });
  }

  loginAttempts.delete(ip);
  const token = signToken({
    role: 'teacher',
    exp: now + SESSION_MS,
    nonce: crypto.randomBytes(12).toString('hex')
  });

  res.json({ token, expiresIn: SESSION_MS });
});

const users = new Map();
let attendance = { active: false, list: [] };
let sharedFile = { active: false, url: '', page: 1, name: '', ownerId: '' };

// نقش معلم از توکن معتبر سرور می‌آید و هرگز از اطلاعات ارسالی مرورگر پذیرفته نمی‌شود.
io.use((socket, next) => {
  const isTeacher = verifyToken(
    socket.handshake && socket.handshake.auth && socket.handshake.auth.teacherToken
  );
  socket.data.isTeacher = isTeacher;
  next();
});

function canControlOthers(user) {
  if (!user) return false;
  if (user.role === 'teacher') return true;
  if (user.access && (user.access.full || user.access.limited)) return true;
  return false;
}

function canUseMedia(user, kind) {
  if (!user) return false;
  if (user.role === 'teacher') return true;
  if (!user.access) return false;
  if (user.access.full || user.access.limited) return true;
  return user.access.single === kind;
}

function isJoined(socket) {
  return users.has(socket.id);
}

function cleanText(value, maxLength = 300) {
  return String(value || '').trim().slice(0, maxLength);
}

io.on('connection', (socket) => {
  socket.on('join', (data = {}) => {
    const name = cleanText(data.name, 60);
    if (!name) {
      socket.emit('join-error', { message: 'نام معتبر نیست.' });
      return;
    }

    const user = {
      id: socket.id,
      name,
      role: socket.data.isTeacher ? 'teacher' : 'student',
      handRaised: false,
      access: { full: false, limited: false, single: null }
    };

    users.set(socket.id, user);
    io.emit('user-list', Array.from(users.values()));
    socket.emit('access-state', user.access);

    if (attendance.active) {
      socket.emit('attendance-started');
      socket.emit('attendance-marked', { list: attendance.list });
    }

    if (sharedFile.active) {
      setTimeout(() => {
        if (users.has(socket.id) && sharedFile.active) {
          socket.emit('file-share-started', sharedFile);
        }
      }, 1500);
    }
  });

  socket.on('file-share-start', (payload = {}) => {
    const user = users.get(socket.id);
    if (!user || !canUseMedia(user, 'share')) return;
    const url = typeof payload.url === 'string' ? payload.url : '';
    if (!url.startsWith('data:application/pdf;base64,') || url.length > 14 * 1024 * 1024) {
      socket.emit('file-share-error', { message: 'فایل PDF معتبر نیست یا حجم آن زیاد است.' });
      return;
    }
    sharedFile = {
      active: true,
      url,
      page: 1,
      name: cleanText(payload.name, 120) || 'document.pdf',
      ownerId: socket.id
    };
    io.emit('file-share-started', sharedFile);
  });

  socket.on('file-share-page', (payload = {}) => {
    const user = users.get(socket.id);
    if (!user || !canUseMedia(user, 'share') || !sharedFile.active) return;
    const page = Number(payload.page);
    if (!Number.isInteger(page) || page < 1 || page > 1000) return;
    sharedFile.page = page;
    io.emit('file-share-page', { page });
  });

  socket.on('file-share-stop', () => {
    const user = users.get(socket.id);
    if (!user || !canUseMedia(user, 'share')) return;
    if (sharedFile.ownerId && sharedFile.ownerId !== socket.id && user.role !== 'teacher') return;
    sharedFile = { active: false, url: '', page: 1, name: '', ownerId: '' };
    io.emit('file-share-stopped');
  });

  socket.on('private-chat', (payload = {}) => {
    const user = users.get(socket.id);
    const targetId = cleanText(payload.to, 100);
    const text = cleanText(payload.text, 2000);
    if (!user || !targetId || !text || !users.has(targetId)) return;
    io.to(targetId).emit('private-chat', {
      from: socket.id,
      fromName: user.name,
      text
    });
    socket.emit('private-chat-sent', { to: targetId, text });
  });

  socket.on('webrtc-offer', (payload = {}) => {
    if (!isJoined(socket) || !users.has(payload.targetId)) return;
    io.to(payload.targetId).emit('webrtc-offer', {
      fromId: socket.id,
      sdp: payload.sdp
    });
  });

  socket.on('webrtc-answer', (payload = {}) => {
    if (!isJoined(socket) || !users.has(payload.targetId)) return;
    io.to(payload.targetId).emit('webrtc-answer', {
      fromId: socket.id,
      sdp: payload.sdp
    });
  });

  socket.on('webrtc-ice-candidate', (payload = {}) => {
    if (!isJoined(socket) || !users.has(payload.targetId)) return;
    io.to(payload.targetId).emit('webrtc-ice-candidate', {
      fromId: socket.id,
      candidate: payload.candidate
    });
  });

  socket.on('request-stream', (payload = {}) => {
    if (!isJoined(socket) || !users.has(payload.targetId)) return;
    io.to(payload.targetId).emit('request-stream', { fromId: socket.id });
  });

  socket.on('ice-restart-request', (payload = {}) => {
    if (!isJoined(socket) || !users.has(payload.targetId)) return;
    io.to(payload.targetId).emit('ice-restart-request', { fromId: socket.id });
  });

  socket.on('hand', (data = {}) => {
    const user = users.get(socket.id);
    if (user) {
      user.handRaised = Boolean(data.handRaised);
      io.emit('user-list', Array.from(users.values()));
    }
  });

  socket.on('lower-all-hands', () => {
    const user = users.get(socket.id);
    if (user && user.role === 'teacher') {
      users.forEach((item) => { item.handRaised = false; });
      io.emit('user-list', Array.from(users.values()));
      io.emit('lower-all-hands');
    }
  });

  socket.on('draw', (data = {}) => {
    const user = users.get(socket.id);
    if (user && canUseMedia(user, 'mic')) {
      socket.broadcast.emit('draw', data);
    }
  });

  socket.on('chat', (data = {}) => {
    const user = users.get(socket.id);
    const message = cleanText(data.text, 2000);
    if (!user || !message) return;
    io.emit('chat', { name: user.name, text: message });
  });

  socket.on('grant-access', (payload = {}) => {
    const requester = users.get(socket.id);
    if (!requester || requester.role !== 'teacher') {
      socket.emit('access-error', { message: 'فقط معلم می‌تواند دسترسی بدهد.' });
      return;
    }

    const target = users.get(payload.targetId);
    if (!target || target.role === 'teacher') return;

    if (payload.type === 'full') {
      target.access = { full: true, limited: false, single: null };
    } else if (payload.type === 'limited') {
      target.access = { full: false, limited: true, single: null };
    } else if (payload.type === 'single' &&
      ['mic', 'cam', 'share'].includes(payload.single)) {
      target.access = { full: false, limited: false, single: payload.single };
    } else if (payload.type === 'revoke') {
      target.access = { full: false, limited: false, single: null };
    } else {
      return;
    }

    io.to(payload.targetId).emit('access-state', target.access);
    io.emit('user-list', Array.from(users.values()));
    socket.emit('access-granted', {
      name: target.name,
      type: payload.type,
      single: payload.single
    });
  });

  socket.on('kick', (data = {}) => {
    const requester = users.get(socket.id);
    if (!requester || requester.role !== 'teacher') return;

    const targetName = cleanText(data.targetName, 60);
    for (const [id, user] of users.entries()) {
      if (user.name === targetName && id !== socket.id && user.role !== 'teacher') {
        io.to(id).emit('kicked', { name: user.name });
        users.delete(id);
        io.sockets.sockets.get(id)?.disconnect(true);
        io.emit('user-list', Array.from(users.values()));
        break;
      }
    }
  });

  socket.on('attendance-start', () => {
    const user = users.get(socket.id);
    if (!user || user.role !== 'teacher') return;
    attendance = { active: true, list: [] };
    io.emit('attendance-started');
    io.emit('attendance-marked', { list: attendance.list });
  });

  socket.on('attendance-mark', () => {
    if (!attendance.active) return;
    const user = users.get(socket.id);
    if (!user || user.role !== 'student') return;
    if (attendance.list.some((item) => item.id === socket.id)) return;

    const time = new Date().toLocaleTimeString('fa-IR', {
      hour: '2-digit',
      minute: '2-digit'
    });
    attendance.list.push({ id: socket.id, name: user.name, time });
    io.emit('attendance-marked', { list: attendance.list });
  });

  socket.on('attendance-close', () => {
    const user = users.get(socket.id);
    if (!user || user.role !== 'teacher') return;
    attendance.active = false;
    io.emit('attendance-closed');
  });

  socket.on('disconnect', () => {
    users.delete(socket.id);
    if (sharedFile.active && sharedFile.ownerId === socket.id) {
      sharedFile = { active: false, url: '', page: 1, name: '', ownerId: '' };
      io.emit('file-share-stopped');
    }
    io.emit('user-list', Array.from(users.values()));
  });
});

setInterval(() => {
  io.emit('keep-alive', { ts: Date.now() });
}, 10 * 60 * 1000);

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`سرور کلاس در پورت ${PORT} اجرا می‌شود`);
});
