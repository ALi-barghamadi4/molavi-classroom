<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>سامانه مجازی کلاس‌های مدرسه مولوی</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --green: #00e05a;
    --green-dark: #008a38;
    --green-deep: #031006;
    --bg: #050805;
    --panel: rgba(8, 20, 10, 0.95);
    --panel-2: rgba(0, 35, 14, 0.5);
    --border: rgba(0, 220, 90, 0.15);
    --text: #eaffea;
    --text-dim: rgba(180, 255, 200, 0.45);
    --red: #ff5c5c;
    --red-bg: rgba(255, 70, 70, 0.12);
  }

  body {
    font-family: 'Segoe UI', Tahoma, Arial, sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* ================= صفحه ورود ================= */
  #loginScreen {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: #0a0f0a;
    background-image:
      radial-gradient(circle at 15% 20%, rgba(0, 200, 80, 0.12) 0%, transparent 45%),
      radial-gradient(circle at 85% 80%, rgba(0, 160, 60, 0.10) 0%, transparent 45%),
      linear-gradient(135deg, #050805 0%, #0a120a 50%, #0d1a0d 100%);
  }

  .login-container {
    background: rgba(10, 25, 12, 0.75);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(0, 220, 90, 0.18);
    border-radius: 20px;
    padding: 40px;
    width: 100%;
    max-width: 440px;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(0, 220, 90, 0.05) inset;
  }

  .logo-area { text-align: center; margin-bottom: 26px; }
  .logo-area h1 { color: #eaffea; font-size: 22px; font-weight: 700; line-height: 1.6; }
  .logo-area h1 span { color: #00e05a; text-shadow: 0 0 20px rgba(0, 224, 90, 0.4); }
  .logo-area p { color: rgba(180, 255, 200, 0.45); font-size: 13px; margin-top: 8px; }

  .tabs {
    display: flex;
    background: rgba(0, 40, 15, 0.6);
    border: 1px solid rgba(0, 220, 90, 0.12);
    border-radius: 10px;
    padding: 4px;
    margin-bottom: 26px;
  }
  .tab-btn {
    flex: 1; padding: 11px; background: transparent; border: none; border-radius: 8px;
    color: rgba(180, 255, 200, 0.5); font-size: 14px; font-weight: 600;
    cursor: pointer; transition: all 0.25s ease; font-family: inherit;
  }
  .tab-btn.active { background: linear-gradient(135deg, #00e05a, #008a38); color: #031006; box-shadow: 0 4px 16px rgba(0, 224, 90, 0.35); }
  .tab-btn:not(.active):hover { color: rgba(180, 255, 200, 0.85); background: rgba(0, 224, 90, 0.06); }

  .form-group { margin-bottom: 22px; }
  .form-group label { display: block; color: rgba(180, 255, 200, 0.75); font-size: 13px; margin-bottom: 8px; font-weight: 500; }
  .form-group input {
    width: 100%; padding: 14px 16px; background: rgba(0, 30, 12, 0.7);
    border: 1px solid rgba(0, 220, 90, 0.18); border-radius: 10px;
    color: #eaffea; font-size: 15px; outline: none; transition: all 0.3s ease; font-family: inherit;
  }
  .form-group input:focus { border-color: #00e05a; background: rgba(0, 45, 18, 0.8); box-shadow: 0 0 0 3px rgba(0, 224, 90, 0.15); }
  .form-group input::placeholder { color: rgba(180, 255, 200, 0.22); }

  .btn-login {
    width: 100%; padding: 15px; margin-top: 8px;
    background: linear-gradient(135deg, #00e05a, #008a38);
    border: none; border-radius: 10px; color: #031006; font-size: 16px; font-weight: 700;
    cursor: pointer; transition: all 0.3s ease; font-family: inherit;
  }
  .btn-login:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(0, 224, 90, 0.4); background: linear-gradient(135deg, #14f06a, #009b40); }
  .btn-login:active { transform: translateY(0); }
  .btn-login:disabled { opacity: 0.55; cursor: not-allowed; transform: none; box-shadow: none; }

  .message-box { margin-top: 18px; padding: 12px 16px; border-radius: 8px; font-size: 13px; text-align: center; display: none; }
  .message-box.error { display: block; background: rgba(255, 70, 70, 0.12); border: 1px solid rgba(255, 70, 70, 0.35); color: #ff7b7b; }
  .message-box.success { display: block; background: rgba(0, 224, 90, 0.12); border: 1px solid rgba(0, 224, 90, 0.35); color: #3dff8a; }

  .spinner {
    display: inline-block; width: 18px; height: 18px;
    border: 2px solid rgba(3, 16, 6, 0.25); border-top-color: #031006;
    border-radius: 50%; animation: spin 0.7s linear infinite;
    vertical-align: middle; margin-right: 8px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .hidden { display: none !important; }

  .creator-credit {
    position: fixed; bottom: 12px; left: 16px; font-size: 11px;
    color: rgba(180, 255, 200, 0.22); direction: ltr; letter-spacing: 0.3px;
    user-select: all; transition: color 0.3s; z-index: 5;
  }
  .creator-credit:hover { color: rgba(180, 255, 200, 0.5); }

  /* ================= فضای کلاس ================= */
  #classScreen {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: #050805;
    background-image: radial-gradient(circle at 50% 0%, rgba(0, 200, 80, 0.06) 0%, transparent 50%);
  }

  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    background: rgba(8, 20, 10, 0.95);
    border-bottom: 1px solid rgba(0, 220, 90, 0.15);
    flex-wrap: wrap;
    gap: 10px;
  }
  .topbar-left { display: flex; align-items: center; gap: 14px; }
  .class-title { display: flex; flex-direction: column; }
  .class-title .name { font-size: 15px; font-weight: 700; color: #eaffea; }
  .class-title .sub { font-size: 11px; color: rgba(180, 255, 200, 0.45); margin-top: 2px; }

  .live-badge {
    display: flex; align-items: center; gap: 6px;
    background: rgba(255, 70, 70, 0.15);
    border: 1px solid rgba(255, 70, 70, 0.35);
    color: #ff7b7b; font-size: 11px; font-weight: 700;
    padding: 4px 10px; border-radius: 20px;
  }
  .live-dot { width: 7px; height: 7px; border-radius: 50%; background: #ff4d4d; animation: pulse 1.4s infinite; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

  .topbar-right { display: flex; align-items: center; gap: 12px; }

  .user-chip {
    display: flex; align-items: center; gap: 8px;
    background: rgba(0, 45, 18, 0.6);
    border: 1px solid rgba(0, 220, 90, 0.2);
    padding: 6px 12px; border-radius: 20px; font-size: 12px;
  }
  .user-avatar {
    width: 26px; height: 26px; border-radius: 50%;
    background: linear-gradient(135deg, #00e05a, #008a38);
    display: flex; align-items: center; justify-content: center;
    color: #031006; font-weight: 700; font-size: 12px;
  }

  .btn-leave {
    background: rgba(255, 70, 70, 0.15);
    border: 1px solid rgba(255, 70, 70, 0.4);
    color: #ff7b7b; padding: 8px 16px; border-radius: 8px;
    font-size: 13px; font-weight: 600; cursor: pointer;
    transition: all 0.25s; font-family: inherit;
  }
  .btn-leave:hover { background: rgba(255, 70, 70, 0.25); }

  .class-body {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 14px;
    padding: 14px;
    min-height: 0;
  }

  .stage { display: flex; flex-direction: column; gap: 14px; min-height: 0; }

  .video-area {
    flex: 1;
    position: relative;
    background: linear-gradient(135deg, #071008 0%, #0a1a0c 100%);
    border: 1px solid rgba(0, 220, 90, 0.15);
    border-radius: 14px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 300px;
  }
  .video-placeholder { text-align: center; color: rgba(180, 255, 200, 0.4); }
  .video-placeholder .icon {
    width: 90px; height: 90px; border-radius: 50%;
    background: rgba(0, 224, 90, 0.08);
    border: 1px solid rgba(0, 224, 90, 0.2);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 16px;
  }
  .video-placeholder .icon svg { width: 42px; height: 42px; stroke: #00e05a; fill: none; stroke-width: 1.8; }
  .video-placeholder h3 { font-size: 16px; color: #b9ffcf; margin-bottom: 6px; font-weight: 600; }
  .video-placeholder p { font-size: 12px; }

  .video-self {
    position: absolute;
    bottom: 14px; left: 14px;
    width: 150px; height: 100px;
    background: #0a1a0c;
    border: 1px solid rgba(0, 220, 90, 0.25);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; color: rgba(180, 255, 200, 0.5);
    overflow: hidden;
  }
  .video-self.active { border-color: #00e05a; box-shadow: 0 0 20px rgba(0, 224, 90, 0.3); }

  .controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 10px;
    background: rgba(8, 20, 10, 0.9);
    border: 1px solid rgba(0, 220, 90, 0.15);
    border-radius: 14px;
    flex-wrap: wrap;
  }
  .ctrl-btn {
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    background: rgba(0, 45, 18, 0.5);
    border: 1px solid rgba(0, 220, 90, 0.2);
    color: #b9ffcf; padding: 9px 14px; border-radius: 10px;
    font-size: 11px; cursor: pointer; transition: all 0.25s; font-family: inherit;
    min-width: 64px;
  }
  .ctrl-btn svg { width: 18px; height: 18px; stroke: currentColor; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  .ctrl-btn:hover:not(:disabled) { background: rgba(0, 60, 24, 0.7); border-color: rgba(0, 224, 90, 0.4); }
  .ctrl-btn.on { background: linear-gradient(135deg, #00e05a, #008a38); color: #031006; border-color: #00e05a; }
  .ctrl-btn.off { background: rgba(255, 70, 70, 0.12); border-color: rgba(255, 70, 70, 0.35); color: #ff7b7b; }
  .ctrl-btn.danger { background: rgba(255, 70, 70, 0.18); border-color: rgba(255, 70, 70, 0.45); color: #ff7b7b; }
  .ctrl-btn.danger:hover { background: rgba(255, 70, 70, 0.3); }
  .ctrl-btn:disabled { opacity: 0.35; cursor: not-allowed; }

  .sidebar {
    display: flex;
    flex-direction: column;
    background: rgba(8, 20, 10, 0.9);
    border: 1px solid rgba(0, 220, 90, 0.15);
    border-radius: 14px;
    overflow: hidden;
    min-height: 0;
  }
  .side-tabs {
    display: flex;
    border-bottom: 1px solid rgba(0, 220, 90, 0.12);
    background: rgba(0, 30, 12, 0.6);
  }
  .side-tab {
    flex: 1; padding: 12px; background: transparent; border: none;
    color: rgba(180, 255, 200, 0.5); font-size: 13px; font-weight: 600;
    cursor: pointer; transition: all 0.25s; font-family: inherit;
    border-bottom: 2px solid transparent;
  }
  .side-tab.active { color: #00e05a; border-bottom-color: #00e05a; background: rgba(0, 224, 90, 0.05); }
  .side-tab:not(.active):hover { color: rgba(180, 255, 200, 0.8); }

  .side-panel { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .side-panel::-webkit-scrollbar { width: 6px; }
  .side-panel::-webkit-scrollbar-thumb { background: rgba(0, 224, 90, 0.25); border-radius: 3px; }

  .participant {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 10px; border-radius: 10px;
    background: rgba(0, 35, 14, 0.4);
    border: 1px solid rgba(0, 220, 90, 0.08);
  }
  .participant.handup { border-color: rgba(0, 224, 90, 0.55); background: rgba(0, 224, 90, 0.07); }
  .participant .avatar {
    width: 32px; height: 32px; border-radius: 50%;
    background: linear-gradient(135deg, #00e05a, #008a38);
    display: flex; align-items: center; justify-content: center;
    color: #031006; font-weight: 700; font-size: 13px; flex-shrink: 0;
  }
  .participant .avatar.teacher { background: linear-gradient(135deg, #ffd94d, #c99a00); }
  .participant .info { flex: 1; min-width: 0; }
  .participant .info .pname { font-size: 13px; color: #d9ffe5; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .participant .info .prole { font-size: 10px; color: rgba(180, 255, 200, 0.4); }
  .participant .status { display: flex; gap: 4px; align-items: center; }
  .status-icon {
    width: 22px; height: 22px; border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    background: rgba(0, 224, 90, 0.12); color: #00e05a;
  }
  .status-icon svg { width: 12px; height: 12px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .status-icon.muted { background: rgba(255, 70, 70, 0.12); color: #ff7b7b; }
  .status-icon.hand { background: rgba(0, 224, 90, 0.2); color: #00e05a; }

  .chat-messages { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 12px; }
  .chat-messages::-webkit-scrollbar { width: 6px; }
  .chat-messages::-webkit-scrollbar-thumb { background: rgba(0, 224, 90, 0.25); border-radius: 3px; }
  .chat-msg { display: flex; flex-direction: column; gap: 3px; max-width: 90%; }
  .chat-msg .sender { font-size: 10px; color: #00e05a; font-weight: 600; }
  .chat-msg .bubble {
    background: rgba(0, 45, 18, 0.7);
    border: 1px solid rgba(0, 220, 90, 0.12);
    padding: 8px 12px; border-radius: 10px;
    font-size: 12px; color: #d9ffe5; line-height: 1.6;
    word-wrap: break-word;
  }
  .chat-msg.mine .bubble { background: rgba(0, 224, 90, 0.15); border-color: rgba(0, 224, 90, 0.3); }
  .chat-msg.mine .sender { color: #7dffb0; }
  .chat-system {
    text-align: center; font-size: 10px; color: rgba(180, 255, 200, 0.35);
    padding: 4px; font-style: italic;
  }
  .chat-input-area {
    display: flex; gap: 8px; padding: 10px;
    border-top: 1px solid rgba(0, 220, 90, 0.12);
    background: rgba(0, 25, 10, 0.5);
  }
  .chat-input-area input {
    flex: 1; padding: 10px 14px; background: rgba(0, 30, 12, 0.8);
    border: 1px solid rgba(0, 220, 90, 0.18); border-radius: 8px;
    color: #eaffea; font-size: 13px; outline: none; font-family: inherit;
  }
  .chat-input-area input:focus { border-color: #00e05a; box-shadow: 0 0 0 2px rgba(0, 224, 90, 0.12); }
  .chat-input-area input::placeholder { color: rgba(180, 255, 200, 0.25); }
  .chat-send {
    background: linear-gradient(135deg, #00e05a, #008a38);
    border: none; border-radius: 8px; color: #031006;
    width: 42px; cursor: pointer; font-size: 16px;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.25s; font-family: inherit;
  }
  .chat-send svg { width: 18px; height: 18px; stroke: #031006; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .chat-send:hover { box-shadow: 0 4px 14px rgba(0, 224, 90, 0.35); }

  /* منوی کلیک راست */
  .context-menu {
    position: fixed;
    z-index: 1000;
    background: rgba(8, 25, 12, 0.98);
    border: 1px solid rgba(0, 220, 90, 0.35);
    border-radius: 10px;
    padding: 6px;
    min-width: 200px;
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.6);
    display: none;
  }
  .context-menu.open { display: block; }
  .context-menu button {
    display: flex; align-items: center; gap: 8px;
    width: 100%; padding: 9px 12px; background: transparent; border: none;
    color: #d9ffe5; font-size: 12px; text-align: right; cursor: pointer;
    border-radius: 7px; font-family: inherit; transition: background 0.15s;
  }
  .context-menu button:hover { background: rgba(0, 224, 90, 0.12); }
  .context-menu button.danger { color: #ff8b8b; }
  .context-menu button.danger:hover { background: rgba(255, 70, 70, 0.15); }
  .context-menu .sep { height: 1px; background: rgba(0, 220, 90, 0.15); margin: 5px 4px; }

  .toast-container {
    position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; gap: 8px; z-index: 200;
    pointer-events: none;
  }
  .toast {
    background: rgba(8, 30, 14, 0.95);
    border: 1px solid rgba(0, 224, 90, 0.35);
    color: #b9ffcf; padding: 10px 20px; border-radius: 10px;
    font-size: 13px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    animation: toastIn 0.3s ease;
    direction: rtl;
  }
  .toast.danger { border-color: rgba(255, 70, 70, 0.4); color: #ff9b9b; background: rgba(30, 8, 8, 0.95); }
  @keyframes toastIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

  @media (max-width: 900px) {
    .class-body { grid-template-columns: 1fr; grid-template-rows: 1fr auto; }
    .sidebar { max-height: 40vh; }
  }
  @media (max-width: 600px) {
    .video-self { width: 110px; height: 75px; }
    .topbar { padding: 10px 12px; }
    .class-title .name { font-size: 13px; }
  }
</style>
</head>
<body>

<!-- ================= صفحه ورود ================= -->
<div id="loginScreen">
  <div class="login-container">
    <div class="logo-area">
      <h1>سامانهٔ مجازی کلاس‌های<br><span>مدرسهٔ مولوی</span></h1>
      <p>ورود به کلاس مجازی</p>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn active" id="tabUser">ورود با حساب</button>
      <button type="button" class="tab-btn" id="tabStudent">ورود دانش‌آموز</button>
    </div>

    <form id="userForm" novalidate>
      <div class="form-group">
        <label for="username">نام کاربری</label>
        <input type="text" id="username" placeholder="نام کاربری خود را وارد کنید" autocomplete="username">
      </div>
      <div class="form-group">
        <label for="password">رمز عبور</label>
        <input type="password" id="password" placeholder="رمز عبور خود را وارد کنید" autocomplete="current-password">
      </div>
      <button type="submit" class="btn-login" id="userLoginBtn">ورود</button>
    </form>

    <form id="studentForm" class="hidden" novalidate>
      <div class="form-group">
        <label for="studentName">نام دانش‌آموز</label>
        <input type="text" id="studentName" placeholder="نام و نام خانوادگی خود را وارد کنید" autocomplete="off">
      </div>
      <button type="submit" class="btn-login" id="studentLoginBtn">ورود به‌عنوان دانش‌آموز</button>
    </form>

    <div class="message-box" id="messageBox"></div>
  </div>
</div>

<div class="creator-credit">ali.ali.barghamadi.4.4@gmail.com</div>

<!-- ================= فضای کلاس ================= -->
<div id="classScreen" class="hidden">
  <div class="topbar">
    <div class="topbar-left">
      <div class="class-title">
        <span class="name">کلاس مجازی مدرسهٔ مولوی</span>
        <span class="sub">اتاق اصلی — کلاس آنلاین</span>
      </div>
      <div class="live-badge"><span class="live-dot"></span> زنده</div>
    </div>
    <div class="topbar-right">
      <div class="user-chip">
        <div class="user-avatar" id="userAvatar">م</div>
        <span id="userChipName">کاربر</span>
      </div>
      <button class="btn-leave" id="leaveBtn">خروج از کلاس</button>
    </div>
  </div>

  <div class="class-body">
    <div class="stage">
      <div class="video-area">
        <div class="video-placeholder">
          <div class="icon">
            <svg viewBox="0 0 24 24"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5"/></svg>
          </div>
          <h3>به کلاس مجازی خوش آمدید</h3>
          <p>در انتظار شروع جلسه توسط معلم...</p>
        </div>
        <div class="video-self" id="selfVideo">دوربین شما خاموش است</div>
      </div>

      <div class="controls">
        <button class="ctrl-btn off" id="micBtn" disabled>
          <svg viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0014 0v-1"/><line x1="12" y1="18" x2="12" y2="22"/></svg>
          <span>میکروفن</span>
        </button>
        <button class="ctrl-btn off" id="camBtn" disabled>
          <svg viewBox="0 0 24 24"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/></svg>
          <span>دوربین</span>
        </button>
        <button class="ctrl-btn" id="shareBtn" disabled>
          <svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          <span>اشتراک صفحه</span>
        </button>
        <button class="ctrl-btn" id="handBtn">
          <svg viewBox="0 0 24 24"><path d="M7 11V6a1 1 0 012 0v5M11 11V4a1 1 0 012 0v7M15 11V7a1 1 0 012 0v7a6 6 0 01-6 6h-1a6 6 0 01-6-6v-3a1 1 0 012 0"/></svg>
          <span>دست بلند</span>
        </button>
        <button class="ctrl-btn danger" id="ctrlLeaveBtn">
          <svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          <span>خروج</span>
        </button>
      </div>
    </div>

    <div class="sidebar">
      <div class="side-tabs">
        <button class="side-tab active" id="sideTabUsers">شرکت‌کنندگان</button>
        <button class="side-tab" id="sideTabChat">چت</button>
      </div>

      <div class="side-panel" id="panelUsers"></div>

      <div class="side-panel hidden" id="panelChat" style="padding:0; gap:0;">
        <div class="chat-messages" id="chatMessages"></div>
        <div class="chat-input-area">
          <input type="text" id="chatInput" placeholder="پیام خود را بنویسید...">
          <button class="chat-send" id="chatSendBtn">
            <svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- منوی کلیک راست -->
<div class="context-menu" id="contextMenu"></div>

<div class="toast-container" id="toastContainer"></div>

<script>
(function() {
  // ============ عناصر ورود ============
  const loginScreen = document.getElementById('loginScreen');
  const classScreen = document.getElementById('classScreen');
  const tabUser = document.getElementById('tabUser');
  const tabStudent = document.getElementById('tabStudent');
  const userForm = document.getElementById('userForm');
  const studentForm = document.getElementById('studentForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const studentNameInput = document.getElementById('studentName');
  const userLoginBtn = document.getElementById('userLoginBtn');
  const studentLoginBtn = document.getElementById('studentLoginBtn');
  const messageBox = document.getElementById('messageBox');

  // ============ عناصر کلاس ============
  const userChipName = document.getElementById('userChipName');
  const userAvatar = document.getElementById('userAvatar');
  const selfVideo = document.getElementById('selfVideo');
  const micBtn = document.getElementById('micBtn');
  const camBtn = document.getElementById('camBtn');
  const shareBtn = document.getElementById('shareBtn');
  const handBtn = document.getElementById('handBtn');
  const leaveBtn = document.getElementById('leaveBtn');
  const ctrlLeaveBtn = document.getElementById('ctrlLeaveBtn');
  const sideTabUsers = document.getElementById('sideTabUsers');
  const sideTabChat = document.getElementById('sideTabChat');
  const panelUsers = document.getElementById('panelUsers');
  const panelChat = document.getElementById('panelChat');
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const chatSendBtn = document.getElementById('chatSendBtn');
  const toastContainer = document.getElementById('toastContainer');
  const contextMenu = document.getElementById('contextMenu');

  // ============ وضعیت ============
  let ws = null;
  let me = { id: null, name: '', role: 'student', isOperator: false };
  let participants = [];
  let isMicOn = false, isCamOn = false, isSharing = false, isHandUp = false;

  // ============ توابع کمکی ============
  function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = 'message-box ' + type;
  }
  function clearMessage() {
    messageBox.textContent = '';
    messageBox.className = 'message-box';
  }
  function switchMode(mode) {
    clearMessage();
    if (mode === 'user') {
      tabUser.classList.add('active');
      tabStudent.classList.remove('active');
      userForm.classList.remove('hidden');
      studentForm.classList.add('hidden');
      usernameInput.focus();
    } else {
      tabStudent.classList.add('active');
      tabUser.classList.remove('active');
      studentForm.classList.remove('hidden');
      userForm.classList.add('hidden');
      studentNameInput.focus();
    }
  }
  tabUser.addEventListener('click', () => switchMode('user'));
  tabStudent.addEventListener('click', () => switchMode('student'));

  function toast(text, danger) {
    const el = document.createElement('div');
    el.className = 'toast' + (danger ? ' danger' : '');
    el.textContent = text;
    toastContainer.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ============ اتصال WebSocket ============
  function connect() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(proto + '//' + location.host);

    ws.onopen = () => {
      if (pendingLogin) {
        ws.send(JSON.stringify({ type: 'login', payload: pendingLogin }));
        pendingLogin = null;
      }
    };
    ws.onmessage = (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }
      handleMessage(msg);
    };
    ws.onclose = () => {
      toast('اتصال به سرور قطع شد.', true);
    };
  }

  let pendingLogin = null;
  connect();

  function send(type, payload) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type, payload: Object.assign({ id: me.id }, payload || {}) }));
    }
  }

  function handleMessage(msg) {
    const { type, payload } = msg;

    if (type === 'loginOk') {
      me = { id: payload.id, name: payload.name, role: payload.role, isOperator: payload.isOperator };
      showMessage('ورود موفق! در حال انتقال...', 'success');
      setTimeout(enterClass, 500);
      return;
    }

    if (type === 'loginError') {
      showMessage(payload.message || 'خطا در ورود.', 'error');
      if (me.pendingBtn) {
        me.pendingBtn.disabled = false;
        me.pendingBtn.textContent = me.pendingText;
        me.pendingBtn = null;
      }
      return;
    }

    if (type === 'state') {
      participants = payload.participants || [];
      renderParticipants();
      applyPermissions();
      return;
    }

    if (type === 'chat') {
      addChatMessage(payload.sender, payload.text, payload.senderId === me.id);
      return;
    }

    if (type === 'system') {
      renderSystemMessage(payload.text);
      toast(payload.text);
      return;
    }

    if (type === 'kicked') {
      alert(payload.reason || 'از کلاس اخراج شدید.');
      leaveClass(false);
      return;
    }
  }

  // ============ ورود ============
  userForm.addEventListener('submit', function(e) {
    e.preventDefault();
    clearMessage();
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username) { showMessage('لطفاً نام کاربری را وارد کنید.', 'error'); usernameInput.focus(); return; }
    if (!password) { showMessage('لطفاً رمز عبور را وارد کنید.', 'error'); passwordInput.focus(); return; }

    userLoginBtn.disabled = true;
    userLoginBtn.innerHTML = 'در حال ورود...<span class="spinner"></span>';
    me.pendingBtn = userLoginBtn;
    me.pendingText = 'ورود';

    const payload = { mode: 'user', username, password };
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'login', payload }));
    } else {
      pendingLogin = payload;
    }
  });

  studentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    clearMessage();
    const name = studentNameInput.value.trim();
    if (!name) { showMessage('لطفاً نام دانش‌آموز را وارد کنید.', 'error'); studentNameInput.focus(); return; }
    if (name.length < 3) { showMessage('نام دانش‌آموز باید حداقل ۳ کاراکتر باشد.', 'error'); studentNameInput.focus(); return; }

    studentLoginBtn.disabled = true;
    studentLoginBtn.innerHTML = 'در حال ورود...<span class="spinner"></span>';
    me.pendingBtn = studentLoginBtn;
    me.pendingText = 'ورود به‌عنوان دانش‌آموز';

    const payload = { mode: 'student', name };
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'login', payload }));
    } else {
      pendingLogin = payload;
    }
  });

  [usernameInput, passwordInput, studentNameInput].forEach(inp => {
    inp.addEventListener('input', clearMessage);
  });

  // ============ ورود به کلاس ============
  function enterClass() {
    loginScreen.classList.add('hidden');
    classScreen.classList.remove('hidden');
    userChipName.textContent = me.name;
    userAvatar.textContent = me.name.charAt(0);
    applyPermissions();
    sideTabUsers.click();
  }

  // ============ خروج از کلاس ============
  function leaveClass(notifyServer = true) {
    if (notifyServer) send('leave');
    classScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    usernameInput.value = '';
    passwordInput.value = '';
    studentNameInput.value = '';
    clearMessage();
    switchMode('user');
    isMicOn = isCamOn = isSharing = isHandUp = false;
    updateControlStates();
    selfVideo.textContent = 'دوربین شما خاموش است';
    selfVideo.classList.remove('active');
    chatMessages.innerHTML = '';
    participants = [];
    me = { id: null, name: '', role: 'student', isOperator: false };
    // اتصال مجدد برای ورود بعدی
    if (ws) { try { ws.close(); } catch {} }
    setTimeout(connect, 100);
  }
  leaveBtn.addEventListener('click', () => leaveClass());
  ctrlLeaveBtn.addEventListener('click', () => leaveClass());

  // ============ مجوزها ============
  function canControl() {
    return me.role === 'teacher' || me.isOperator;
  }
  function applyPermissions() {
    const allowed = canControl();
    micBtn.disabled = !allowed;
    camBtn.disabled = !allowed;
    shareBtn.disabled = !allowed;
    // دست بلند برای همه آزاد است
  }

  // ============ رندر شرکت‌کنندگان ============
  const icons = {
    micOn: '<svg viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0014 0v-1"/><line x1="12" y1="18" x2="12" y2="22"/></svg>',
    micOff: '<svg viewBox="0 0 24 24"><line x1="2" y1="2" x2="22" y2="22"/><path d="M9 9v2a3 3 0 006 0V9"/><path d="M5 10v1a7 7 0 0011 6"/><line x1="12" y1="18" x2="12" y2="22"/></svg>',
    camOn: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/></svg>',
    camOff: '<svg viewBox="0 0 24 24"><line x1="2" y1="2" x2="22" y2="22"/><path d="M10 6h4a2 2 0 012 2v1"/><path d="M2 6h2"/><path d="M16 10l6-3v10"/></svg>',
    share: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    hand: '<svg viewBox="0 0 24 24"><path d="M7 11V6a1 1 0 012 0v5M11 11V4a1 1 0 012 0v7M15 11V7a1 1 0 012 0v7a6 6 0 01-6 6h-1a6 6 0 01-6-6v-3a1 1 0 012 0"/></svg>'
  };

  function renderParticipants() {
    panelUsers.innerHTML = '';
    participants.forEach(p => {
      const el = document.createElement('div');
      el.className = 'participant' + (p.handUp ? ' handup' : '');
      el.dataset.id = p.id;

      const avatarClass = p.role === 'teacher' ? 'avatar teacher' : 'avatar';
      const roleLabel = p.role === 'teacher' ? 'معلم' : (p.isOperator ? 'اپراتور' : 'دانش‌آموز');

      const micIcon = p.mic
        ? `<span class="status-icon" title="میکروفن روشن">${icons.micOn}</span>`
        : `<span class="status-icon muted" title="میکروفن خاموش">${icons.micOff}</span>`;
      const camIcon = p.cam
        ? `<span class="status-icon" title="دوربین روشن">${icons.camOn}</span>`
        : `<span class="status-icon muted" title="دوربین خاموش">${icons.camOff}</span>`;
      const shareIcon = p.sharing
        ? `<span class="status-icon" title="اشتراک صفحه">${icons.share}</span>`
        : '';
      const handIcon = p.handUp
        ? `<span class="status-icon hand" title="دست بلند">${icons.hand}</span>`
        : '';

      el.innerHTML = `
        <div class="${avatarClass}">${escapeHtml(p.name.charAt(0))}</div>
        <div class="info">
          <div class="pname">${escapeHtml(p.name)}${p.id === me.id ? ' (شما)' : ''}</div>
          <div class="prole">${roleLabel}</div>
        </div>
        <div class="status">${handIcon}${shareIcon}${micIcon}${camIcon}</div>
      `;

      // منوی کلیک راست: فقط برای معلم و روی اعضای دیگر
      el.addEventListener('contextmenu', (ev) => {
        if (me.role !== 'teacher') return;
        if (p.id === me.id) return;
        ev.preventDefault();
        openContextMenu(ev.clientX, ev.clientY, p);
      });

      panelUsers.appendChild(el);
    });
  }

  // ============ منوی کلیک راست ============
  function openContextMenu(x, y, target) {
    contextMenu.innerHTML = '';

    const addItem = (label, action, danger) => {
      const btn = document.createElement('button');
      btn.textContent = label;
      if (danger) btn.className = 'danger';
      btn.addEventListener('click', () => {
        closeContextMenu();
        send('adminAction', { action, targetId: target.id });
      });
      contextMenu.appendChild(btn);
    };
    const addSep = () => {
      const d = document.createElement('div');
      d.className = 'sep';
      contextMenu.appendChild(d);
    };

    if (target.handUp) {
      addItem('پایین آوردن دست', 'lowerHand');
      addSep();
    }
    if (!target.isOperator) {
      addItem('دادن دسترسی اپراتور محدود', 'grantOperator');
    } else {
      addItem('سلب دسترسی اپراتور', 'revokeOperator');
    }
    addSep();
    addItem('قطع میکروفن', 'muteMic');
    addItem('قطع دوربین', 'stopCam');
    addSep();
    addItem('بیرون انداختن از کلاس', 'kick', true);

    contextMenu.style.left = x + 'px';
    contextMenu.style.top = y + 'px';
    contextMenu.classList.add('open');

    // اگر از صفحه بیرون زد، تنظیم مجدد
    requestAnimationFrame(() => {
      const rect = contextMenu.getBoundingClientRect();
      if (rect.right > window.innerWidth) contextMenu.style.left = (window.innerWidth - rect.width - 8) + 'px';
      if (rect.bottom > window.innerHeight) contextMenu.style.top = (window.innerHeight - rect.height - 8) + 'px';
    });
  }
  function closeContextMenu() {
    contextMenu.classList.remove('open');
  }
  document.addEventListener('click', closeContextMenu);
  document.addEventListener('scroll', closeContextMenu, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeContextMenu(); });

  // ============ چت ============
  function renderSystemMessage(text) {
    const el = document.createElement('div');
    el.className = 'chat-system';
    el.textContent = '— ' + text + ' —';
    chatMessages.appendChild(el);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  function addChatMessage(sender, text, mine) {
    const el = document.createElement('div');
    el.className = 'chat-msg' + (mine ? ' mine' : '');
    el.innerHTML = `<div class="sender">${escapeHtml(sender)}</div><div class="bubble">${escapeHtml(text)}</div>`;
    chatMessages.appendChild(el);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  function sendChat() {
    const text = chatInput.value.trim();
    if (!text) return;
    send('chat', { text });
    chatInput.value = '';
  }
  chatSendBtn.addEventListener('click', sendChat);
  chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendChat(); });

  // ============ تب‌های کناری ============
  sideTabUsers.addEventListener('click', () => {
    sideTabUsers.classList.add('active');
    sideTabChat.classList.remove('active');
    panelUsers.classList.remove('hidden');
    panelChat.classList.add('hidden');
  });
  sideTabChat.addEventListener('click', () => {
    sideTabChat.classList.add('active');
    sideTabUsers.classList.remove('active');
    panelChat.classList.remove('hidden');
    panelUsers.classList.add('hidden');
    chatInput.focus();
  });

  // ============ کنترل‌ها ============
  function updateControlStates() {
    micBtn.classList.toggle('on', isMicOn);
    micBtn.classList.toggle('off', !isMicOn);
    camBtn.classList.toggle('on', isCamOn);
    camBtn.classList.toggle('off', !isCamOn);
    shareBtn.classList.toggle('on', isSharing);
    handBtn.classList.toggle('on', isHandUp);
  }

  micBtn.addEventListener('click', () => {
    if (!canControl()) return;
    isMicOn = !isMicOn;
    updateControlStates();
    send('toggleMic');
  });
  camBtn.addEventListener('click', () => {
    if (!canControl()) return;
    isCamOn = !isCamOn;
    updateControlStates();
    if (isCamOn) {
      selfVideo.textContent = 'دوربین شما روشن است';
      selfVideo.classList.add('active');
    } else {
      selfVideo.textContent = 'دوربین شما خاموش است';
      selfVideo.classList.remove('active');
    }
    send('toggleCam');
  });
  shareBtn.addEventListener('click', () => {
    if (!canControl()) return;
    isSharing = !isSharing;
    updateControlStates();
    send('toggleShare');
  });
  handBtn.addEventListener('click', () => {
    isHandUp = !isHandUp;
    updateControlStates();
    send('toggleHand');
  });

})();
</script>
</body>
</html>
