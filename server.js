const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' } // در محیط تولید باید دامنه خودتان را بنویسید
});

// فایل‌های استاتیک فرانت‌اند را سرو کنید (HTML/CSS/JS خود را در پوشه public قرار دهید)
app.use(express.static('public'));

// ذخیره اطلاعات کاربران آنلاین
const onlineUsers = new Map(); // socket.id -> { name, role, isOp }

io.on('connection', (socket) => {
  console.log('متصل شد:', socket.id);

  // کاربر وارد کلاس می‌شود
  socket.on('user-join', (userData) => {
    onlineUsers.set(socket.id, {
      id: socket.id,
      name: userData.name,
      role: userData.role,
      isOp: userData.role === 'teacher',
      handRaised: false,
      mic: false,
      cam: false
    });
    // به همه اعلام کنید که لیست کاربران تغییر کرده است
    io.emit('user-list', Array.from(onlineUsers.values()));
  });

  // بلند کردن/پایین آوردن دست
  socket.on('toggle-hand', (handRaised) => {
    const user = onlineUsers.get(socket.id);
    if (user) {
      user.handRaised = handRaised;
      io.emit('user-list', Array.from(onlineUsers.values()));
    }
  });

  // همگام‌سازی تخته سفید: نقاط کشیده شده را پخش کنید
  socket.on('whiteboard-draw', (drawData) => {
    // drawData شامل x, y, type (start/move/end), color, width است
    socket.broadcast.emit('whiteboard-draw', drawData);
  });

  // پاک کردن تخته سفید
  socket.on('whiteboard-clear', () => {
    socket.broadcast.emit('whiteboard-clear');
  });

  // همگام‌سازی چت
  socket.on('chat-message', (msg) => {
    io.emit('chat-message', msg);
  });

  // قطع اتصال
  socket.on('disconnect', () => {
    onlineUsers.delete(socket.id);
    io.emit('user-list', Array.from(onlineUsers.values()));
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`سرور کلاس در پورت ${PORT} اجرا می‌شود`);
});
