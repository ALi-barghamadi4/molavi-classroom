const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(express.static(path.join(__dirname, 'public')));

const users = new Map();
let attendance = { active: false, list: [] };
let sharedFile = { active: false, url: '', page: 1, name: '' };

function canControlOthers(u) {
  if (!u) return false;
  if (u.role === 'teacher') return true;
  if (u.access && (u.access.full || u.access.limited)) return true;
  return false;
}
function canUseMedia(u, kind) {
  if (!u) return false;
  if (u.role === 'teacher') return true;
  if (!u.access) return false;
  if (u.access.full || u.access.limited) return true;
  if (u.access.single === kind) return true;
  return false;
}

io.on('connection', (socket) => {
  // ===== نمایش فایل =====
  socket.on('file-share-start', (payload) => {
    const user = users.get(socket.id);
    if (!user || !canUseMedia(user, 'share')) return;
    sharedFile = { active: true, url: payload.url, page: 1, name: payload.name };
    io.emit('file-share-started', sharedFile);
  });

  socket.on('file-share-page', (payload) => {
    const user = users.get(socket.id);
    if (!user || !canUseMedia(user, 'share')) return;
    if (!sharedFile.active) return;
    sharedFile.page = payload.page;
    io.emit('file-share-page', { page: payload.page });
  });

  socket.on('file-share-stop', () => {
    const user = users.get(socket.id);
    if (!user || !canUseMedia(user, 'share')) return;
    sharedFile = { active: false, url: '', page: 1, name: '' };
    io.emit('file-share-stopped');
  });

  // ===== چت خصوصی =====
  socket.on('private-chat', (payload) => {
    io.to(payload.to).emit('private-chat', { from: socket.id, fromName: payload.fromName, text: payload.text });
    socket.emit('private-chat-sent', { to: payload.to, text: payload.text });
  });

  // ===== ورود کاربر =====
  socket.on('join', (data) => {
    users.set(socket.id, {
      id: socket.id, name: data.name || 'ناشناس', role: data.role || 'student',
      handRaised: false, access: { full: false, limited: false, single: null }
    });
    io.emit('user-list', Array.from(users.values()));
    socket.emit('access-state', users.get(socket.id).access);

    if (attendance.active) {
      socket.emit('attendance-started');
      socket.emit('attendance-marked', { list: attendance.list });
    }
    if (sharedFile.active) {
      setTimeout(() => {
        socket.emit('file-share-started', sharedFile);
      }, 1500);
    }
  });

  // ===== WebRTC Signaling =====
  socket.on('webrtc-offer', (payload) => {
    io.to(payload.targetId).emit('webrtc-offer', { fromId: socket.id, sdp: payload.sdp });
  });
  socket.on('webrtc-answer', (payload) => {
    io.to(payload.targetId).emit('webrtc-answer', { fromId: socket.id, sdp: payload.sdp });
  });
  socket.on('webrtc-ice-candidate', (payload) => {
    io.to(payload.targetId).emit('webrtc-ice-candidate', { fromId: socket.id, candidate: payload.candidate });
  });
  socket.on('request-stream', (payload) => {
    io.to(payload.targetId).emit('request-stream', { fromId: socket.id });
  });
  socket.on('ice-restart-request', (payload) => {
    io.to(payload.targetId).emit('ice-restart-request', { fromId: socket.id });
  });

  // ===== دست بلند =====
  socket.on('hand', (data) => {
    const user = users.get(socket.id);
    if (user) {
      user.handRaised = data.handRaised;
      io.emit('user-list', Array.from(users.values()));
    }
  });

  socket.on('lower-all-hands', () => {
    const user = users.get(socket.id);
    if (canControlOthers(user)) {
      users.forEach(u => u.handRaised = false);
      io.emit('user-list', Array.from(users.values()));
      io.emit('lower-all-hands');
    }
  });

  // ===== چت عمومی =====
  socket.on('chat', (data) => {
    io.emit('chat', data);
  });

  // ===== اعطای دسترسی =====
  socket.on('grant-access', (payload) => {
    const requester = users.get(socket.id);
    if (!requester || requester.role !== 'teacher') {
      socket.emit('access-error', { message: 'فقط معلم می‌تواند دسترسی بدهد.' });
      return;
    }
    const target = users.get(payload.targetId);
    if (!target) return;

    if (payload.type === 'full') target.access = { full: true, limited: false, single: null };
    else if (payload.type === 'limited') target.access = { full: false, limited: true, single: null };
    else if (payload.type === 'single') target.access = { full: false, limited: false, single: payload.single };
    else if (payload.type === 'revoke') target.access = { full: false, limited: false, single: null };

    io.to(payload.targetId).emit('access-state', target.access);
    io.emit('user-list', Array.from(users.values()));
    io.to(socket.id).emit('access-granted', { name: target.name, type: payload.type, single: payload.single });
  });

  // ===== اخراج =====
  socket.on('kick', (data) => {
    const requester = users.get(socket.id);
    if (!canControlOthers(requester)) return;
    for (const [id, u] of users.entries()) {
      if (u.name === data.targetName && id !== socket.id) {
        io.to(id).emit('kicked', { name: u.name });
        users.delete(id);
        io.emit('user-list', Array.from(users.values()));
        break;
      }
    }
  });

  // ===== حضور و غیاب =====
  socket.on('attendance-start', () => {
    const user = users.get(socket.id);
    if (!user || user.role !== 'teacher') return;
    attendance = { active: true, list: [] };
    io.emit('attendance-started');
    io.emit('attendance-marked', { list: attendance.list });
  });

  socket.on('attendance-mark', (data) => {
    if (!attendance.active) return;
    const user = users.get(socket.id);
    if (!user) return;
    if (attendance.list.find(a => a.name === user.name)) return;
    const now = new Date();
    const time = now.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    attendance.list.push({ name: user.name, time: time });
    io.emit('attendance-marked', { list: attendance.list });
  });

  socket.on('attendance-close', () => {
    const user = users.get(socket.id);
    if (!user || user.role !== 'teacher') return;
    attendance.active = false;
    io.emit('attendance-closed');
  });

  // ===== قطع اتصال =====
  socket.on('disconnect', () => {
    users.delete(socket.id);
    io.emit('user-list', Array.from(users.values()));
  });
});

// Keep-alive برای جلوگیری از خواب رفتن Render (هر ۱۰ دقیقه)
setInterval(() => {
  io.emit('keep-alive', { ts: Date.now() });
}, 10 * 60 * 1000);

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`سرور کلاس در پورت ${PORT} اجرا می‌شود`);
});
