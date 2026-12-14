<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>سامانه مجازی کلاس‌های مدرسه مولوی</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --green: #00e05a; --green-dark: #008a38; --green-deep: #031006;
    --bg: #050805; --panel: rgba(8, 20, 10, 0.95); --panel-2: rgba(0, 35, 14, 0.5);
    --border: rgba(0, 220, 90, 0.15); --text: #eaffea; --text-dim: rgba(180, 255, 200, 0.45);
    --red-bg: rgba(255, 70, 70, 0.12); --red-border: rgba(255, 70, 70, 0.35);
    --radius-lg: 28px; --radius-md: 16px; --radius-sm: 14px; --radius-xs: 12px;
  }
  body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; overflow-x: hidden; }
  .svg-ico { width: 18px; height: 18px; display: inline-block; vertical-align: middle; fill: currentColor; }
  .svg-ico-lg { width: 22px; height: 22px; }
  #loginScreen { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; background: #0a0f0a;
    background-image: radial-gradient(circle at 15% 20%, rgba(0,200,80,0.12) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(0,160,60,0.10) 0%, transparent 45%), linear-gradient(135deg, #050805 0%, #0a120a 50%, #0d1a0d 100%); }
  .login-container { background: rgba(10,25,12,0.75); backdrop-filter: blur(20px); border: 1px solid rgba(0,220,90,0.18); border-radius: var(--radius-lg); padding: 44px; width: 100%; max-width: 460px; box-shadow: 0 25px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,220,90,0.05) inset; }
  .logo-area { text-align: center; margin-bottom: 26px; }
  .logo-area h1 { color: var(--text); font-size: 22px; font-weight: 700; line-height: 1.6; }
  .logo-area h1 span { color: var(--green); text-shadow: 0 0 20px rgba(0,224,90,0.4); }
  .logo-area p { color: var(--text-dim); font-size: 13px; margin-top: 8px; }
  .tabs { display: flex; background: rgba(0,40,15,0.6); border: 1px solid rgba(0,220,90,0.12); border-radius: var(--radius-sm); padding: 5px; margin-bottom: 26px; }
  .tab-btn { flex: 1; padding: 12px; background: transparent; border: none; border-radius: var(--radius-xs); color: rgba(180,255,200,0.5); font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.25s; font-family: inherit; }
  .tab-btn.active { background: linear-gradient(135deg, var(--green), var(--green-dark)); color: var(--green-deep); box-shadow: 0 4px 16px rgba(0,224,90,0.35); }
  .form-group { margin-bottom: 22px; }
  .form-group label { display: block; color: rgba(180,255,200,0.75); font-size: 13px; margin-bottom: 8px; font-weight: 500; }
  .form-group input { width: 100%; padding: 15px 18px; background: rgba(0,30,12,0.7); border: 1px solid rgba(0,220,90,0.18); border-radius: var(--radius-sm); color: var(--text); font-size: 15px; outline: none; font-family: inherit; }
  .form-group input:focus { border-color: var(--green); background: rgba(0,45,18,0.8); box-shadow: 0 0 0 3px rgba(0,224,90,0.15); }
  .btn-login { width: 100%; padding: 16px; margin-top: 8px; background: linear-gradient(135deg, var(--green), var(--green-dark)); border: none; border-radius: var(--radius-sm); color: var(--green-deep); font-size: 16px; font-weight: 700; cursor: pointer; font-family: inherit; }
  .btn-login:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(0,224,90,0.4); }
  .btn-login:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }
  .message-box { margin-top: 18px; padding: 13px 16px; border-radius: var(--radius-xs); font-size: 13px; text-align: center; display: none; }
  .message-box.error { display: block; background: var(--red-bg); border: 1px solid var(--red-border); color: #ff7b7b; }
  .message-box.success { display: block; background: rgba(0,224,90,0.12); border: 1px solid rgba(0,224,90,0.35); color: #3dff8a; }
  .spinner { display: inline-block; width: 18px; height: 18px; border: 2px solid rgba(3,16,6,0.25); border-top-color: var(--green-deep); border-radius: 50%; animation: spin 0.7s linear infinite; vertical-align: middle; margin-right: 8px; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .hidden { display: none !important; }
  .creator-credit { position: fixed; bottom: 12px; left: 16px; font-size: 11px; color: rgba(180,255,200,0.22); direction: ltr; letter-spacing: 0.3px; user-select: all; z-index: 5; }
  #classScreen { min-height: 100vh; display: flex; flex-direction: column; background: var(--bg); }
  .topbar { display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; background: var(--panel); border-bottom: 1px solid var(--border); flex-wrap: wrap; gap: 10px; }
  .topbar-left { display: flex; align-items: center; gap: 14px; }
  .class-title { display: flex; flex-direction: column; }
  .class-title .name { font-size: 15px; font-weight: 700; }
  .class-title .sub { font-size: 11px; color: var(--text-dim); margin-top: 4px; }
  .live-badge { display: flex; align-items: center; gap: 6px; background: var(--red-bg); border: 1px solid var(--red-border); color: #ff7b7b; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; }
  .live-dot { width: 7px; height: 7px; border-radius: 50%; background: #ff4d4d; animation: pulse 1.4s infinite; }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
  .topbar-right { display: flex; align-items: center; gap: 10px; }
  .user-chip { display: flex; align-items: center; gap: 8px; background: rgba(0,45,18,0.6); border: 1px solid rgba(0,220,90,0.2); padding: 6px 12px; border-radius: 20px; font-size: 12px; }
  .user-avatar { width: 26px; height: 26px; border-radius: 50%; background: linear-gradient(135deg, var(--green), var(--green-dark)); display: flex; align-items: center; justify-content: center; color: var(--green-deep); font-weight: 700; font-size: 12px; }
  .user-role-badge { font-size: 9px; padding: 2px 6px; border-radius: 5px; background: rgba(0,224,90,0.15); color: var(--green); font-weight: 700; }
  .user-role-badge.student { background: rgba(180,255,200,0.1); color: rgba(180,255,200,0.6); }
  .btn-icon-menu { background: rgba(0,45,18,0.6); border: 1px solid rgba(0,220,90,0.2); color: #b9ffcf; width: 36px; height: 36px; border-radius: var(--radius-xs); cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .btn-leave { background: var(--red-bg); border: 1px solid var(--red-border); color: #ff7b7b; padding: 8px 16px; border-radius: var(--radius-xs); font-size: 13px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 6px; font-family: inherit; }
  .class-body { flex: 1; display: grid; grid-template-columns: 1fr 340px; gap: 14px; padding: 14px; min-height: 0; }
  .stage { display: flex; flex-direction: column; gap: 14px; min-height: 0; }
  .video-area { flex: 1; position: relative; background: linear-gradient(135deg, #071008 0%, #0a1a0c 100%); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; display: flex; align-items: center; justify-content: center; min-height: 300px; }
  .video-placeholder { text-align: center; color: rgba(180,255,200,0.4); }
  .video-placeholder .icon-wrap { width: 90px; height: 90px; border-radius: 50%; background: rgba(0,224,90,0.08); border: 1px solid rgba(0,224,90,0.2); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; }
  .video-placeholder .icon-wrap svg { width: 42px; height: 42px; fill: rgba(0,224,90,0.6); }
  .video-placeholder h3 { font-size: 16px; color: #b9ffcf; margin-bottom: 6px; font-weight: 600; }
  .video-placeholder p { font-size: 12px; }
  .video-self { position: absolute; bottom: 14px; left: 14px; width: 150px; height: 100px; background: #0a1a0c; border: 1px solid rgba(0,220,90,0.25); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; font-size: 11px; color: var(--text-dim); overflow: hidden; }
  .video-self.active { border-color: var(--green); box-shadow: 0 0 20px rgba(0,224,90,0.3); }
  .video-self video { width: 100%; height: 100%; object-fit: cover; }
  .content-area { flex: 1; position: relative; background: #071008; border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; display: none; flex-direction: column; min-height: 300px; }
  .content-area.active { display: flex; }
  .content-area .content-header { display: flex; align-items: center; justify-content: space-between; padding: 10px 16px; background: rgba(0,30,12,0.8); border-bottom: 1px solid rgba(0,220,90,0.12); font-size: 12px; color: #b9ffcf; font-weight: 600; }
  .content-area .content-body { flex: 1; display: flex; align-items: center; justify-content: center; padding: 20px; overflow: auto; }
  .whiteboard-canvas { background: #0a1a0c; border: 1px solid rgba(0,220,90,0.2); border-radius: var(--radius-sm); cursor: pointer; max-width: 100%; touch-action: none; }
  .controls { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px; background: rgba(8,20,10,0.9); border: 1px solid var(--border); border-radius: var(--radius-md); flex-wrap: wrap; }
  .ctrl-btn { display: flex; flex-direction: column; align-items: center; gap: 4px; background: rgba(0,45,18,0.5); border: 1px solid rgba(0,220,90,0.2); color: #b9ffcf; padding: 9px 12px; border-radius: var(--radius-xs); font-size: 10px; cursor: pointer; min-width: 64px; font-family: inherit; }
  .ctrl-btn:hover { background: rgba(0,60,24,0.7); }
  .ctrl-btn.on { background: linear-gradient(135deg, var(--green), var(--green-dark)); color: var(--green-deep); border-color: var(--green); }
  .ctrl-btn.off { background: var(--red-bg); border-color: var(--red-border); color: #ff7b7b; }
  .ctrl-btn.danger { background: rgba(255,70,70,0.18); border-color: rgba(255,70,70,0.45); color: #ff7b7b; }
  .ctrl-btn:disabled { opacity: 0.35; cursor: not-allowed; }
  .sidebar { display: flex; flex-direction: column; background: rgba(8,20,10,0.9); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; min-height: 0; }
  .side-tabs { display: flex; border-bottom: 1px solid rgba(0,220,90,0.12); background: rgba(0,30,12,0.6); }
  .side-tab { flex: 1; padding: 12px; background: transparent; border: none; color: rgba(180,255,200,0.5); font-size: 13px; font-weight: 600; cursor: pointer; border-bottom: 2px solid transparent; font-family: inherit; }
  .side-tab.active { color: var(--green); border-bottom-color: var(--green); background: rgba(0,224,90,0.05); }
  .side-panel { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .participant { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: var(--radius-xs); background: var(--panel-2); border: 1px solid rgba(0,220,90,0.08); position: relative; }
  .participant.hand-raised { background: rgba(255,200,0,0.1); border-color: rgba(255,200,0,0.4); order: -1; }
  .participant .avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, var(--green), var(--green-dark)); display: flex; align-items: center; justify-content: center; color: var(--green-deep); font-weight: 700; font-size: 13px; flex-shrink: 0; }
  .participant .avatar.teacher { background: linear-gradient(135deg, #ffd94d, #c99a00); }
  .participant .info { flex: 1; min-width: 0; }
  .participant .info .pname { font-size: 13px; color: #d9ffe5; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .participant .info .prole { font-size: 10px; color: rgba(180,255,200,0.4); display: flex; gap: 4px; flex-wrap: wrap; }
  .access-badge { font-size: 9px; padding: 1px 6px; border-radius: 4px; background: rgba(0,224,90,0.15); color: var(--green); font-weight: 700; }
  .access-badge.limited { background: rgba(255,200,0,0.15); color: #ffc800; }
  .access-badge.single { background: rgba(0,180,255,0.15); color: #4dd2ff; }
  .access-badge.full { background: rgba(0,224,90,0.25); color: #7dffb0; }
  .hand-tag { color: #ffc800; font-weight: 700; }
  .chat-messages { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 10px 4px 10px 2px; }
  .chat-msg { display: flex; flex-direction: column; gap: 3px; max-width: 90%; }
  .chat-msg .sender { font-size: 10px; color: var(--green); font-weight: 600; }
  .chat-msg .bubble { background: rgba(0,45,18,0.7); border: 1px solid rgba(0,220,90,0.12); padding: 8px 12px; border-radius: var(--radius-xs); font-size: 12px; color: #d9ffe5; line-height: 1.6; word-wrap: break-word; }
  .chat-msg.mine .bubble { background: rgba(0,224,90,0.15); border-color: rgba(0,224,90,0.3); }
  .chat-msg.private .bubble { border-style: dashed; border-color: #ffc800; }
  .chat-system { text-align: center; font-size: 10px; color: rgba(180,255,200,0.35); padding: 4px; font-style: italic; }
  .chat-input-area { display: flex; gap: 8px; padding: 10px; border-top: 1px solid rgba(0,220,90,0.12); background: rgba(0,25,10,0.5); }
  .chat-input-area input { flex: 1; padding: 10px 14px; background: rgba(0,30,12,0.8); border: 1px solid rgba(0,220,90,0.18); border-radius: var(--radius-xs); color: var(--text); font-size: 13px; outline: none; font-family: inherit; }
  .chat-send { background: linear-gradient(135deg, var(--green), var(--green-dark)); border: none; border-radius: var(--radius-xs); color: var(--green-deep); width: 42px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-family: inherit; }
  .chat-send svg { width: 18px; height: 18px; fill: var(--green-deep); }
  .chat-tool-btn { background: rgba(0,45,18,0.5); border: 1px solid rgba(0,220,90,0.2); color: #b9ffcf; padding: 0 10px; border-radius: var(--radius-xs); font-size: 11px; cursor: pointer; font-family: inherit; transition: all 0.2s; }
  .chat-tool-btn.active { background: rgba(255,200,0,0.2); border-color: rgba(255,200,0,0.4); color: #ffc800; }
  .context-menu { position: fixed; z-index: 1000; background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 6px; min-width: 260px; box-shadow: 0 15px 40px rgba(0,0,0,0.7); display: none; }
  .context-menu.show { display: block; }
  .ctx-item { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 8px; cursor: pointer; font-size: 12px; color: #d9ffe5; font-family: inherit; border: none; background: transparent; width: 100%; text-align: right; }
  .ctx-item:hover { background: rgba(0,224,90,0.1); }
  .ctx-item.danger { color: #ff7b7b; }
  .ctx-item.danger:hover { background: var(--red-bg); }
  .ctx-item svg { width: 15px; height: 15px; fill: currentColor; }
  .ctx-header { font-size: 10px; color: var(--text-dim); padding: 4px 12px 8px; }
  .ctx-sep { height: 1px; background: rgba(0,220,90,0.12); margin: 4px 6px; }
  .app-menu { position: fixed; top: 60px; left: 20px; z-index: 900; background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 8px; min-width: 240px; box-shadow: 0 20px 50px rgba(0,0,0,0.8); display: none; }
  .app-menu.show { display: block; }
  .app-menu .menu-title { font-size: 10px; color: var(--text-dim); padding: 6px 12px 4px; }
  .app-menu .menu-item { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 8px; cursor: pointer; font-size: 12px; color: #d9ffe5; font-family: inherit; border: none; background: transparent; width: 100%; text-align: right; }
  .app-menu .menu-item:hover { background: rgba(0,224,90,0.1); }
  .app-menu .menu-item svg { width: 15px; height: 15px; fill: currentColor; }
  .app-menu .menu-sep { height: 1px; background: rgba(0,220,90,0.12); margin: 4px 6px; }
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 2000; display: none; align-items: center; justify-content: center; padding: 20px; }
  .modal-overlay.show { display: flex; }
  .modal-box { background: rgba(10,25,12,0.95); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 28px; width: 100%; max-width: 420px; box-shadow: 0 30px 70px rgba(0,0,0,0.8); }
  .modal-box h3 { font-size: 15px; margin-bottom: 18px; font-weight: 700; }
  .modal-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(0,220,90,0.08); font-size: 12px; }
  .modal-row .label { color: var(--text-dim); }
  .modal-row .value { color: #d9ffe5; font-weight: 600; }
  .modal-close { margin-top: 20px; width: 100%; padding: 12px; background: rgba(0,45,18,0.7); border: 1px solid rgba(0,220,90,0.25); border-radius: var(--radius-xs); color: #b9ffcf; font-size: 13px; cursor: pointer; font-family: inherit; }
  .toast-container { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; gap: 8px; z-index: 1100; pointer-events: none; }
  .toast { background: rgba(8,30,14,0.95); border: 1px solid rgba(0,224,90,0.35); color: #b9ffcf; padding: 10px 20px; border-radius: var(--radius-xs); font-size: 13px; animation: toastIn 0.3s ease; direction: rtl; }
  .toast.danger { border-color: rgba(255,70,70,0.4); color: #ff9b9b; background: rgba(30,8,8,0.95); }
  @keyframes toastIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .students-bar { display: none; gap: 8px; padding: 8px; background: rgba(8,20,10,0.9); border: 1px solid var(--border); border-radius: var(--radius-md); overflow-x: auto; flex-wrap: nowrap; }
  .students-bar.active { display: flex; }
  .student-tile { position: relative; min-width: 160px; height: 100px; background: #0a1a0c; border: 1px solid rgba(0,220,90,0.25); border-radius: var(--radius-sm); overflow: hidden; flex-shrink: 0; }
  .student-tile video { width: 100%; height: 100%; object-fit: cover; }
  .student-tile .tile-name { position: absolute; bottom: 4px; right: 4px; background: rgba(0,0,0,0.6); color: #b9ffcf; font-size: 10px; padding: 2px 6px; border-radius: 6px; max-width: 90%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .attendance-box { display: none; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 1500; background: rgba(10,25,12,0.98); border: 1px solid rgba(0,224,90,0.4); border-radius: var(--radius-lg); padding: 24px; width: 90%; max-width: 500px; box-shadow: 0 30px 80px rgba(0,0,0,0.9); }
  .attendance-box.show { display: block; }
  .attendance-box h3 { color: var(--green); font-size: 16px; margin-bottom: 6px; }
  .attendance-box .att-sub { color: var(--text-dim); font-size: 11px; margin-bottom: 16px; }
  .attendance-list { max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; padding: 8px; background: rgba(0,20,8,0.5); border-radius: var(--radius-sm); border: 1px solid rgba(0,220,90,0.1); }
  .att-row { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-radius: 8px; background: rgba(0,35,14,0.6); border: 1px solid rgba(0,220,90,0.1); font-size: 12px; }
  .att-row .att-name { color: #d9ffe5; font-weight: 600; }
  .att-row .att-time { color: var(--text-dim); font-size: 10px; direction: ltr; }
  .att-row .att-check { color: var(--green); font-weight: 700; }
  .attendance-actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .att-btn { flex: 1; min-width: 120px; padding: 12px; border: none; border-radius: var(--radius-xs); font-size: 13px; font-weight: 700; cursor: pointer; font-family: inherit; transition: all 0.2s; }
  .att-btn.primary { background: linear-gradient(135deg, var(--green), var(--green-dark)); color: var(--green-deep); }
  .att-btn.primary:hover { box-shadow: 0 8px 20px rgba(0,224,90,0.35); }
  .att-btn.danger { background: var(--red-bg); border: 1px solid var(--red-border); color: #ff7b7b; }
  .att-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .att-empty { text-align: center; color: var(--text-dim); font-size: 11px; padding: 20px; }
  @media (max-width: 900px) {
    .class-body { grid-template-columns: 1fr; grid-template-rows: auto 1fr auto; padding: 8px; gap: 8px; }
    .stage { min-height: 45vh; order: 1; }
    .sidebar { max-height: 40vh; order: 2; }
    .controls { gap: 5px; padding: 7px; }
    .ctrl-btn { min-width: 54px; padding: 7px 6px; font-size: 9px; }
    .topbar { padding: 8px 12px; }
    .class-title .name { font-size: 13px; }
    .video-self { width: 90px; height: 60px; font-size: 9px; }
    .login-container { padding: 28px 18px; }
    .logo-area h1 { font-size: 18px; }
    .student-tile { min-width: 120px; height: 80px; }
  }
</style>
</head>
<body>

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
      <div class="form-group"><label for="username">نام کاربری (معلم)</label><input type="text" id="username" placeholder="نام کاربری خود را وارد کنید" autocomplete="username"></div>
      <div class="form-group"><label for="password">رمز عبور</label><input type="password" id="password" placeholder="رمز عبور را وارد کنید" autocomplete="current-password"></div>
      <button type="submit" class="btn-login" id="userLoginBtn">ورود</button>
    </form>
    <form id="studentForm" class="hidden" novalidate>
      <div class="form-group"><label for="studentName">نام دانش‌آموز</label><input type="text" id="studentName" placeholder="نام و نام خانوادگی خود را وارد کنید" autocomplete="off"></div>
      <button type="submit" class="btn-login" id="studentLoginBtn">ورود به‌عنوان دانش‌آموز</button>
    </form>
    <div class="message-box" id="messageBox"></div>
  </div>
</div>

<div class="creator-credit">ali.ali.barghamadi.4.4@gmail.com</div>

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
      <div class="user-chip"><div class="user-avatar" id="userAvatar">م</div><span id="userChipName">کاربر</span><span class="user-role-badge" id="userRoleBadge">معلم</span></div>
      <button class="btn-icon-menu" id="appMenuBtn" title="منوی برنامه"><svg class="svg-ico" viewBox="0 0 24 24"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg></button>
      <button class="btn-leave" id="leaveBtn"><svg class="svg-ico" viewBox="0 0 24 24"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.59L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>خروج</button>
    </div>
  </div>

  <div class="app-menu" id="appMenu">
    <div class="menu-title">اطلاعات جلسه</div>
    <button class="menu-item" id="menuUserInfo"><svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>اطلاعات کاربری</button>
    <button class="menu-item" id="menuConnection"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>کیفیت اتصال</button>
    <div class="menu-sep"></div>
    <div class="menu-title">مدیریت جلسه</div>
    <button class="menu-item" id="menuLowerHands"><svg viewBox="0 0 24 24"><path d="M9 11.24V7.5C9 6.12 10.12 5 11.5 5S14 6.12 14 7.5v3.74c1.21-.81 2-2.18 2-3.74C16 5.01 13.99 3 11.5 3S7 5.01 7 7.5c0 1.56.79 2.93 2 3.74zm9.84 4.63l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z"/></svg>پایین آوردن همهٔ دست‌ها</button>
    <button class="menu-item" id="menuAttendance"><svg viewBox="0 0 24 24"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>باکس حضور و غیاب</button>
    <div class="menu-sep"></div>
    <button class="menu-item" id="menuLeave"><svg viewBox="0 0 24 24"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.59L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>خروج از کلاس</button>
  </div>

  <div class="class-body">
    <div class="stage">
      <div class="video-area" id="videoArea">
        <div class="video-placeholder">
          <div class="icon-wrap"><svg viewBox="0 0 24 24"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg></div>
          <h3>به کلاس مجازی خوش آمدید</h3>
          <p>در انتظار شروع جلسه توسط معلم...</p>
        </div>
        <div class="video-self" id="selfVideo">دوربین شما خاموش است</div>
      </div>

      <div class="students-bar" id="studentsBar"></div>

      <div class="content-area" id="contentArea">
        <div class="content-header"><span id="contentTitle">نمایش فایل</span><button id="closeContentBtn" style="background:rgba(0,45,18,0.5);border:1px solid rgba(0,220,90,0.2);color:#b9ffcf;padding:4px 10px;border-radius:8px;font-size:10px;cursor:pointer;font-family:inherit;">بستن</button></div>
        <div class="content-body" id="contentBody"><canvas class="whiteboard-canvas" id="whiteboardCanvas" width="800" height="450"></canvas></div>
      </div>

      <div class="controls">
        <button class="ctrl-btn off" id="micBtn"><svg class="svg-ico svg-ico-lg" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5-3c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg><span>میکروفن</span></button>
        <button class="ctrl-btn off" id="camBtn"><svg class="svg-ico svg-ico-lg" viewBox="0 0 24 24"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg><span>دوربین</span></button>
        <button class="ctrl-btn" id="shareBtn"><svg class="svg-ico svg-ico-lg" viewBox="0 0 24 24"><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/></svg><span>اشتراک صفحه</span></button>
        <button class="ctrl-btn" id="whiteboardBtn"><svg class="svg-ico svg-ico-lg" viewBox="0 0 24 24"><path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7l-2 3h2l2-3h4l2 3h2l-2-3h7c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H3V6h18v12z"/></svg><span>وایت‌برد</span></button>
        <button class="ctrl-btn" id="showFileBtn"><svg class="svg-ico svg-ico-lg" viewBox="0 0 24 24"><path d="M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z"/></svg><span>نمایش فایل</span></button>
        <button class="ctrl-btn" id="handBtn"><svg class="svg-ico svg-ico-lg" viewBox="0 0 24 24"><path d="M9 11.24V7.5C9 6.12 10.12 5 11.5 5S14 6.12 14 7.5v3.74c1.21-.81 2-2.18 2-3.74C16 5.01 13.99 3 11.5 3S7 5.01 7 7.5c0 1.56.79 2.93 2 3.74zm9.84 4.63l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z"/></svg><span>دست بلند</span></button>
        <button class="ctrl-btn danger" id="ctrlLeaveBtn"><svg class="svg-ico svg-ico-lg" viewBox="0 0 24 24"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.59L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg><span>خروج</span></button>
      </div>
    </div>

    <div class="sidebar">
      <div class="side-tabs"><button class="side-tab active" id="sideTabUsers">شرکت‌کنندگان</button><button class="side-tab" id="sideTabChat">چت</button></div>
      <div class="side-panel" id="panelUsers"></div>
      <div class="side-panel hidden" id="panelChat" style="padding:0; gap:0;">
        <div class="chat-messages" id="chatMessages"></div>
        <div class="chat-input-area">
          <button id="privateChatToggle" class="chat-tool-btn">خصوصی</button>
          <input type="text" id="chatInput" placeholder="پیام خود را بنویسید...">
          <button class="chat-send" id="chatSendBtn"><svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></button>
        </div>
      </div>
    </div>
  </div>
</div>

<div class="attendance-box" id="attendanceBox">
  <h3>حضور و غیاب</h3>
  <div class="att-sub" id="attSub">در انتظار شروع</div>
  <div class="attendance-list" id="attendanceList"></div>
  <div class="attendance-actions" id="attendanceActions"></div>
</div>

<input type="file" id="pdfFileInput" accept=".pdf" style="display:none;">

<div class="context-menu" id="contextMenu"></div>
<div class="modal-overlay" id="modalOverlay"><div class="modal-box"><h3 id="modalTitle">اطلاعات</h3><div id="modalContent"></div><button class="modal-close" id="modalCloseBtn">بستن</button></div></div>
<div class="toast-container" id="toastContainer"></div>

<script src="/socket.io/socket.io.js"></script>
<script>
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

(function() {
  const VALID_PASSWORD = 'molavi.onlin.1382.44';
  const socket = io();

  const $ = id => document.getElementById(id);
  const loginScreen = $('loginScreen'), classScreen = $('classScreen');
  const tabUser = $('tabUser'), tabStudent = $('tabStudent');
  const userForm = $('userForm'), studentForm = $('studentForm');
  const usernameInput = $('username'), passwordInput = $('password'), studentNameInput = $('studentName');
  const userLoginBtn = $('userLoginBtn'), studentLoginBtn = $('studentLoginBtn'), messageBox = $('messageBox');
  const userChipName = $('userChipName'), userAvatar = $('userAvatar'), userRoleBadge = $('userRoleBadge');
  const selfVideo = $('selfVideo'), studentsBar = $('studentsBar');
  const micBtn = $('micBtn'), camBtn = $('camBtn'), shareBtn = $('shareBtn'), whiteboardBtn = $('whiteboardBtn'), showFileBtn = $('showFileBtn'), handBtn = $('handBtn');
  const leaveBtn = $('leaveBtn'), ctrlLeaveBtn = $('ctrlLeaveBtn');
  const sideTabUsers = $('sideTabUsers'), sideTabChat = $('sideTabChat'), panelUsers = $('panelUsers'), panelChat = $('panelChat');
  const chatMessages = $('chatMessages'), chatInput = $('chatInput'), chatSendBtn = $('chatSendBtn'), privateChatToggle = $('privateChatToggle');
  const toastContainer = $('toastContainer'), contextMenu = $('contextMenu'), appMenuBtn = $('appMenuBtn'), appMenu = $('appMenu');
  const videoArea = $('videoArea'), contentArea = $('contentArea'), closeContentBtn = $('closeContentBtn');
  const modalOverlay = $('modalOverlay'), modalTitle = $('modalTitle'), modalContent = $('modalContent'), modalCloseBtn = $('modalCloseBtn');
  const attendanceBox = $('attendanceBox'), attendanceList = $('attendanceList'), attendanceActions = $('attendanceActions'), attSub = $('attSub');
  const pdfFileInput = $('pdfFileInput'), whiteboardCanvas = $('whiteboardCanvas');

  let currentUser = null;
  let participants = [];
  let myAccess = { full: false, limited: false, single: null };
  let isMicOn = false, isCamOn = false, isHandUp = false, isSharing = false;
  let isDrawing = false;
  let whiteboardCtx = null;
  let localStream = null, screenStream = null;
  let peerConnections = new Map();
  let remoteAudioElements = new Map();
  let privateChatMode = false;
  let privateChatTarget = null;
  let joined = false;
  let attendanceActive = false;
  let attendanceList_data = [];
  let pdfDoc = null;
  let currentPdfPage = 1;
  let isPresentingFile = false;
  let file_name = '';

  const rtcConfig = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'turn:openrelay.metered.ca:80', username: 'openrelayproject', credential: 'openrelayproject' },
      { urls: 'turn:openrelay.metered.ca:443', username: 'openrelayproject', credential: 'openrelayproject' },
      { urls: 'turn:openrelay.metered.ca:443?transport=tcp', username: 'openrelayproject', credential: 'openrelayproject' }
    ],
    iceTransportPolicy: 'relay',
    iceCandidatePoolSize: 10
  };

  function isTeacher() { return currentUser && currentUser.role === 'teacher'; }
  function hasSingle(kind) { return isTeacher() || myAccess.full || myAccess.limited || myAccess.single === kind; }
  function canUseMic() { return hasSingle('mic'); }
  function canUseCam() { return hasSingle('cam'); }
  function canUseShare() { return hasSingle('share'); }
  function canUseWhiteboard() { return hasSingle('mic'); }
  function canUseFile() { return hasSingle('share'); }
  function canKickOrGrant() { return isTeacher(); }

  function accessLabel(a) {
    if (!a) return '';
    if (a.full) return 'دسترسی کامل';
    if (a.limited) return 'دسترسی محدود';
    if (a.single === 'mic') return 'فقط میکروفن';
    if (a.single === 'cam') return 'فقط دوربین';
    if (a.single === 'share') return 'فقط اشتراک صفحه';
    return '';
  }
  function accessClass(a) {
    if (!a) return '';
    if (a.full) return 'full';
    if (a.limited) return 'limited';
    if (a.single) return 'single';
    return '';
  }

  function showMessage(text, type) { messageBox.textContent = text; messageBox.className = 'message-box ' + type; }
  function clearMessage() { messageBox.textContent = ''; messageBox.className = 'message-box'; }
  function toast(text, danger) {
    const el = document.createElement('div');
    el.className = 'toast' + (danger ? ' danger' : '');
    el.textContent = text;
    toastContainer.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }
  function escapeHtml(str) { const d = document.createElement('div'); d.textContent = str; return d.innerHTML; }

  function switchMode(mode) {
    clearMessage();
    if (mode === 'user') {
      tabUser.classList.add('active'); tabStudent.classList.remove('active');
      userForm.classList.remove('hidden'); studentForm.classList.add('hidden'); usernameInput.focus();
    } else {
      tabStudent.classList.add('active'); tabUser.classList.remove('active');
      studentForm.classList.remove('hidden'); userForm.classList.add('hidden'); studentNameInput.focus();
    }
  }
  tabUser.addEventListener('click', () => switchMode('user'));
  tabStudent.addEventListener('click', () => switchMode('student'));

  function openModal(title, html) { modalTitle.textContent = title; modalContent.innerHTML = html; modalOverlay.classList.add('show'); }
  function closeModal() { modalOverlay.classList.remove('show'); }
  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });

  userForm.addEventListener('submit', (e) => {
    e.preventDefault(); clearMessage();
    const u = usernameInput.value.trim(), p = passwordInput.value.trim();
    if (!u) return showMessage('نام کاربری را وارد کنید.', 'error');
    if (!p) return showMessage('رمز عبور را وارد کنید.', 'error');
    if (p !== VALID_PASSWORD) { showMessage('رمز عبور اشتباه است.', 'error'); passwordInput.value = ''; return; }
    userLoginBtn.disabled = true; userLoginBtn.innerHTML = 'در حال ورود...<span class="spinner"></span>';
    setTimeout(() => {
      currentUser = { name: u, role: 'teacher' };
      userLoginBtn.disabled = false; userLoginBtn.textContent = 'ورود';
      enterClass();
    }, 600);
  });

  studentForm.addEventListener('submit', (e) => {
    e.preventDefault(); clearMessage();
    const n = studentNameInput.value.trim();
    if (!n) return showMessage('نام دانش‌آموز را وارد کنید.', 'error');
    if (n.length < 3) return showMessage('نام باید حداقل ۳ کاراکتر باشد.', 'error');
    studentLoginBtn.disabled = true; studentLoginBtn.innerHTML = 'در حال ورود...<span class="spinner"></span>';
    setTimeout(() => {
      currentUser = { name: n, role: 'student' };
      studentLoginBtn.disabled = false; studentLoginBtn.textContent = 'ورود به‌عنوان دانش‌آموز';
      enterClass();
    }, 600);
  });

  [usernameInput, passwordInput, studentNameInput].forEach(i => i.addEventListener('input', clearMessage));

  function enterClass() {
    loginScreen.classList.add('hidden'); classScreen.classList.remove('hidden');
    userChipName.textContent = currentUser.name;
    userAvatar.textContent = currentUser.name.charAt(0);
    updateRoleBadge();
    socket.emit('join', { name: currentUser.name, role: currentUser.role });
    joined = true;
    setupWhiteboard();
    renderSystemMessage('شما وارد کلاس شدید.');
    toast('به کلاس مجازی خوش آمدید، ' + currentUser.name);
  }

  function updateRoleBadge() {
    if (isTeacher()) { userRoleBadge.textContent = 'معلم'; userRoleBadge.className = 'user-role-badge'; }
    else if (myAccess.full) { userRoleBadge.textContent = 'دسترسی کامل'; userRoleBadge.className = 'user-role-badge'; }
    else if (myAccess.limited) { userRoleBadge.textContent = 'دسترسی محدود'; userRoleBadge.className = 'user-role-badge'; }
    else if (myAccess.single) { userRoleBadge.textContent = accessLabel(myAccess); userRoleBadge.className = 'user-role-badge'; }
    else { userRoleBadge.textContent = 'دانش‌آموز'; userRoleBadge.className = 'user-role-badge student'; }
    updateControlsForRole();
  }

  function updateControlsForRole() {
    micBtn.disabled = !canUseMic();
    camBtn.disabled = !canUseCam();
    shareBtn.disabled = !canUseShare();
    whiteboardBtn.disabled = !canUseWhiteboard();
    showFileBtn.disabled = !canUseFile();
  }

  socket.on('access-state', (a) => { myAccess = a || { full: false, limited: false, single: null }; updateRoleBadge(); });
  socket.on('access-granted', (d) => {
    toast('دسترسی ' + (d.type === 'full' ? 'کامل' : d.type === 'limited' ? 'محدود' : d.single === 'mic' ? 'میکروفن' : d.single === 'cam' ? 'دوربین' : 'اشتراک صفحه') + ' به ' + d.name + ' داده شد.');
  });
  socket.on('access-error', (d) => toast(d.message, true));

  socket.on('user-list', (users) => {
    const prevIds = new Set(participants.map(p => p.id));
    const wasEmpty = participants.length === 0;
    participants = users;
    renderParticipants();
    const me = participants.find(p => currentUser && p.name === currentUser.name);
    if (me) { isHandUp = me.handRaised; handBtn.classList.toggle('on', isHandUp); }

    const newMembers = participants.filter(p => !prevIds.has(p.id) && p.id !== socket.id);
    if (newMembers.length > 0 && localStream && localStream.getTracks().length > 0) {
      newMembers.forEach(p => setTimeout(() => callPeer(p.id), 500));
    }
    if (joined && wasEmpty && participants.length > 1) {
      const others = participants.filter(p => p.id !== socket.id);
      others.forEach(p => setTimeout(() => socket.emit('request-stream', { targetId: p.id }), 700));
    }
    if (localStream && localStream.getTracks().length > 0) {
      participants.forEach(p => {
        if (p.id !== socket.id && !peerConnections.has(p.id)) setTimeout(() => callPeer(p.id), 800);
      });
    }
  });

  socket.on('request-stream', (p) => {
    if (localStream && localStream.getTracks().length > 0 && p.fromId !== socket.id) {
      setTimeout(() => callPeer(p.fromId), 300);
    }
  });

  socket.on('ice-restart-request', (payload) => {
    if (peerConnections.has(payload.fromId)) {
      try { peerConnections.get(payload.fromId).close(); } catch(e) {}
      peerConnections.delete(payload.fromId);
    }
    if (localStream && localStream.getTracks().length > 0) callPeer(payload.fromId);
  });

  // ===== نمایش فایل (PDF.js) =====
  showFileBtn.addEventListener('click', () => {
    if (!canUseFile()) return;
    pdfFileInput.click();
  });

  pdfFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target.result;
      file_name = file.name;
      socket.emit('file-share-start', { url: dataUrl, name: file.name });
      isPresentingFile = true;
      contentArea.classList.add('active');
      videoArea.style.display = 'none';
      currentPdfPage = 1;
      await loadAndRenderPdf(dataUrl);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  async function waitForPdfJs() {
    if (window.pdfjsLib) return;
    return new Promise(resolve => {
      const check = setInterval(() => {
        if (window.pdfjsLib) { clearInterval(check); resolve(); }
      }, 200);
    });
  }

  async function loadAndRenderPdf(url) {
    try {
      await waitForPdfJs();
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      const loadingTask = pdfjsLib.getDocument(url);
      pdfDoc = await loadingTask.promise;
      await renderPdfPage(currentPdfPage);
    } catch (err) {
      console.error('PDF load error:', err);
      toast('خطا در بارگذاری فایل: ' + err.message, true);
    }
  }

  async function renderPdfPage(pageNum) {
    if (!pdfDoc) return;
    const page = await pdfDoc.getPage(pageNum);
    const canvas = whiteboardCanvas;
    const ctx = canvas.getContext('2d');
    const viewport = page.getViewport({ scale: 1.5 });
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: ctx, viewport: viewport }).promise;
    $('contentTitle').textContent = `صفحه ${pageNum} از ${pdfDoc.numPages}${file_name ? ' — ' + file_name : ''}`;
  }

  socket.on('file-share-started', async (data) => {
    file_name = data.name || '';
    currentPdfPage = data.page || 1;
    isPresentingFile = false;
    contentArea.classList.add('active');
    videoArea.style.display = 'none';
    await loadAndRenderPdf(data.url);
  });

  socket.on('file-share-page', async (data) => {
    if (!pdfDoc) {
      const check = setInterval(async () => {
        if (pdfDoc) {
          clearInterval(check);
          currentPdfPage = data.page;
          await renderPdfPage(currentPdfPage);
        }
      }, 300);
      return;
    }
    currentPdfPage = data.page;
    await renderPdfPage(currentPdfPage);
  });

  socket.on('file-share-stopped', () => {
    contentArea.classList.remove('active');
    videoArea.style.display = 'flex';
    pdfDoc = null;
    isPresentingFile = false;
    file_name = '';
    $('contentTitle').textContent = 'نمایش فایل';
  });

  whiteboardCanvas.addEventListener('click', async (e) => {
    if (isPresentingFile && pdfDoc) {
      if (currentPdfPage < pdfDoc.numPages) {
        currentPdfPage++;
        await renderPdfPage(currentPdfPage);
        socket.emit('file-share-page', { page: currentPdfPage });
      }
    }
  });

  closeContentBtn.addEventListener('click', () => {
    contentArea.classList.remove('active');
    videoArea.style.display = 'flex';
    if (isPresentingFile) {
      socket.emit('file-share-stop');
      isPresentingFile = false;
    }
    pdfDoc = null;
    file_name = '';
  });

  // ===== چت خصوصی =====
  privateChatToggle.addEventListener('click', () => {
    privateChatMode = !privateChatMode;
    privateChatToggle.classList.toggle('active', privateChatMode);
    if (privateChatMode) {
      const targets = participants.filter(p => p.id !== socket.id && (p.role === 'teacher' || p.access?.full || p.access?.limited));
      if (targets.length > 0) {
        privateChatTarget = targets[0].id;
        toast('چت خصوصی با ' + targets[0].name + ' فعال شد');
      } else {
        privateChatMode = false;
        privateChatToggle.classList.remove('active');
        toast('کاربری برای چت خصوصی وجود ندارد', true);
      }
    } else {
      privateChatTarget = null;
      toast('چت خصوصی غیرفعال شد');
    }
  });

  socket.on('private-chat', (data) => { addChatMessage(data.fromName + ' (خصوصی)', data.text, false, true); });
  socket.on('private-chat-sent', (data) => { addChatMessage('شما (خصوصی)', data.text, true, true); });

  // ===== حضور و غیاب =====
  socket.on('attendance-started', () => {
    attendanceActive = true;
    attendanceList_data = [];
    renderAttendance();
    if (!isTeacher()) attendanceBox.classList.add('show');
  });

  socket.on('attendance-closed', () => {
    attendanceActive = false;
    renderAttendance();
    if (!isTeacher()) setTimeout(() => attendanceBox.classList.remove('show'), 3000);
  });

  socket.on('attendance-marked', (data) => { attendanceList_data = data.list; renderAttendance(); });

  function renderAttendance() {
    if (isTeacher() && attendanceActive) attendanceBox.classList.add('show');
    const isOpen = attendanceActive;
    attSub.textContent = isOpen ? 'حاضری خود را ثبت کنید' : 'حضور و غیاب بسته شده است';
    attendanceList.innerHTML = '';
    if (!attendanceList_data.length) {
      attendanceList.innerHTML = '<div class="att-empty">هنوز کسی حاضری نزده است</div>';
    } else {
      attendanceList_data.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'att-row';
        row.innerHTML = `<span class="att-name">${escapeHtml(item.name)}</span><span class="att-time">${item.time}</span><span class="att-check">✓</span>`;
        attendanceList.appendChild(row);
      });
    }
    attendanceActions.innerHTML = '';
    if (isTeacher()) {
      if (isOpen) {
        const closeBtn = document.createElement('button');
        closeBtn.className = 'att-btn danger';
        closeBtn.textContent = 'بستن حضور و غیاب';
        closeBtn.onclick = () => { socket.emit('attendance-close'); attendanceBox.classList.remove('show'); };
        attendanceActions.appendChild(closeBtn);
      } else {
        const openBtn = document.createElement('button');
        openBtn.className = 'att-btn primary';
        openBtn.textContent = 'شروع حضور و غیاب';
        openBtn.onclick = () => { socket.emit('attendance-start'); };
        attendanceActions.appendChild(openBtn);
        const hideBtn = document.createElement('button');
        hideBtn.className = 'att-btn danger';
        hideBtn.textContent = 'بستن پنجره';
        hideBtn.onclick = () => attendanceBox.classList.remove('show');
        attendanceActions.appendChild(hideBtn);
      }
    } else {
      if (isOpen) {
        const already = attendanceList_data.find(a => a.name === currentUser.name);
        if (already) {
          const btn = document.createElement('button');
          btn.className = 'att-btn primary';
          btn.textContent = 'حاضری ثبت شد ✓';
          btn.disabled = true;
          attendanceActions.appendChild(btn);
        } else {
          const btn = document.createElement('button');
          btn.className = 'att-btn primary';
          btn.textContent = 'حاضری می‌زنم';
          btn.onclick = () => { socket.emit('attendance-mark', { name: currentUser.name }); btn.disabled = true; btn.textContent = 'در حال ثبت...'; };
          attendanceActions.appendChild(btn);
        }
      } else {
        const btn = document.createElement('button');
        btn.className = 'att-btn danger';
        btn.textContent = 'بستن';
        btn.onclick = () => attendanceBox.classList.remove('show');
        attendanceActions.appendChild(btn);
      }
    }
  }

  $('menuAttendance').addEventListener('click', () => {
    appMenu.classList.remove('show');
    if (!isTeacher()) return;
    attendanceBox.classList.add('show');
    renderAttendance();
  });

  function setupWhiteboard() {
    const canvas = document.getElementById('whiteboardCanvas');
    if (!canvas) return;
    whiteboardCtx = canvas.getContext('2d');
    whiteboardCtx.fillStyle = '#0a1a0c';
    whiteboardCtx.fillRect(0, 0, canvas.width, canvas.height);
    whiteboardCtx.strokeStyle = '#00e05a';
    whiteboardCtx.lineWidth = 3;
    whiteboardCtx.lineCap = 'round';
    whiteboardCtx.lineJoin = 'round';
    const start = (x, y) => { if (!canUseWhiteboard() || isPresentingFile) return; isDrawing = true; whiteboardCtx.beginPath(); whiteboardCtx.moveTo(x, y); socket.emit('draw', { type: 'start', x, y }); };
    const move = (x, y) => { if (!isDrawing) return; whiteboardCtx.lineTo(x, y); whiteboardCtx.stroke(); socket.emit('draw', { type: 'move', x, y }); };
    const end = () => { if (isDrawing) { isDrawing = false; socket.emit('draw', { type: 'end' }); } };
    canvas.addEventListener('mousedown', (e) => { const r = canvas.getBoundingClientRect(); start((e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height)); });
    canvas.addEventListener('mousemove', (e) => { if (!isDrawing) return; const r = canvas.getBoundingClientRect(); move((e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height)); });
    canvas.addEventListener('mouseup', end); canvas.addEventListener('mouseleave', end);
    canvas.addEventListener('touchstart', (e) => { e.preventDefault(); const r = canvas.getBoundingClientRect(); const t = e.touches[0]; start((t.clientX - r.left) * (canvas.width / r.width), (t.clientY - r.top) * (canvas.height / r.height)); }, { passive: false });
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); if (!isDrawing) return; const r = canvas.getBoundingClientRect(); const t = e.touches[0]; move((t.clientX - r.left) * (canvas.width / r.width), (t.clientY - r.top) * (canvas.height / r.height)); }, { passive: false });
    canvas.addEventListener('touchend', end);
  }
  socket.on('draw', (data) => {
    if (!whiteboardCtx || isPresentingFile) return;
    if (data.type === 'start') { whiteboardCtx.beginPath(); whiteboardCtx.moveTo(data.x, data.y); }
    else if (data.type === 'move') { whiteboardCtx.lineTo(data.x, data.y); whiteboardCtx.stroke(); }
  });
  whiteboardBtn.addEventListener('click', () => { if (!canUseWhiteboard()) return; contentArea.classList.add('active'); videoArea.style.display = 'none'; isPresentingFile = false; pdfDoc = null; setTimeout(setupWhiteboard, 50); });

  async function buildLocalStream() {
    const constraints = { video: isCamOn ? true : false, audio: isMicOn ? true : false };
    if (isSharing && screenStream) constraints.video = false;
    if (!constraints.video && !constraints.audio) return new MediaStream();
    try {
      const s = await navigator.mediaDevices.getUserMedia(constraints);
      if (isSharing && screenStream) { const t = screenStream.getVideoTracks()[0]; if (t) s.addTrack(t); }
      return s;
    } catch (err) { toast('دسترسی به دستگاه ممکن نشد: ' + err.message, true); return null; }
  }

  function createPeerConnection(targetId) {
    if (peerConnections.has(targetId)) { try { peerConnections.get(targetId).close(); } catch(e) {} peerConnections.delete(targetId); }
    const pc = new RTCPeerConnection(rtcConfig);
    peerConnections.set(targetId, pc);
    pc._targetId = targetId;
    pc.onicecandidate = (e) => { if (e.candidate) socket.emit('webrtc-ice-candidate', { targetId, candidate: e.candidate }); };
    pc.oniceconnectionstatechange = () => {
      if (pc.iceConnectionState === 'disconnected' || pc.iceConnectionState === 'failed') {
        try { pc.restartIce(); } catch(e) {}
        setTimeout(() => {
          if (['disconnected', 'failed'].includes(pc.iceConnectionState)) {
            if (peerConnections.has(targetId)) {
              try { peerConnections.get(targetId).close(); } catch(e) {}
              peerConnections.delete(targetId);
            }
            if (localStream && localStream.getTracks().length > 0) callPeer(targetId);
          }
        }, 5000);
      }
    };
    pc.ontrack = (e) => {
      const stream = e.streams[0];
      if (!remoteAudioElements.has(targetId)) {
        const a = document.createElement('audio');
        a.autoplay = true; a.playsInline = true; a.srcObject = stream; a.style.display = 'none';
        document.body.appendChild(a); remoteAudioElements.set(targetId, a);
        a.play().catch(() => {});
      }
      const remoteUser = participants.find(p => p.id === targetId);
      if (remoteUser && remoteUser.role === 'teacher' && currentUser.role === 'student') showRemoteVideo(stream);
      else { const name = remoteUser ? remoteUser.name : 'کاربر'; showStudentTile(targetId, name, stream); }
    };
    pc.onnegotiationneeded = async () => {
      try {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit('webrtc-offer', { targetId: pc._targetId, sdp: pc.localDescription });
      } catch (err) { console.error('negotiationneeded error:', err); }
    };
    if (localStream) localStream.getTracks().forEach(t => { if (!pc.getSenders().find(s => s.track === t)) pc.addTrack(t, localStream); });
    return pc;
  }

  function showRemoteVideo(stream) {
    const ex = videoArea.querySelector('video');
    if (ex) { ex.srcObject = stream; return; }
    videoArea.innerHTML = '';
    const v = document.createElement('video');
    v.autoplay = true; v.playsInline = true; v.srcObject = stream;
    v.style.width = '100%'; v.style.height = '100%'; v.style.objectFit = 'contain';
    videoArea.appendChild(v);
    const sb = document.createElement('div');
    sb.className = 'video-self'; sb.id = 'selfVideo'; sb.textContent = 'دوربین شما خاموش است';
    videoArea.appendChild(sb);
  }

  function showStudentTile(id, name, stream) {
    studentsBar.classList.add('active');
    let tile = document.getElementById('tile-' + id);
    if (!tile) {
      tile = document.createElement('div');
      tile.className = 'student-tile';
      tile.id = 'tile-' + id;
      const v = document.createElement('video'); v.autoplay = true; v.playsInline = true; tile.appendChild(v);
      const n = document.createElement('div'); n.className = 'tile-name'; n.textContent = name; tile.appendChild(n);
      studentsBar.appendChild(tile);
    }
    const v = tile.querySelector('video'); v.srcObject = stream; v.play().catch(() => {});
  }

  async function callPeer(targetId) {
    if (!localStream) { localStream = await buildLocalStream(); }
    if (!localStream) return;
    const pc = createPeerConnection(targetId);
    localStream.getTracks().forEach(t => { if (!pc.getSenders().find(s => s.track === t)) pc.addTrack(t, localStream); });
  }

  async function broadcastMyStream() {
    if (!localStream || localStream.getTracks().length === 0) return;
    for (const p of participants) { if (p.id === socket.id) continue; await callPeer(p.id); }
  }

  socket.on('webrtc-offer', async (p) => {
    try {
      const pc = createPeerConnection(p.fromId);
      await pc.setRemoteDescription(new RTCSessionDescription(p.sdp));
      if (localStream) localStream.getTracks().forEach(t => { if (!pc.getSenders().find(s => s.track === t)) pc.addTrack(t, localStream); });
      const ans = await pc.createAnswer();
      await pc.setLocalDescription(ans);
      socket.emit('webrtc-answer', { targetId: p.fromId, sdp: pc.localDescription });
    } catch (err) { console.error('offer error:', err); }
  });

  socket.on('webrtc-answer', async (p) => {
    const pc = peerConnections.get(p.fromId);
    if (pc) try { await pc.setRemoteDescription(new RTCSessionDescription(p.sdp)); } catch(e) {}
  });

  socket.on('webrtc-ice-candidate', async (p) => {
    const pc = peerConnections.get(p.fromId);
    if (pc && p.candidate) try { await pc.addIceCandidate(new RTCIceCandidate(p.candidate)); } catch(e) {}
  });

  async function rebuildAllConnections() {
    peerConnections.forEach(pc => { try { pc.close(); } catch(e) {} });
    peerConnections.clear();
    remoteAudioElements.forEach(a => { a.srcObject = null; a.remove(); });
    remoteAudioElements.clear();
    studentsBar.innerHTML = ''; studentsBar.classList.remove('active');
    if (!localStream || localStream.getTracks().length === 0) return;
    await broadcastMyStream();
  }

  micBtn.addEventListener('click', async () => {
    if (!canUseMic()) return;
    if (!isMicOn) {
      try {
        const ms = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        const mt = ms.getAudioTracks()[0];
        if (localStream) { localStream.getAudioTracks().forEach(t => t.stop()); localStream.addTrack(mt); }
        else localStream = ms;
        isMicOn = true; micBtn.classList.add('on'); micBtn.classList.remove('off');
        await rebuildAllConnections();
        toast('میکروفن روشن شد');
      } catch (err) { toast('دسترسی به میکروفن ممکن نشد: ' + err.message, true); }
    } else {
      if (localStream) localStream.getAudioTracks().forEach(t => t.stop());
      isMicOn = false; micBtn.classList.remove('on'); micBtn.classList.add('off');
      await rebuildAllConnections();
      toast('میکروفن خاموش شد');
    }
  });

  camBtn.addEventListener('click', async () => {
    if (!canUseCam()) return;
    if (!isCamOn) {
      try {
        const cs = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        const ct = cs.getVideoTracks()[0];
        if (localStream) { localStream.getVideoTracks().forEach(t => t.stop()); localStream.addTrack(ct); }
        else localStream = cs;
        const v = document.createElement('video');
        v.autoplay = true; v.playsInline = true; v.muted = true; v.srcObject = new MediaStream([ct]);
        selfVideo.innerHTML = ''; selfVideo.appendChild(v); selfVideo.classList.add('active');
        isCamOn = true; camBtn.classList.add('on'); camBtn.classList.remove('off');
        await rebuildAllConnections();
        toast('دوربین روشن شد');
      } catch (err) { toast('دسترسی به دوربین ممکن نشد: ' + err.message, true); }
    } else {
      if (localStream) localStream.getVideoTracks().forEach(t => t.stop());
      selfVideo.innerHTML = 'دوربین شما خاموش است'; selfVideo.classList.remove('active');
      isCamOn = false; camBtn.classList.remove('on'); camBtn.classList.add('off');
      await rebuildAllConnections();
      toast('دوربین خاموش شد');
    }
  });

  shareBtn.addEventListener('click', async () => {
    if (!canUseShare()) return;
    if (!isSharing) {
      try {
        screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        const screenTrack = screenStream.getVideoTracks()[0];
        const v = document.createElement('video');
        v.autoplay = true; v.playsInline = true; v.muted = true; v.srcObject = screenStream;
        v.style.width = '100%'; v.style.height = '100%'; v.style.objectFit = 'contain';
        videoArea.innerHTML = ''; videoArea.appendChild(v);
        if (localStream && isCamOn) localStream.getVideoTracks().forEach(t => t.stop());
        if (localStream) localStream.addTrack(screenTrack);
        else localStream = new MediaStream([screenTrack]);
        isSharing = true; shareBtn.classList.add('on');
        screenTrack.addEventListener('ended', stopSharing);
        peerConnections.forEach(pc => {
          const vSender = pc.getSenders().find(s => s.track && s.track.kind === 'video');
          if (vSender) vSender.replaceTrack(screenTrack).catch(() => {});
          else pc.addTrack(screenTrack, screenStream);
        });
        toast('اشتراک صفحه شروع شد');
      } catch (err) { toast('اشتراک صفحه ممکن نشد: ' + err.message, true); }
    } else stopSharing();
  });

  async function stopSharing() {
    if (screenStream) {
      screenStream.getTracks().forEach(t => t.stop());
      if (localStream) localStream.getVideoTracks().forEach(t => t.stop());
      screenStream = null;
      if (isCamOn) {
        try {
          const cs = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
          const ct = cs.getVideoTracks()[0];
          if (localStream) localStream.addTrack(ct); else localStream = cs;
          peerConnections.forEach(pc => {
            const vSender = pc.getSenders().find(s => s.track && s.track.kind === 'video');
            if (vSender) vSender.replaceTrack(ct).catch(() => {});
          });
        } catch(e) {}
      } else {
        peerConnections.forEach(pc => {
          const vSender = pc.getSenders().find(s => s.track && s.track.kind === 'video');
          if (vSender) vSender.replaceTrack(null).catch(() => {});
        });
      }
    }
    isSharing = false; shareBtn.classList.remove('on');
    resetVideoArea();
    toast('اشتراک صفحه متوقف شد');
  }

  function resetVideoArea() {
    videoArea.innerHTML = `
      <div class="video-placeholder">
        <div class="icon-wrap"><svg viewBox="0 0 24 24"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg></div>
        <h3>به کلاس مجازی خوش آمدید</h3><p>در انتظار شروع جلسه توسط معلم...</p>
      </div>
      <div class="video-self" id="selfVideo">دوربین شما خاموش است</div>`;
  }

  handBtn.addEventListener('click', () => {
    isHandUp = !isHandUp; handBtn.classList.toggle('on', isHandUp);
    socket.emit('hand', { handRaised: isHandUp });
    toast(isHandUp ? 'دست شما بلند شد' : 'دست شما پایین آمد');
  });
  socket.on('lower-all-hands', () => { isHandUp = false; handBtn.classList.remove('on'); toast('همهٔ دست‌ها پایین آورده شد.'); });

  function renderSystemMessage(t) {
    const el = document.createElement('div'); el.className = 'chat-system'; el.textContent = '— ' + t + ' —';
    chatMessages.appendChild(el); chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  function addChatMessage(s, t, mine, isPrivate) {
    const el = document.createElement('div'); el.className = 'chat-msg' + (mine ? ' mine' : '') + (isPrivate ? ' private' : '');
    el.innerHTML = `<div class="sender">${escapeHtml(s)}</div><div class="bubble">${escapeHtml(t)}</div>`;
    chatMessages.appendChild(el); chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  function sendChat() {
    const t = chatInput.value.trim(); if (!t) return;
    if (privateChatMode && privateChatTarget) {
      socket.emit('private-chat', { to: privateChatTarget, text: t, fromName: currentUser.name });
    } else {
      socket.emit('chat', { name: currentUser.name, text: t });
    }
    chatInput.value = '';
  }
  chatSendBtn.addEventListener('click', sendChat);
  chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendChat(); });
  socket.on('chat', (d) => addChatMessage(d.name, d.text, currentUser && d.name === currentUser.name));

  sideTabUsers.addEventListener('click', () => { sideTabUsers.classList.add('active'); sideTabChat.classList.remove('active'); panelUsers.classList.remove('hidden'); panelChat.classList.add('hidden'); });
  sideTabChat.addEventListener('click', () => { sideTabChat.classList.add('active'); sideTabUsers.classList.remove('active'); panelChat.classList.remove('hidden'); panelUsers.classList.add('hidden'); chatInput.focus(); });

  function renderParticipants() {
    const sorted = [...participants].sort((a, b) => { if (a.handRaised && !b.handRaised) return -1; if (!a.handRaised && b.handRaised) return 1; return 0; });
    panelUsers.innerHTML = '';
    if (!sorted.length) { panelUsers.innerHTML = '<div style="text-align:center;color:rgba(180,255,200,0.3);font-size:12px;padding:20px;">هنوز کسی وارد نشده است</div>'; return; }
    sorted.forEach(p => {
      const el = document.createElement('div');
      el.className = 'participant' + (p.handRaised ? ' hand-raised' : '');
      const av = document.createElement('div'); av.className = 'avatar' + (p.role === 'teacher' ? ' teacher' : ''); av.textContent = p.name.charAt(0);
      const info = document.createElement('div'); info.className = 'info';
      const pn = document.createElement('div'); pn.className = 'pname'; pn.textContent = p.name + (currentUser && p.name === currentUser.name ? ' (شما)' : '');
      const pr = document.createElement('div'); pr.className = 'prole';
      pr.innerHTML = (p.role === 'teacher' ? 'معلم' : 'دانش‌آموز') + (p.handRaised ? ' <span class="hand-tag">• دست بلند</span>' : '') + (p.access && (p.access.full || p.access.limited || p.access.single) ? ` <span class="access-badge ${accessClass(p.access)}">${accessLabel(p.access)}</span>` : '');
      info.appendChild(pn); info.appendChild(pr);
      el.appendChild(av); el.appendChild(info);
      el.addEventListener('contextmenu', (ev) => { ev.preventDefault(); if (!canKickOrGrant()) return; if (p.name === currentUser.name) return; if (p.role === 'teacher') return; openAccessMenu(ev.clientX, ev.clientY, p); });
      panelUsers.appendChild(el);
    });
  }

  let ctxTarget = null;
  function openAccessMenu(x, y, target) {
    ctxTarget = target;
    contextMenu.innerHTML = `
      <div class="ctx-header">${escapeHtml(target.name)}</div>
      <button class="ctx-item" data-action="full"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>دسترسی کامل</button>
      <button class="ctx-item" data-action="limited"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>دسترسی محدود</button>
      <div class="ctx-sep"></div>
      <button class="ctx-item" data-action="mic"><svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5-3c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>فقط میکروفن</button>
      <button class="ctx-item" data-action="cam"><svg viewBox="0 0 24 24"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>فقط دوربین</button>
      <button class="ctx-item" data-action="share"><svg viewBox="0 0 24 24"><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/></svg>فقط اشتراک صفحه</button>
      <div class="ctx-sep"></div>
      <button class="ctx-item danger" data-action="revoke"><svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>لغو دسترسی</button>
      <button class="ctx-item danger" data-action="kick"><svg viewBox="0 0 24 24"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.59L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>بیرون انداختن از کلاس</button>`;
    contextMenu.style.left = x + 'px'; contextMenu.style.top = y + 'px'; contextMenu.classList.add('show');
    const r = contextMenu.getBoundingClientRect();
    if (r.right > window.innerWidth) contextMenu.style.left = (window.innerWidth - r.width - 8) + 'px';
    if (r.bottom > window.innerHeight) contextMenu.style.top = (window.innerHeight - r.height - 8) + 'px';
  }
  function hideContextMenu() { contextMenu.classList.remove('show'); ctxTarget = null; }
  document.addEventListener('click', (e) => { if (!contextMenu.contains(e.target)) hideContextMenu(); if (!appMenu.contains(e.target) && !appMenuBtn.contains(e.target)) appMenu.classList.remove('show'); });
  contextMenu.addEventListener('click', (e) => {
    const btn = e.target.closest('.ctx-item'); if (!btn || !ctxTarget) return;
    const action = btn.dataset.action;
    if (action === 'kick') socket.emit('kick', { targetName: ctxTarget.name });
    else if (action === 'full') socket.emit('grant-access', { targetId: ctxTarget.id, type: 'full' });
    else if (action === 'limited') socket.emit('grant-access', { targetId: ctxTarget.id, type: 'limited' });
    else if (action === 'mic' || action === 'cam' || action === 'share') socket.emit('grant-access', { targetId: ctxTarget.id, type: 'single', single: action });
    else if (action === 'revoke') socket.emit('grant-access', { targetId: ctxTarget.id, type: 'revoke' });
    hideContextMenu();
  });
  socket.on('kicked', (d) => { if (currentUser && currentUser.name === d.name) { toast('شما از کلاس بیرون انداخته شدید!', true); setTimeout(leaveClass, 1500); } });

  appMenuBtn.addEventListener('click', (e) => { e.stopPropagation(); appMenu.classList.toggle('show'); });
  document.getElementById('menuUserInfo').addEventListener('click', () => { appMenu.classList.remove('show'); openModal('اطلاعات کاربری', `<div class="modal-row"><span class="label">نام</span><span class="value">${escapeHtml(currentUser.name)}</span></div><div class="modal-row"><span class="label">نقش</span><span class="value">${isTeacher() ? 'معلم' : 'دانش‌آموز'}</span></div><div class="modal-row"><span class="label">دسترسی</span><span class="value">${isTeacher() ? 'کامل' : accessLabel(myAccess) || 'ندارد'}</span></div>`); });
  document.getElementById('menuConnection').addEventListener('click', () => { appMenu.classList.remove('show'); openModal('کیفیت اتصال', `<div class="modal-row"><span class="label">وضعیت</span><span class="value" style="color:var(--green);">متصل</span></div><div class="modal-row"><span class="label">شناسه</span><span class="value">${socket.id || '-'}</span></div>`); });
  document.getElementById('menuLowerHands').addEventListener('click', () => { appMenu.classList.remove('show'); socket.emit('lower-all-hands'); });
  document.getElementById('menuLeave').addEventListener('click', leaveClass);

  socket.on('keep-alive', () => {});
  setInterval(() => { if (socket.connected) socket.emit('ping', {}); }, 20000);

  function leaveClass() {
    peerConnections.forEach(pc => { try { pc.close(); } catch(e) {} }); peerConnections.clear();
    remoteAudioElements.forEach(a => { a.srcObject = null; a.remove(); }); remoteAudioElements.clear();
    if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; }
    if (screenStream) { screenStream.getTracks().forEach(t => t.stop()); screenStream = null; }
    if (isPresentingFile) { socket.emit('file-share-stop'); isPresentingFile = false; }
    classScreen.classList.add('hidden'); loginScreen.classList.remove('hidden');
    usernameInput.value = ''; passwordInput.value = ''; studentNameInput.value = '';
    clearMessage(); switchMode('user');
    isMicOn = isCamOn = isHandUp = isSharing = false;
    myAccess = { full: false, limited: false, single: null };
    attendanceActive = false; attendanceList_data = [];
    attendanceBox.classList.remove('show');
    micBtn.classList.add('off'); micBtn.classList.remove('on');
    camBtn.classList.add('off'); camBtn.classList.remove('on');
    handBtn.classList.remove('on'); shareBtn.classList.remove('on');
    selfVideo.innerHTML = 'دوربین شما خاموش است'; selfVideo.classList.remove('active');
    studentsBar.classList.remove('active'); studentsBar.innerHTML = '';
    resetVideoArea(); chatMessages.innerHTML = '';
    currentUser = null; participants = []; joined = false;
    privateChatMode = false; privateChatTarget = null;
    privateChatToggle.classList.remove('active');
    pdfDoc = null; file_name = '';
    hideContextMenu(); closeModal();
    contentArea.classList.remove('active'); videoArea.style.display = 'flex';
    socket.disconnect(); socket.connect();
    toast('از کلاس خارج شدید.', true);
  }
  leaveBtn.addEventListener('click', leaveClass);
  ctrlLeaveBtn.addEventListener('click', leaveClass);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (attendanceBox.classList.contains('show')) { attendanceBox.classList.remove('show'); return; }
      if (modalOverlay.classList.contains('show')) { closeModal(); return; }
      if (appMenu.classList.contains('show')) { appMenu.classList.remove('show'); return; }
      if (contextMenu.classList.contains('show')) { hideContextMenu(); return; }
      if (!classScreen.classList.contains('hidden')) leaveClass();
    }
  });
})();
</script>
</body>
</html>
