const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(express.static('public'));

const users = new Map();

io.on('connection', (socket) => {
  console.log('کاربر وصل شد:', socket.id);

  socket.on('join', (data) => {
    users.set(socket.id, {
      id: socket.id,
      name: data.name || 'ناشناس',
      role: data.role || 'student',
      handRaised: false
    });
    io.emit('user-list', Array.from(users.values()));
  });

  socket.on('hand', (data) => {
    const user = users.get(socket.id);
    if (user) {
      user.handRaised = data.handRaised;
      io.emit('user-list', Array.from(users.values()));
    }
  });

  socket.on('lower-all-hands', () => {
    const user = users.get(socket.id);
    if (user && user.role === 'teacher') {
      users.forEach(u => u.handRaised = false);
      io.emit('user-list', Array.from(users.values()));
      io.emit('lower-all-hands');
    }
  });

  socket.on('draw', (data) => {
    socket.broadcast.emit('draw', data);
  });

  socket.on('clear-board', () => {
    socket.broadcast.emit('clear-board');
  });

  socket.on('chat', (data) => {
    io.emit('chat', data);
  });

  socket.on('kick', (data) => {
    const requester = users.get(socket.id);
    if (!requester || requester.role !== 'teacher') return;
    for (const [id, u] of users.entries()) {
      if (u.name === data.targetName && id !== socket.id) {
        io.to(id).emit('kicked', { name: u.name });
        users.delete(id);
        io.emit('user-list', Array.from(users.values()));
        break;
      }
    }
  });

  socket.on('disconnect', () => {
    users.delete(socket.id);
    io.emit('user-list', Array.from(users.values()));
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`سرور کلاس در پورت ${PORT} اجرا می‌شود`);
});
