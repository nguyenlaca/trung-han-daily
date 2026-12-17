/*
 * Trung Hàn Daily – Đăng nhập Google & đồng bộ tiến độ giữa các máy (Firebase).
 * Chỉ chạy khi js/firebase-config.js có cấu hình. Không có cấu hình thì web vẫn chạy như cũ,
 * tiến độ chỉ lưu trên trình duyệt.
 *
 * Dự án Firebase riêng của Trung Hàn Daily. Tiến độ mỗi tài khoản nằm ở:
 *   trungHanDaily/{uid} = { json: "<tiến độ dạng JSON>", updatedAt, email }
 * (dự phòng: users/{uid}/apps/trungHanDaily nếu Rules chỉ mở nhánh users/{uid}/…)
 * → không bao giờ đụng vào tiến độ tiếng Anh ở users/{uid}.
 */
const App = window.TrungHanApp;
const cfg = window.FIREBASE_CONFIG;
const $ = s => document.querySelector(s);

const box = $('#syncBox'), badge = $('#syncBadge');
const statusEl = $('#syncStatus'), loginBtn = $('#syncLogin'), logoutBtn = $('#syncLogout'), nowBtn = $('#syncNow');
const PATHS = [uid => ['trungHanDaily', uid], uid => ['users', uid, 'apps', 'trungHanDaily']];
const PKEY = 'trungHanDaily.syncPath';

if (App && cfg && cfg.apiKey && cfg.projectId && box) start();

async function start() {
  box.hidden = false; badge.hidden = false;
  setStatus('idle', 'Đang kết nối…');
  let fb;
  try {
    fb = await import('./vendor/firebase.js?v=1');
  } catch (e) {
    setStatus('error', 'Không tải được phần đồng bộ. Kiểm tra mạng rồi tải lại trang.');
    return;
  }
  const app = fb.initializeApp(cfg);
  const auth = fb.getAuth(app);
  const db = fb.getFirestore(app);
  const provider = new fb.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try { await fb.setPersistence(auth, fb.browserLocalPersistence); } catch (e) { /* dùng mặc định */ }

  let user = null, timer = null, busy = false, again = false;
  let pathIdx = +(localStorage.getItem(PKEY) || 0) || 0;
  const ref = () => fb.doc(db, ...PATHS[pathIdx](user.uid));
  // so sánh bỏ qua mốc giờ lưu và ngôn ngữ đang chọn (mỗi máy tự chọn tiếng Trung/Hàn)
  const strip = st => { const c = Object.assign({}, st); delete c.updatedAt; delete c.lang; c.settings = Object.assign({}, c.settings); delete c.settings.voice; return JSON.stringify(c); };
  const denied = e => /permission-denied/.test((e && e.code) || '');

  // Đọc bản trên máy chủ; Rules chặn chỗ này thì thử chỗ dự phòng
  async function readRemote() {
    for (let tries = 0; tries < PATHS.length; tries++) {
      try {
        const snap = await fb.getDoc(ref());
        localStorage.setItem(PKEY, String(pathIdx));
        if (!snap.exists()) return null;
        try { return JSON.parse(snap.data().json); } catch (e) { return null; }
      } catch (e) {
        if (!denied(e)) throw e;
        pathIdx = (pathIdx + 1) % PATHS.length;
        if (tries === PATHS.length - 1) throw e;
      }
    }
    return null;
  }

  // Đọc tiến độ trên máy chủ → gộp với máy này → ghi lại nếu có khác biệt
  async function sync() {
    if (!user) return;
    if (busy) { again = true; return; }
    busy = true; clearTimeout(timer); timer = null;
    setStatus('busy', 'Đang đồng bộ…');
    try {
      const remote = await readRemote();
      const local = App.getState();
      const merged = App.merge(local, remote);
      if (strip(merged) !== strip(local)) App.replaceState(merged);
      if (!remote || strip(merged) !== strip(remote)) {
        await fb.setDoc(ref(), { json: JSON.stringify(App.getState()), updatedAt: Date.now(), email: user.email || '' });
      }
      const t = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      setStatus('ok', `Đã đồng bộ lúc ${t}`);
    } catch (e) {
      const code = (e && e.code) || '';
      if (/permission-denied/.test(code)) {
        setStatus('error', 'Máy chủ chưa cho phép lưu dữ liệu Trung Hàn Daily. Cần thêm một đoạn vào Rules của Firestore (xem hướng dẫn bên dưới).');
        $('#syncRules').hidden = false;
      } else if (/unavailable|network/.test(code) || !navigator.onLine) setStatus('error', 'Chưa có mạng – sẽ đồng bộ lại khi có mạng.');
      else setStatus('error', 'Đồng bộ lỗi: ' + (code || e.message || e));
    } finally {
      busy = false;
      if (again) { again = false; schedule(1500); }
    }
  }
  function schedule(ms = 4000) {
    if (!user) return;
    clearTimeout(timer);
    timer = setTimeout(sync, ms);
    if (!busy) setStatus('pending', 'Có thay đổi mới, sắp đồng bộ…');
  }

  App.onSave(() => schedule());
  document.addEventListener('visibilitychange', () => {
    if (!user) return;
    if (document.visibilityState === 'hidden') { if (timer) sync(); } // rời trang: gửi ngay phần vừa học
    else sync(); // quay lại trang: lấy tiến độ mới nhất từ máy khác
  });
  window.addEventListener('online', () => user && sync());

  onAuth(null);
  fb.getRedirectResult(auth).catch(e => showLoginError(e));
  fb.onAuthStateChanged(auth, u => {
    const first = u && !user;
    user = u; onAuth(u); App.authChanged && App.authChanged(!!u);
    if (u) sync().then(() => { if (first && sessionStorage.getItem('thdJustLogin')) { sessionStorage.removeItem('thdJustLogin'); App.toast('☁️ Đã đăng nhập – tiến độ sẽ tự đồng bộ giữa các máy', 2800); } });
  });

  loginBtn.onclick = async () => {
    sessionStorage.setItem('thdJustLogin', '1');
    try { await fb.signInWithPopup(auth, provider); }
    catch (e) {
      const code = (e && e.code) || '';
      if (/popup-blocked|operation-not-supported/.test(code)) {
        try { await fb.signInWithRedirect(auth, provider); } catch (e2) { showLoginError(e2); }
      } else showLoginError(e);
    }
  };
  logoutBtn.onclick = async () => {
    if (!confirm('Đăng xuất? Tiến độ vẫn được giữ trên máy này và trên tài khoản.')) return;
    if (timer) await sync();
    await fb.signOut(auth);
    App.toast('👋 Đã đăng xuất');
  };
  nowBtn.onclick = () => sync();
  badge.onclick = () => App.openSettings();

  window.TrungHanSync = { signedIn: () => !!user, sync };

  function onAuth(u) {
    $('#syncUser').innerHTML = u
      ? `Đang đăng nhập: <b>${esc(u.displayName || u.email || 'tài khoản Google')}</b>${u.email && u.displayName ? ` <span class="muted">(${esc(u.email)})</span>` : ''}`
      : 'Đăng nhập bằng Google để học trên máy tính và điện thoại mà tiến độ luôn khớp nhau.';
    loginBtn.hidden = !!u; logoutBtn.hidden = !u; nowBtn.hidden = !u;
    badge.textContent = u ? '☁️' : '👤';
    if (!u) setStatus('off', 'Chưa đăng nhập – tiến độ chỉ lưu trên máy này.');
  }
  function showLoginError(e) {
    sessionStorage.removeItem('thdJustLogin');
    const code = (e && e.code) || '';
    if (!code || /popup-closed-by-user|cancelled-popup-request/.test(code)) return;
    if (/unauthorized-domain/.test(code)) alert('❌ Tên miền web chưa được cho phép đăng nhập.\nVào Firebase → Authentication → Settings → Authorized domains và thêm: ' + location.hostname);
    else if (/operation-not-allowed|configuration-not-found/.test(code)) alert('❌ Chưa bật đăng nhập Google.\nVào Firebase → Authentication → Sign-in method → bật Google.');
    else alert('❌ Đăng nhập không thành công: ' + code);
  }
}

function setStatus(kind, text) {
  if (statusEl) statusEl.textContent = text;
  if (badge) {
    badge.dataset.state = kind;
    badge.title = 'Tài khoản & đồng bộ: ' + text;
  }
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
