const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

// سرو کردن فایل‌های استاتیک از پوشه public
app.use(express.static('public'));

// ذخیره کاربران آنلاین
const users = new Map(); // socket.id -> { id, name, role, handRaised }

io.on('connection', (socket) => {
  console.log('کاربر وصل شد:', socket.id);

  // کاربر وارد اتاق می‌شود
  socket.on('join', (data) => {
    console.log('ورود:', data);
    users.set(socket.id, {
      id: socket.id,
      name: data.name || 'ناشناس',
      role: data.role || 'student',
      handRaised: false
    });
    io.emit('user-list', Array.from(users.values()));
  });

  // بلند کردن / پایین آوردن دست
  socket.on('hand', (data) => {
    const user = users.get(socket.id);
    if (user) {
      user.handRaised = data.handRaised;
      io.emit('user-list', Array.from(users.values()));
    }
  });

  // پایین آوردن همهٔ دست‌ها (فقط معلم)
  socket.on('lower-all-hands', () => {
    const user = users.get(socket.id);
    if (user && user.role === 'teacher') {
      users.forEach(u => u.handRaised = false);
      io.emit('user-list', Array.from(users.values()));
      io.emit('lower-all-hands');
    }
  });

  // رسم روی وایت‌برد
  socket.on('draw', (data) => {
    socket.broadcast.emit('draw', data);
  });

  // پاک کردن وایت‌برد
  socket.on('clear-board', () => {
    socket.broadcast.emit('clear-board');
  });

  // پیام چت
  socket.on('chat', (data) => {
    io.emit('chat', data);
  });

  // بیرون انداختن کاربر (فقط معلم)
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

  // قطع اتصال
  socket.on('disconnect', () => {
    console.log('کاربر قطع شد:', socket.id);
    users.delete(socket.id);
    io.emit('user-list', Array.from(users.values()));
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`سرور کلاس در پورت ${PORT} اجرا می‌شود`);
});
