// server.js
// سرور سامانه مجازی کلاس‌های مدرسه مولوی
// اجرا: npm install express ws && node server.js

const express = require('express');
const http = require('http');
const path = require('path');
const WebSocket = require('ws');
const crypto = require('crypto');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 3000;

const VALID_USERNAME = 'madrese_molavi';
const VALID_PASSWORD = 'samane_majazy_molavi_44_1382';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ================= وضعیت کلاس =================
// participants: Map<id, { id, name, role, mic, cam, sharing, handUp, isOperator, ws }>
const participants = new Map();
let participantSeq = 0;

function newId() {
  participantSeq += 1;
  return 'p' + participantSeq + '_' + crypto.randomBytes(3).toString('hex');
}

function publicParticipant(p) {
  return {
    id: p.id,
    name: p.name,
    role: p.role,          // 'teacher' | 'student'
    mic: p.mic,
    cam: p.cam,
    sharing: p.sharing,
    handUp: p.handUp,
    isOperator: p.isOperator,
  };
}

function sortedParticipants() {
  // ترتیب: دست‌بلندکرده‌ها اول (به ترتیب زمان بلند کردن)، سپس معلم/اپراتور، سپس بقیه
  const arr = Array.from(participants.values());
  arr.sort((a, b) => {
    if (a.handUp !== b.handUp) return a.handUp ? -1 : 1;
    if (a.handUp && b.handUp) return (a.handUpAt || 0) - (b.handUpAt || 0);
    const aPriv = a.role === 'teacher' || a.isOperator;
    const bPriv = b.role === 'teacher' || b.isOperator;
    if (aPriv !== bPriv) return aPriv ? -1 : 1;
    return (a.joinedAt || 0) - (b.joinedAt || 0);
  });
  return arr.map(publicParticipant);
}

function broadcast(type, payload, exceptId) {
  const msg = JSON.stringify({ type, payload });
  for (const p of participants.values()) {
    if (p.ws && p.ws.readyState === WebSocket.OPEN && p.id !== exceptId) {
      p.ws.send(msg);
    }
  }
}

function broadcastState() {
  broadcast('state', { participants: sortedParticipants() });
}

function sendTo(id, type, payload) {
  const p = participants.get(id);
  if (p && p.ws && p.ws.readyState === WebSocket.OPEN) {
    p.ws.send(JSON.stringify({ type, payload }));
  }
}

function findByName(name) {
  for (const p of participants.values()) {
    if (p.name === name) return p;
  }
  return null;
}

function canControl(p) {
  return p && (p.role === 'teacher' || p.isOperator);
}

// ================= WebSocket =================
wss.on('connection', (ws) => {
  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }
    const { type, payload } = msg || {};

    // ---------- ورود ----------
    if (type === 'login') {
      const mode = payload.mode;
      let name, role, isOperator = false;

      if (mode === 'user') {
        if (payload.username !== VALID_USERNAME || payload.password !== VALID_PASSWORD) {
          ws.send(JSON.stringify({ type: 'loginError', payload: { message: 'نام کاربری یا رمز عبور اشتباه است.' } }));
          return;
        }
        name = 'مدیر مدرسه';
        role = 'teacher';
        isOperator = true;
      } else if (mode === 'student') {
        const nm = (payload.name || '').trim();
        if (nm.length < 3) {
          ws.send(JSON.stringify({ type: 'loginError', payload: { message: 'نام دانش‌آموز باید حداقل ۳ کاراکتر باشد.' } }));
          return;
        }
        if (findByName(nm)) {
          ws.send(JSON.stringify({ type: 'loginError', payload: { message: 'این نام قبلاً در کلاس حاضر است. نام دیگری انتخاب کنید.' } }));
          return;
        }
        name = nm;
        role = 'student';
      } else {
        return;
      }

      // اگر نام معلم قبلاً هست، اجازه ورود مجدد بده با جایگزینی
      const existing = findByName(name);
      if (existing) {
        try { existing.ws.close(); } catch {}
        participants.delete(existing.id);
      }

      const id = newId();
      const p = {
        id, name, role, isOperator,
        mic: false, cam: false, sharing: false, handUp: false,
        handUpAt: 0, joinedAt: Date.now(), ws,
      };
      participants.set(id, p);

      ws.send(JSON.stringify({ type: 'loginOk', payload: { id, name, role, isOperator } }));
      broadcastState();
      broadcast('system', { text: `${name} وارد کلاس شد.` });
      return;
    }

    // بقیه پیام‌ها نیاز به شناسه دارند
    const p = participants.get(payload && payload.id);
    if (!p) return;

    // ---------- خروج ----------
    if (type === 'leave') {
      const name = p.name;
      participants.delete(p.id);
      broadcastState();
      broadcast('system', { text: `${name} از کلاس خارج شد.` });
      try { ws.close(); } catch {}
      return;
    }

    // ---------- بلند کردن/پایین آوردن دست (برای همه) ----------
    if (type === 'toggleHand') {
      p.handUp = !p.handUp;
      p.handUpAt = p.handUp ? Date.now() : 0;
      broadcastState();
      broadcast('system', { text: p.handUp ? `${p.name} دست خود را بلند کرد.` : `${p.name} دست خود را پایین آورد.` });
      return;
    }

    // ---------- کنترل‌های میک/دوربین/اشتراک (فقط مجاز) ----------
    if (type === 'toggleMic') {
      if (!canControl(p)) return;
      p.mic = !p.mic;
      broadcastState();
      return;
    }
    if (type === 'toggleCam') {
      if (!canControl(p)) return;
      p.cam = !p.cam;
      broadcastState();
      return;
    }
    if (type === 'toggleShare') {
      if (!canControl(p)) return;
      p.sharing = !p.sharing;
      broadcastState();
      return;
    }

    // ---------- چت ----------
    if (type === 'chat') {
      const text = (payload.text || '').trim();
      if (!text) return;
      broadcast('chat', { sender: p.name, senderId: p.id, text, at: Date.now() });
      return;
    }

    // ---------- منوی مدیریت (فقط معلم) ----------
    if (type === 'adminAction') {
      if (p.role !== 'teacher') return;
      const target = participants.get(payload.targetId);
      if (!target) return;
      const action = payload.action;

      if (action === 'kick') {
        broadcast('system', { text: `${target.name} توسط مدیر از کلاس اخراج شد.` });
        sendTo(target.id, 'kicked', { reason: 'توسط مدیر از کلاس اخراج شدید.' });
        participants.delete(target.id);
        try { target.ws.close(); } catch {}
        broadcastState();
        return;
      }

      if (action === 'grantOperator') {
        target.isOperator = true;
        broadcastState();
        sendTo(target.id, 'system', { text: 'شما دسترسی اپراتور محدود دریافت کردید.' });
        return;
      }

      if (action === 'revokeOperator') {
        target.isOperator = false;
        broadcastState();
        sendTo(target.id, 'system', { text: 'دسترسی اپراتور شما سلب شد.' });
        return;
      }

      if (action === 'muteMic') {
        target.mic = false;
        broadcastState();
        sendTo(target.id, 'system', { text: 'میکروفن شما توسط مدیر قطع شد.' });
        return;
      }

      if (action === 'stopCam') {
        target.cam = false;
        broadcastState();
        sendTo(target.id, 'system', { text: 'دوربین شما توسط مدیر قطع شد.' });
        return;
      }

      if (action === 'lowerHand') {
        target.handUp = false;
        target.handUpAt = 0;
        broadcastState();
        return;
      }
    }
  });

  ws.on('close', () => {
    // پیدا کردن کاربر متصل به این سوکت
    for (const p of participants.values()) {
      if (p.ws === ws) {
        const name = p.name;
        participants.delete(p.id);
        broadcastState();
        broadcast('system', { text: `${name} از کلاس خارج شد.` });
        break;
      }
    }
  });
});

server.listen(PORT, () => {
  console.log(`سرور روی http://localhost:${PORT} اجرا شد.`);
});
