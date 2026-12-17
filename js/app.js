/* Trung Hàn Daily – học tiếng Trung & tiếng Hàn từ con số 0. Chạy thẳng trên GitHub Pages, không cần cài đặt. */
(function () {
  'use strict';

  const LANGS = window.LANGS || {};
  const CODES = ['zh', 'ko'].filter(c => LANGS[c]);
  const SKILLS = [
    { id: 'vocab', icon: '📚', name: 'Từ vựng', short: 'Từ' },
    { id: 'listen', icon: '🎧', name: 'Nghe', short: 'Nghe' },
    { id: 'speak', icon: '🗣️', name: 'Nói', short: 'Nói' },
    { id: 'read', icon: '📖', name: 'Đọc', short: 'Đọc' },
    { id: 'write', icon: '✍️', name: 'Viết', short: 'Viết' }
  ];

  // ---------------- Helpers ----------------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const app = $('#app');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const uniq = a => [...new Set(a)];

  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const sim = (a, b) => { const L = Math.max(a.length, b.length); return L ? 1 - lev(a, b) / L : 1; };

  // Bỏ dấu câu & khoảng trắng (dùng cho chữ Hán / Hangul)
  const PUNCT = /[\s.,!?;:'"“”‘’()\[\]{}…·、，。！？；：（）《》「」~\-–—/]/g;
  const clean = s => String(s).toLowerCase().replace(PUNCT, '');
  // Bỏ dấu thanh pinyin / phiên âm: nǐ hǎo -> nihao
  const plain = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'u').replace(/v/g, 'u').toLowerCase().replace(/[^a-z]/g, '');
  const hasNative = s => /[㐀-鿿가-힯ᄀ-ᇿ㄰-㆏]/.test(s);

  // Đổi số (0–99 999) sang chữ Hán, ví dụ 1010 → 一千零一十, 25000 → 二万五千
  function numZh(n) {
    const d = '零一二三四五六七八九';
    const sub = r => r >= 10 && r < 20 ? '一' + numZh(r) : numZh(r); // trong số lớn: 一十, không phải 十
    if (n < 10) return d[n];
    if (n < 20) return '十' + (n % 10 ? d[n % 10] : '');
    if (n < 100) return d[Math.floor(n / 10)] + '十' + (n % 10 ? d[n % 10] : '');
    if (n < 1000) { const r = n % 100; return d[Math.floor(n / 100)] + '百' + (r ? (r < 10 ? '零' : '') + sub(r) : ''); }
    if (n < 10000) { const r = n % 1000; return d[Math.floor(n / 1000)] + '千' + (r ? (r < 100 ? '零' : '') + sub(r) : ''); }
    if (n < 100000) { const r = n % 10000; return numZh(Math.floor(n / 10000)) + '万' + (r ? (r < 1000 ? '零' : '') + sub(r) : ''); }
    return String(n);
  }
  // Giá tiền tiếng Trung: 2 块 = 两块, 200 = 两百…
  const priceZh = n => (n === 2 ? '两' : numZh(n).replace(/^二(?=[百千万])/, '两')) + '块';
  const PY_NUM = { 零: 'líng', 一: 'yī', 二: 'èr', 两: 'liǎng', 三: 'sān', 四: 'sì', 五: 'wǔ', 六: 'liù', 七: 'qī', 八: 'bā', 九: 'jiǔ', 十: 'shí', 百: 'bǎi', 千: 'qiān', 万: 'wàn', 幺: 'yāo' };
  const PY_UNIT = { 块: 'kuài', 点: 'diǎn', 分: 'fēn', 半: 'bàn', 月: 'yuè', 号: 'hào' };
  const pyNum = s => [...s].map(c => PY_UNIT[c] ? ` ${PY_UNIT[c]} ` : PY_NUM[c] || c).join('').replace(/\s+/g, ' ').trim();
  // Số Hán-Hàn (일, 이, 삼…): 10 = 십, 100 = 백, 15 000 = 만 오천
  function numKo(n) {
    const d = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
    if (n === 0) return d[0];
    if (n >= 10000) { const w = Math.floor(n / 10000), r = n % 10000; return (w === 1 ? '' : numKo(w)) + '만' + (r ? ' ' + numKo(r) : ''); }
    return [[1000, '천'], [100, '백'], [10, '십'], [1, '']].map(([u, nm]) => {
      const k = Math.floor(n / u) % 10;
      return !k ? '' : (k === 1 && nm ? '' : d[k]) + nm;
    }).join('');
  }
  // Số thuần Hàn (하나, 둘…) 1–99 – dùng đếm đồ vật, tuổi, giờ
  const KO_TENS = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
  const KO_ONES = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
  const nativeKo = n => KO_TENS[Math.floor(n / 10)] + KO_ONES[n % 10];
  const RO_KO = { 영: 'yeong', 일: 'il', 이: 'i', 삼: 'sam', 사: 'sa', 오: 'o', 육: 'yuk', 칠: 'chil', 팔: 'pal', 구: 'gu', 십: 'sip', 백: 'baek', 천: 'cheon', 만: 'man', 원: 'won', 공: 'gong', 시: 'si', 분: 'bun', 반: 'ban', 월: 'wol', 유: 'yu', 한: 'han', 두: 'du', 세: 'se', 네: 'ne',
    하: 'ha', 나: 'na', 둘: 'dul', 셋: 'set', 넷: 'net', 다: 'da', 섯: 'seot', 여: 'yeo', 곱: 'gop', 덟: 'deol', 아: 'a', 홉: 'hop', 열: 'yeol', 스: 'seu', 물: 'mul', 서: 'seo', 른: 'reun', 마: 'ma', 흔: 'heun', 쉰: 'swin', 예: 'ye', 순: 'sun' };
  const KO_HOUR = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두'];
  const monthKo = m => m === 6 ? '유월' : m === 10 ? '시월' : numKo(m) + '월';
  const roKo = s => s.split(' ').map(w => [...w].map(c => RO_KO[c] || c).join('-')).join(' ');

  // ---------------- Lưu tiến độ ----------------
  const KEY = 'trungHanDaily.v1';
  const fresh = () => ({ xp: 0, streak: 0, lastStudy: null, today: { date: null, xp: 0 }, goal: 50, lang: 'zh', topics: {}, known: {}, half: {}, basics: {}, srs: {}, days: {}, badges: {}, exams: {}, bestStreak: 0, settings: { rate: 0.85, voice: {}, phon: true, theme: 'auto' } });
  function normalizeState(d) {
    const out = Object.assign(fresh(), d || {});
    out.settings = Object.assign(fresh().settings, (d && d.settings) || {});
    out.settings.voice = Object.assign({}, out.settings.voice);
    out.today = Object.assign({ date: null, xp: 0 }, out.today || {});
    ['topics', 'known', 'half', 'basics', 'srs', 'days', 'badges', 'exams'].forEach(k => { if (!out[k] || typeof out[k] !== 'object') out[k] = {}; });
    if (!LANGS[out.lang]) out.lang = CODES[0];
    if (out.today.date && out.today.xp && !out.days[out.today.date]) out.days[out.today.date] = out.today.xp; // dữ liệu cũ
    out.bestStreak = Math.max(out.bestStreak || 0, out.streak || 0);
    return out;
  }
  let S = (() => { try { return normalizeState(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return fresh(); } })();
  const saveHooks = []; // phần đồng bộ (js/sync.js) đăng ký vào đây để biết khi tiến độ thay đổi
  let quietSave = false;
  const save = () => {
    S.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
    if (!quietSave) saveHooks.forEach(f => { try { f(); } catch (e) { /* ignore */ } });
  };

  let L = LANGS[S.lang] || LANGS[CODES[0]]; // ngôn ngữ đang học
  const tkey = id => L.id + ':' + id;
  const wkey = w => L.id + ':' + w.w;
  const tp = id => (S.topics[tkey(id)] = S.topics[tkey(id)] || {});
  const bp = () => (S.basics[L.id] = S.basics[L.id] || {});
  const disp = s => L.id === 'zh' ? String(s).replace(/ /g, '') : String(s); // chữ Hán: bỏ dấu cách tách từ
  const isKnown = w => !!S.known[wkey(w)];
  const isHalf = w => !!S.half[wkey(w)];
  const byId = () => Object.fromEntries(L.topics.map(t => [t.id, t]));

  function todayXP() { return S.today.date === ymd(new Date()) ? S.today.xp : 0; }
  function shownStreak() {
    const y = new Date(); y.setDate(y.getDate() - 1);
    return (S.lastStudy === ymd(new Date()) || S.lastStudy === ymd(y)) ? S.streak : 0;
  }
  function addXP(n, msg) {
    const t = ymd(new Date());
    if (S.today.date !== t) S.today = { date: t, xp: 0 };
    const before = S.today.xp;
    if (S.lastStudy !== t) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      S.streak = S.lastStudy === ymd(y) ? S.streak + 1 : 1;
      S.lastStudy = t;
    }
    S.xp += n; S.today.xp += n; S.days[t] = S.today.xp;
    S.bestStreak = Math.max(S.bestStreak || 0, S.streak);
    const ks = Object.keys(S.days); if (ks.length > 400) ks.sort().slice(0, ks.length - 400).forEach(k => delete S.days[k]);
    save(); updateHeader(); checkBadges(); checkQuests();
    if (before < S.goal && S.today.xp >= S.goal) toast('🎯 Hoàn thành mục tiêu hôm nay! Giỏi lắm!', 3000);
    else toast(msg ? `${msg} +${n} XP` : `+${n} XP`);
  }
  const skillDone = (id, sk) => !!(S.topics[tkey(id)] && S.topics[tkey(id)][sk + 'Done']);
  const topicPct = id => SKILLS.filter(s => skillDone(id, s.id)).length / SKILLS.length;
  function markDone(t, sk) {
    const p = tp(t.id);
    if (!p[sk + 'Done']) { p[sk + 'Done'] = true; daily().skills++; save(); addXP(20, '✅ Hoàn thành kỹ năng!'); refreshTabs(t); }
  }

  function updateHeader() {
    $('#streak').textContent = shownStreak();
    $('#xp').textContent = S.xp;
    const lb = $('#langBtn'); if (lb) { lb.innerHTML = `${L.flag}<span class="caret">▾</span>`; lb.title = 'Đang học ' + L.name + ' – bấm để đổi'; }
    document.body.dataset.lang = L.id;
    const pb = $('#pbBtn'); if (pb) pb.href = href('phrasebook');
  }
  let toastTimer;
  function toast(msg, ms = 1600) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), ms);
  }

  // ---------------- Âm thanh: đọc (TTS) & nhận giọng nói ----------------
  const hasTTS = 'speechSynthesis' in window;
  let allVoices = [];
  function loadVoices() { if (hasTTS) allVoices = speechSynthesis.getVoices(); }
  // Chrome (nhất là trên Mac) nạp danh sách giọng chậm. Nếu đọc khi danh sách còn trống,
  // Chrome dùng giọng mặc định của máy (tiếng Việt) → bỏ qua chữ Hàn/Trung, chỉ đọc "chấm than".
  // Vì vậy luôn chờ có giọng (tối đa 2 giây) rồi mới đọc.
  let voicesWaited = false; // máy không có giọng nào: chỉ chờ một lần
  function voicesReady() {
    if (!hasTTS) return Promise.resolve();
    if (!allVoices.length) loadVoices();
    if (allVoices.length || voicesWaited) return Promise.resolve();
    return new Promise(res => {
      const t0 = Date.now();
      const tick = () => { loadVoices(); if (allVoices.length || Date.now() - t0 > 2000) { voicesWaited = true; res(); } else setTimeout(tick, 100); };
      tick();
    });
  }
  if (hasTTS) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); fillVoices(); }; }
  const voicesFor = code => allVoices.filter(v => new RegExp('^' + code + '([-_]|$)', 'i').test(v.lang));
  function pickVoice(code) {
    const vs = voicesFor(code), want = (S.settings.voice || {})[code];
    if (code === 'zh') {
      return vs.find(v => v.voiceURI === want) ||
        vs.find(v => /zh[-_]CN/i.test(v.lang) && /Google|Natural|Xiaoxiao|Tingting|Yunxi/i.test(v.name)) ||
        vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => !/HK|yue/i.test(v.lang)) || vs[0];
    }
    return vs.find(v => v.voiceURI === want) || vs.find(v => /Google|Natural|SunHi|Yuna/i.test(v.name)) || vs[0];
  }
  let warnedVoice = {};
  function speak(text, opts = {}) {
    const code = opts.lang || L.id;
    const lang = LANGS[code];
    return new Promise(resolve => {
      if (!hasTTS) { toast('Trình duyệt không hỗ trợ đọc. Hãy dùng Chrome hoặc Edge.'); return resolve(); }
      if (!opts.keep) speechSynthesis.cancel();
      voicesReady().then(() => {
      const u = new SpeechSynthesisUtterance(disp(text));
      const v = pickVoice(code);
      if (v) u.voice = v;
      else if (allVoices.length && !warnedVoice[code]) { warnedVoice[code] = 1; toast(`⚠️ Máy chưa có giọng đọc ${lang.name}. Xem hướng dẫn ở ⚙️ Cài đặt.`, 3500); }
      u.lang = v ? v.lang : lang.tts;
      u.rate = opts.slow ? 0.55 : (S.settings.rate || 0.85);
      if (opts.pitch) u.pitch = opts.pitch;
      let done = false; const fin = () => { if (!done) { done = true; resolve(); } };
      u.onend = fin; u.onerror = fin;
      setTimeout(fin, 2500 + text.length * 380 / u.rate);
      setTimeout(() => speechSynthesis.speak(u), opts.keep ? 0 : 60);
      });
    });
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let currentRec = null;
  function recognize() {
    return new Promise((resolve, reject) => {
      if (hasTTS) speechSynthesis.cancel();
      const r = new SR(); currentRec = r;
      r.lang = L.tts; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
      let got = false;
      r.onresult = e => { got = true; resolve(Array.from(e.results[0]).map(a => a.transcript)); };
      r.onerror = e => reject(e.error || 'error');
      r.onend = () => { currentRec = null; if (!got) reject('no-speech'); };
      try { r.start(); } catch (e) { reject('busy'); }
    });
  }
  const recErr = e => ({
    'not-allowed': '🎙️ Bạn chưa cho phép dùng micro. Hãy bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép.',
    'service-not-allowed': '🎙️ Trình duyệt chặn nhận giọng nói. Hãy thử Chrome và mở trang bằng https.',
    'no-speech': '🤔 Không nghe thấy gì. Bấm mic và nói to, rõ hơn nhé.',
    'audio-capture': '🎙️ Không tìm thấy micro.',
    'network': '📶 Lỗi mạng – nhận giọng nói cần có internet.',
    'language-not-supported': '⚠️ Trình duyệt chưa nhận giọng nói ngôn ngữ này. Hãy dùng Chrome.'
  }[e] || '⚠️ Có lỗi, hãy thử lại.');

  // Chấm điểm phát âm: so khớp từng chữ (LCS) giữa câu máy nghe được và câu mẫu
  function normSaid(s) {
    s = String(s);
    if (L.id === 'zh') s = s.replace(/\d+/g, m => numZh(+m));
    return clean(s);
  }
  function lcsHits(a, b) { // trả về tập vị trí của b khớp với a
    const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const hit = new Set(); let i = 0, j = 0;
    while (i < m && j < n) { if (a[i] === b[j]) { hit.add(j); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    return hit;
  }
  function scoreSpeech(alts, target) {
    const tc = clean(disp(target));
    let best = { s: -1, said: alts[0] || '', hit: new Set() };
    alts.forEach(a => {
      const sc = normSaid(a), hit = lcsHits(sc, tc);
      const s = tc.length ? (hit.size / tc.length) * 0.7 + sim(sc, tc) * 0.3 : 0;
      if (s > best.s) best = { s, said: a, hit };
    });
    let k = 0;
    const marked = Array.from(disp(target)).map(ch => {
      if (clean(ch) === '') return esc(ch);
      const ok = best.hit.has(k++);
      return `<span class="wd ${ok ? 'hit' : 'miss'}">${esc(ch)}</span>`;
    }).join('');
    return { score: Math.round(Math.max(0, best.s) * 100), said: best.said, marked };
  }
  function scoreHTML(r) {
    const cls = r.score >= 80 ? 'hi' : r.score >= 60 ? 'mid' : 'lo';
    const msg = r.score >= 90 ? 'Xuất sắc! 🌟' : r.score >= 80 ? 'Rất tốt! 👏' : r.score >= 60 ? 'Khá ổn, thử lại cho chuẩn hơn nhé!' : 'Nghe mẫu lại rồi thử lần nữa 💪';
    return `<div class="score ${cls}">${r.score}%</div><div>${msg}</div>
      <p class="small muted">Máy nghe được: “${esc(r.said)}”</p><p class="cjk-mark">${r.marked}</p>
      ${r.marked.includes('miss') ? '<div class="tap-hint">Chữ màu đỏ là chỗ máy chưa nghe rõ – nghe mẫu 🐢 rồi nói lại nhé</div>' : ''}`;
  }

  let runToken = 0;
  function stopAll() {
    runToken++;
    if (hasTTS) speechSynthesis.cancel();
    if (currentRec) { try { currentRec.abort(); } catch (e) { /* ignore */ } currentRec = null; }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) { e.preventDefault(); speak(b.dataset.say, { slow: !!b.dataset.slow, lang: b.dataset.lang }); }
  });
  const sayBtns = text => `<button class="btn round big" data-say="${esc(text)}" title="Nghe">🔊</button><button class="btn round" data-say="${esc(text)}" data-slow="1" title="Nghe chậm">🐢</button>`;
  const phonHTML = (p, cls = 'phon') => `<div class="${cls}">${esc(p)}</div>`;

  // ---------------- Router ----------------
  function setLang(code) {
    if (!LANGS[code] || code === L.id) return;
    L = LANGS[code]; S.lang = code; save(); updateHeader();
  }
  function route() {
    stopAll();
    const h = location.hash.replace(/^#\/?/, '').split('/');
    if (LANGS[h[0]]) { setLang(h[0]); h.shift(); }
    const map = byId();
    if (h[0] === 'topic' && map[h[1]]) renderTopic(map[h[1]], h[2] || 'vocab');
    else if (h[0] === 'basics') (L.id === 'zh' ? renderPinyin : renderHangul)();
    else if (h[0] === 'review') renderReview();
    else if (h[0] === 'srs') renderSrs();
    else if (h[0] === 'phrasebook') renderPhrasebook();
    else if (h[0] === 'numbers') renderNumbers();
    else if (h[0] === 'grammar') renderGrammar();
    else if (h[0] === 'stats') renderStats();
    else if (h[0] === 'words') renderWords();
    else if (h[0] === 'exam') renderExam();
    else if (h[0] === 'ear') renderEar();
    else if (h[0] === 'hanviet' && window.HANVIET) renderHanviet();
    else if (h[0] === 'match') renderMatch();
    else if (h[0] === 'parts') renderParts();
    else renderHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  const href = path => `#/${L.id}/${path}`;

  // ---------------- Trang chủ ----------------
  function dailyPhrase() {
    const all = L.topics.flatMap(t => t.phrases);
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    return all[day % all.length];
  }
  function topicCard(t) {
    const pct = Math.round(topicPct(t.id) * 100);
    return `<a class="topic-card" href="${href('topic/' + t.id)}">
      <div class="ic">${t.icon}</div><div class="t">${esc(t.name)}</div><div class="s cjk">${esc(t.sub)}</div>
      <div class="dots">${SKILLS.map(s => `<span class="dot ${skillDone(t.id, s.id) ? 'on' : ''}" title="${s.name}">${s.short}</span>`).join('')}</div>
      <div class="bar thin"><i style="width:${pct}%"></i></div></a>`;
  }
  function basicsCard() {
    const b = bp();
    return `<a class="topic-card basics-card" href="${href('basics')}">
      <div class="ic">${L.basics.icon}</div><div class="t">${esc(L.basics.name)}</div><div class="s">${esc(L.basics.sub)}</div>
      <div class="dots"><span class="dot ${b.visited ? 'on' : ''}">Học</span><span class="dot ${b.quiz >= 0.7 ? 'on' : ''}">Kiểm tra${b.quiz != null ? ' ' + Math.round(b.quiz * 100) + '%' : ''}</span></div></a>`;
  }
  // Chủ đề du lịch xếp theo trình tự một chuyến đi
  const TRIP_ORDER = ['airport', 'transport', 'taxi', 'hotel', 'money', 'travel', 'trouble'];
  const tripTopics = () => L.topics.filter(t => t.group === 'trip')
    .sort((a, b) => (TRIP_ORDER.indexOf(a.id) + 1 || 99) - (TRIP_ORDER.indexOf(b.id) + 1 || 99));
  // Thứ tự hiển thị giống trang chủ: cơ bản → du lịch → cuộc sống → bạn bè
  const orderedTopics = () => L.topics.filter(t => !t.group).concat(tripTopics(), L.topics.filter(t => t.group === 'more'), L.topics.filter(t => t.group === 'social'));
  function renderHome() {
    if (srsMigrate()) save();
    const next = orderedTopics().find(t => topicPct(t.id) < 1) || L.topics[0];
    const startBasics = !bp().visited;
    const tip = dailyPhrase();
    const goalPct = Math.min(100, todayXP() / S.goal * 100);
    const learned = L.topics.flatMap(t => t.vocab).filter(isKnown).length;
    const doneTopics = L.topics.filter(t => topicPct(t.id) === 1).length;
    app.innerHTML = `

    <section class="card hero">
      <h1>${todayXP() >= S.goal ? 'Hôm nay bạn làm rất tốt! 🎉' : `Học ${esc(L.name)} chút nhé! ${L.id === 'zh' ? '你好 👋' : '안녕 👋'}`}</h1>
      <p class="muted">Đã thuộc ${learned} từ · Xong ${doneTopics}/${L.topics.length} chủ đề · Chuỗi ${shownStreak()} ngày 🔥</p>
      <div class="goal">
        <div class="goal-top"><span>Mục tiêu hôm nay</span><b>${todayXP()}/${S.goal} XP</b></div>
        <div class="bar"><i style="width:${goalPct}%"></i></div>
      </div>
      <div class="hero-actions">
        ${startBasics
          ? `<a class="btn primary" href="${href('basics')}">${L.basics.icon} Bắt đầu: ${esc(L.basics.name)}</a>`
          : `<a class="btn primary" href="${href('topic/' + next.id)}">${next.icon} Học tiếp: ${esc(next.name)}</a>`}
        ${srsDue().length ? `<a class="btn" href="${href('srs')}">🧠 Ôn ${srsDue().length} từ</a>` : `<a class="btn" href="${href('review')}">⚡ Ôn tập nhanh</a>`}
        <a class="btn" href="${href('phrasebook')}">🔎 Tra câu</a>
      </div>
    </section>

    <section class="card tip">
      <div>
        <div class="label">💬 Câu ${L.id === 'zh' ? 'tiếng Trung' : 'tiếng Hàn'} của ngày</div>
        <div class="en cjk">${esc(disp(tip.w))}</div>
        ${phonHTML(tip.p)}
        <div class="muted">${esc(tip.vi)}</div>
      </div>
      <button class="btn round" data-say="${esc(tip.w)}">🔊</button>
    </section>

    ${srsHomeCard()}

    ${questCard()}

    ${needBackup() ? `<section class="card backup-reminder">
      <div><b>💾 Đã lâu bạn chưa sao lưu tiến độ</b>
      <div class="muted small">Sao lưu để không mất dữ liệu khi đổi máy hoặc xóa lịch sử trình duyệt.</div></div>
      <div class="row" style="margin:0"><button class="btn small primary" id="bkNow">⬇️ Sao lưu ngay</button><button class="btn small" id="bkLater">Để sau</button></div>
    </section>` : ''}

    <h2 class="section-title">🌱 Bắt đầu từ con số 0</h2>
    <div class="grid">${basicsCard()}${L.topics.slice(0, 3).map(topicCard).join('')}</div>

    <h2 class="section-title">📚 Chủ đề giao tiếp <span class="pill">Sơ cấp</span></h2>
    <div class="grid">${L.topics.slice(3).filter(t => !t.group).map(topicCard).join('')}</div>

    <h2 class="section-title">✈️ Du lịch & đi lại</h2>
    <div class="grid">${tripTopics().map(topicCard).join('')}</div>

    <h2 class="section-title">🧳 Cuộc sống hằng ngày</h2>
    <div class="grid">${L.topics.filter(t => t.group === 'more').map(topicCard).join('')}</div>

    <h2 class="section-title">💞 Bạn bè & Cảm xúc <span class="pill">Mới</span></h2>
    <div class="grid">${L.topics.filter(t => t.group === 'social').map(topicCard).join('')}</div>

    <h2 class="section-title">🧰 Công cụ luyện tập</h2>
    ${toolsHTML()}

    <section class="card howto" style="margin-top:22px">
      <h3>🧭 Cách học mỗi ngày (15 phút)</h3>
      <ol>
        <li><b>${L.basics.icon} ${esc(L.basics.name)}</b> – ${L.id === 'zh'
          ? 'học cách đọc pinyin và 4 thanh điệu trước. Đây là “bảng chữ cái” của tiếng Trung.'
          : 'học 40 chữ cái Hangul và cách ghép âm. Chỉ cần 1–2 buổi là đọc được mọi chữ tiếng Hàn!'}</li>
        <li><b>📚 Từ vựng</b> – lật thẻ, nghe và đọc theo từng từ.</li>
        <li><b>🎧 Nghe</b> – nghe hội thoại, rồi làm bài nghe 8 câu.</li>
        <li><b>🗣️ Nói</b> – nói theo câu mẫu, máy sẽ chấm điểm phát âm. Thử <i>nhập vai</i> hội thoại!</li>
        <li><b>📖 Đọc</b> – đọc bài ngắn có ${L.id === 'zh' ? 'pinyin' : 'phiên âm'}, xem ghi chú ngữ pháp, trả lời câu hỏi.</li>
        <li><b>✍️ Viết</b> – sắp xếp câu, gõ câu và <b>tập viết chữ</b>${L.id === 'zh' ? ' theo đúng thứ tự nét' : ''}.</li>
      </ol>
      <p class="muted small">🧠 Mỗi từ bạn lật thẻ sẽ tự vào <b>lịch ôn ngắt quãng</b>. Thấy thẻ “Hôm nay cần ôn” thì dành 2–3 phút ôn để nhớ lâu.</p>
      <p class="muted small">💡 Mẹo: bấm 🐢 để nghe chậm. Lúc đầu cứ để hiện ${L.id === 'zh' ? 'pinyin' : 'phiên âm'}; khi đã quen thì tắt đi trong ⚙️ để luyện đọc chữ thật.</p>
      <p class="muted small">🔄 Đổi giữa tiếng Trung và tiếng Hàn bằng nút cờ ở trên cùng. Tiến độ hai thứ tiếng được lưu riêng.</p>
    </section>`;
    const bn = $('#bkNow');
    if (bn) {
      bn.onclick = () => { exportFile(); renderHome(); };
      $('#bkLater').onclick = () => { S.backupSnooze = new Date().toISOString(); save(); renderHome(); };
    }
  }
  // Đã đăng nhập Google? (nhớ cả trạng thái lần trước để trang chủ không nháy lời nhắc trong lúc đang kết nối)
  const SKEY = 'trungHanDaily.signedIn';
  const signedIn = () => window.TrungHanSync ? window.TrungHanSync.signedIn() : localStorage.getItem(SKEY) === '1';
  // Phần sao lưu: chưa đăng nhập thì mở sẵn như cũ; đã đăng nhập thì gập lại thành mục dự phòng
  function backupUI() {
    const box = $('#backupBox'); if (!box) return;
    const on = signedIn(), canSync = !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey);
    box.classList.toggle('folded', on);
    box.open = !on;
    $('#backupTitle').textContent = on ? '💾 Sao lưu thủ công (dự phòng)' : '💾 Sao lưu tiến độ học';
    $('#backupHint').hidden = on || !canSync;
    $('#codeTransfer').hidden = on;
  }
  function needBackup() {
    if (S.xp < 50) return false;
    const days = iso => iso ? (Date.now() - new Date(iso).getTime()) / 86400000 : Infinity;
    if (signedIn()) return false; // đã đăng nhập: tài khoản tự lưu, không nhắc sao lưu tay
    return days(S.lastBackup) > 7 && days(S.backupSnooze) > 3;
  }

  // ---------------- Trang chủ đề ----------------
  let curTopic = null;
  function tabsHTML(t, tab) {
    return SKILLS.map(s => `<a class="tab ${s.id === tab ? 'active' : ''}" href="${href('topic/' + t.id + '/' + s.id)}"><span>${s.icon}</span>${s.name}${skillDone(t.id, s.id) ? ' <b class="ok">✓</b>' : ''}</a>`).join('');
  }
  function refreshTabs(t) {
    const nav = $('#tabs'); if (!nav || !curTopic || curTopic.t !== t) return;
    nav.innerHTML = tabsHTML(t, curTopic.tab);
  }
  function renderTopic(t, tab) {
    if (!SKILLS.some(s => s.id === tab)) tab = 'vocab';
    curTopic = { t, tab };
    tp(t.id).visited = true; save();
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">${t.icon}</span><div><h1>${esc(t.name)}</h1><div class="muted cjk">${L.flag} ${esc(t.sub)}</div></div></div>
      <nav class="tabs" id="tabs">${tabsHTML(t, tab)}</nav>
      <div id="pane"></div>`;
    ({ vocab: paneVocab, listen: paneListen, speak: paneSpeak, read: paneRead, write: paneWrite })[tab](t, $('#pane'));
  }
  const nextSkillLink = (t, sk) => {
    const i = SKILLS.findIndex(s => s.id === sk), n = SKILLS[i + 1];
    if (n) return `<a class="btn primary" href="${href('topic/' + t.id + '/' + n.id)}">Tiếp: ${n.icon} ${n.name} →</a>`;
    const ord = orderedTopics(), nt = ord[ord.indexOf(t) + 1];
    return nt ? `<a class="btn primary" href="${href('topic/' + nt.id)}">Chủ đề tiếp: ${nt.icon} ${esc(nt.name)} →</a>` : `<a class="btn primary" href="#/${L.id}">🏠 Về trang chủ</a>`;
  };

  // ----- 📚 Từ vựng -----
  function paneVocab(t, pane) {
    let i = 0, flipped = false, words = t.vocab.slice();
    const again = new Set();
    const list = () => `<div class="card"><h3>📋 Danh sách từ</h3><table class="vlist">${t.vocab.map(w => `
      <tr><td><span class="cjk vw">${esc(w.w)}</span> ${isKnown(w) ? '<span class="known-mark" title="Đã thuộc">✓</span>' : isHalf(w) ? '<span class="half-mark" title="Nhớ mang máng">🤔</span>' : ''}<div class="ipa">${esc(w.p)}</div></td>
      <td>${esc(w.vi)}</td><td style="text-align:right"><button class="mini" data-say="${esc(w.w)}">🔊</button></td></tr>`).join('')}</table></div>`;
    function draw() {
      if (i >= words.length) {
        markDone(t, 'vocab');
        const k = t.vocab.filter(isKnown).length;
        pane.innerHTML = `<div class="card center done-card"><div class="emoji">🎉</div><h2>Bạn đã học xong ${t.vocab.length} từ!</h2>
          <p class="muted">Đã thuộc ${k}/${t.vocab.length} từ. ${k < t.vocab.length ? 'Học lại để nhớ những từ còn lại nhé.' : 'Tuyệt vời!'}</p>
          <div class="row center"><button class="btn" id="again">🔁 Học lại</button>${nextSkillLink(t, 'vocab')}</div></div>${list()}`;
        $('#again').onclick = () => { words = t.vocab.slice(); again.clear(); i = 0; flipped = false; draw(); };
        return;
      }
      const w = words[i];
      pane.innerHTML = `
        <div class="card">
          <div class="q-top"><span class="muted small">${i + 1}/${words.length}</span><div class="bar thin"><i style="width:${i / words.length * 100}%"></i></div></div>
          <p class="muted small center">👆 Chạm vào thẻ để xem nghĩa</p>
          <div class="flash ${flipped ? 'flipped' : ''}" id="card">
            <div class="face front"><div class="word cjk">${esc(w.w)}</div>${S.settings.phon ? phonHTML(w.p, 'ipa') : '<div class="ipa muted small">(lật thẻ để xem phiên âm)</div>'}</div>
            <div class="face back"><div class="word vi">${esc(w.vi)}</div><div class="ipa"><span class="cjk">${esc(w.w)}</span> · ${esc(w.p)}</div></div>
          </div>
          <div class="row center">${sayBtns(w.w)}</div>
          <div class="srs-grade vocab-grade">
            <button class="btn warn" id="no">😕 Chưa thuộc<small>học lại sau</small></button>
            <button class="btn half" id="half">🤔 Mang máng<small>xem lại cuối lượt</small></button>
            <button class="btn good" id="yes">✅ Đã thuộc<small>nhớ rồi</small></button>
          </div>
          ${kbdTip('Phím tắt: <kbd>Space</kbd> lật thẻ · <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> chấm thẻ')}
        </div>${list()}`;
      $('#card').onclick = () => { flipped = !flipped; $('#card').classList.toggle('flipped', flipped); };
      $('#no').onclick = () => { S.known[wkey(w)] = false; delete S.half[wkey(w)]; srsForgot(wkey(w)); save(); i++; flipped = false; draw(); };
      $('#half').onclick = () => {
        S.known[wkey(w)] = false; S.half[wkey(w)] = true; srsHalf(wkey(w)); save();
        if (!again.has(w.w)) { again.add(w.w); words = words.concat([w]); toast('🤔 Thẻ này sẽ hiện lại một lần cuối lượt', 1800); }
        i++; flipped = false; draw();
      };
      $('#yes').onclick = () => {
        delete S.half[wkey(w)]; srsAdd(wkey(w));
        if (!isKnown(w)) { S.known[wkey(w)] = true; daily().words++; addXP(1); } else save();
        i++; flipped = false; draw();
      };
      speak(w.w);
    }
    draw();
  }

  // ----- Bộ chạy bài tập dùng chung -----
  // build() trả về danh sách câu hỏi: {type:'mcq'|'type'|'order', prompt, audio?, text?, ...}
  function runQuiz(box, build, onDone, title) {
    let qs = build(), i = 0, score = 0, wrong = [];
    function finish() {
      const pct = score / qs.length;
      box.innerHTML = `<div class="center">
        <div class="emoji">${pct >= 0.8 ? '🏆' : pct >= 0.6 ? '👍' : '💪'}</div>
        <h3>Kết quả: ${score}/${qs.length}</h3>
        <p class="muted">${pct >= 0.8 ? 'Tuyệt vời!' : pct >= 0.6 ? 'Khá tốt! Tiếp tục nhé.' : 'Không sao, làm lại lần nữa sẽ tốt hơn!'}</p>
        <div class="row center"><button class="btn" id="qAgain">🔁 Làm lại</button><span id="qAfter"></span></div></div>`;
      $('#qAgain', box).onclick = () => { qs = build(); i = 0; score = 0; wrong = []; draw(); };
      if (onDone) onDone(pct, $('#qAfter', box), wrong);
    }
    function draw() {
      if (i >= qs.length) return finish();
      const q = qs[i];
      box.innerHTML = `
        ${title ? `<h3>${title}</h3>` : ''}
        <div class="q-top"><span class="muted small">Câu ${i + 1}/${qs.length}</span><div class="bar thin"><i style="width:${i / qs.length * 100}%"></i></div><span class="small">✅ ${score}</span></div>
        <p class="q-prompt">${q.prompt}</p>
        ${q.audio ? `<div class="row center">${sayBtns(q.audio)}</div>` : ''}
        ${q.text ? `<div class="q-text ${q.textCjk ? 'cjk big-q' : ''}">${esc(q.text)}</div>` : ''}
        ${q.sub ? `<div class="center muted">${esc(q.sub)}</div>` : ''}
        <div id="qBody"></div>
        <div id="fb" class="feedback"></div>
        <div class="row end"><button class="btn primary hidden" id="qNext">${i + 1 < qs.length ? 'Câu tiếp →' : 'Xem kết quả'}</button></div>`;
      const body = $('#qBody', box), fb = $('#fb', box), nextBtn = $('#qNext', box);
      const answered = (ok, html, cls) => {
        if (ok) { score++; addXP(2); } else wrong.push(q);
        fb.className = 'feedback ' + (cls || (ok ? 'ok' : 'bad'));
        fb.innerHTML = html;
        nextBtn.classList.remove('hidden'); nextBtn.focus();
      };
      nextBtn.onclick = () => { i++; draw(); };
      if (q.audio) speak(q.audio, { lang: q.lang });

      if (q.type === 'mcq') {
        body.innerHTML = `<div class="opts">${q.options.map((o, k) => `<button class="btn opt ${q.cjk ? 'cjk opt-cjk' : ''}" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
        $$('.opt', body).forEach(b => b.onclick = () => {
          const pick = q.options[+b.dataset.k], ok = pick === q.correct;
          $$('.opt', body).forEach(x => { x.disabled = true; if (q.options[+x.dataset.k] === q.correct) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          answered(ok, (ok ? '🎉 Chính xác!' : '❌ Chưa đúng.') + (q.reveal ? ` <span>${q.reveal}</span>` : ''));
          if (q.sayAfter) speak(q.sayAfter, { lang: q.lang });
        });
      } else if (q.type === 'type') {
        body.innerHTML = `<input class="text-in" id="tin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(q.ph || '')}">
          <div class="row"><button class="btn primary" id="chk">Kiểm tra</button><button class="btn" id="hintB">💡 Gợi ý</button><span class="hint" id="hintT"></span></div>`;
        const inp = $('#tin', body); setTimeout(() => inp.focus(), 50);
        let tries = 0, hintLv = 0;
        $('#hintB', body).onclick = () => {
          if (hintLv >= 2) return;
          hintLv++;
          // Gợi ý 1: phiên âm che bớt; gợi ý 2: hiện đủ phiên âm
          $('#hintT', body).textContent = hintLv === 1 ? q.phon.split(' ').map(w => w.replace(/(.)(.*)/, (m, a, b) => a + b.replace(/[^\s,.!?]/g, '_'))).join(' ') : q.phon;
          const hb = $('#hintB', body);
          if (hintLv === 1) hb.textContent = '💡 Gợi ý thêm'; else hb.disabled = true;
          inp.focus();
        };
        const check = () => {
          const v = inp.value.trim(); if (!v) return inp.focus();
          const native = hasNative(v);
          const a = native ? clean(v) : plain(v), b = native ? clean(disp(q.answer)) : plain(q.phon);
          const s = sim(a, b);
          const tail = `<div>Đáp án: <b class="cjk">${esc(disp(q.answer))}</b> <button class="mini" data-say="${esc(q.answer)}">🔊</button></div><div class="small">${esc(q.phon)}</div>${q.after ? `<div class="small">= ${esc(q.after)}</div>` : ''}`;
          if (s === 1) { lock(); answered(true, '🎉 Chính xác! ' + tail); speak(q.answer); }
          else if (s >= 0.85) { lock(); answered(true, '👌 Gần đúng – chú ý chính tả nhé. ' + tail, 'near'); }
          else if (tries === 0) { tries++; fb.className = 'feedback bad'; fb.innerHTML = '❌ Chưa đúng, thử lại một lần nữa (có thể bấm 💡 Gợi ý).'; inp.select(); }
          else { lock(); answered(false, '❌ Chưa đúng. ' + tail); }
        };
        const lock = () => { inp.disabled = true; $('#chk', body).disabled = true; $('#hintB', body).disabled = true; };
        $('#chk', body).onclick = check;
        inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (inp.disabled) nextBtn.click(); else check(); } };
      } else if (q.type === 'num') {
        body.innerHTML = `<input class="text-in num-in" id="tin" inputmode="${q.parts ? 'text' : 'numeric'}" autocomplete="off" placeholder="${esc(q.ph || 'Gõ số bằng chữ số, ví dụ 25')}">
          <div class="row center"><button class="btn primary" id="chk">Kiểm tra</button></div>`;
        const inp = $('#tin', body); setTimeout(() => inp.focus(), 50);
        let tries = 0;
        const check = () => {
          const v = inp.value.replace(/\D/g, ''); if (!v) return inp.focus();
          let ok = v === String(q.answer);
          if (q.parts) { // giờ "7:30" / ngày "15/3": so từng phần
            let n = (inp.value.match(/\d+/g) || []).map(Number);
            if (q.kind === 'time' && n.length === 1 && n[0] >= 100) n = [Math.floor(n[0] / 100), n[0] % 100];
            if (q.kind === 'time' && n.length === 1) n.push(0);
            ok = n.length === q.parts.length && n.every((x, k) => x === q.parts[k]);
          }
          const tail = `<div>Đáp án: <b>${q.answerShow || q.answer}</b> = <b class="cjk">${esc(q.native)}</b> <button class="mini" data-say="${esc(q.say || q.native)}">🔊</button></div><div class="small">${esc(q.phon)}</div>`;
          if (!ok && tries === 0) { tries++; fb.className = 'feedback bad'; fb.innerHTML = '❌ Chưa đúng, nghe lại và thử lần nữa nhé.'; inp.select(); if (q.audio) speak(q.audio, { slow: true }); return; }
          inp.disabled = true; $('#chk', body).disabled = true;
          answered(ok, (ok ? '🎉 Chính xác! ' : '❌ Chưa đúng. ') + tail);
          if (!q.audio) speak(q.say || q.native);
        };
        $('#chk', body).onclick = check;
        inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (inp.disabled) nextBtn.click(); else check(); } };
      } else if (q.type === 'order') {
        let pool = q.words.map((w, k) => ({ w, k })), picked = [];
        body.innerHTML = `<div class="chips answer cjk" id="ans"></div><div class="chips cjk" id="pool"></div>
          <div class="row"><button class="btn primary" id="chk">Kiểm tra</button><button class="btn" id="clr">↺ Làm lại</button></div>`;
        const ansEl = $('#ans', body), poolEl = $('#pool', body);
        const paint = () => {
          ansEl.innerHTML = picked.map((o, j) => `<button class="chip" data-j="${j}">${esc(o.w)}</button>`).join('') || '<span class="muted small">Chạm vào các từ bên dưới theo đúng thứ tự…</span>';
          poolEl.innerHTML = pool.map((o, j) => `<button class="chip" data-j="${j}">${esc(o.w)}</button>`).join('');
          $$('.chip', ansEl).forEach(c => c.onclick = () => { pool.push(picked.splice(+c.dataset.j, 1)[0]); paint(); });
          $$('.chip', poolEl).forEach(c => c.onclick = () => { const o = pool.splice(+c.dataset.j, 1)[0]; picked.push(o); speak(o.w); paint(); });
        };
        paint();
        $('#clr', body).onclick = () => { pool = pool.concat(picked); picked = []; paint(); };
        $('#chk', body).onclick = () => {
          if (pool.length) { fb.className = 'feedback near'; fb.innerHTML = 'Hãy dùng hết tất cả các từ nhé.'; return; }
          const ok = clean(picked.map(o => o.w).join('')) === clean(q.answer);
          $('#chk', body).disabled = true; $('#clr', body).disabled = true;
          $$('.chip', body).forEach(c => c.disabled = true);
          answered(ok, (ok ? '🎉 Chính xác! ' : '❌ Chưa đúng. Đáp án: ') + `<b class="cjk">${esc(disp(q.answer))}</b> <button class="mini" data-say="${esc(q.answer)}">🔊</button><div class="small">${esc(q.phon)}</div>`);
          speak(q.answer);
        };
      }
    }
    draw();
  }
  function orderQ(p) {
    const words = p.w.split(' ').map(x => x.replace(PUNCT, '')).filter(Boolean);
    let sh = shuffle(words), n = 0;
    while (sh.join('|') === words.join('|') && n++ < 10) sh = shuffle(words);
    return { type: 'order', prompt: 'Sắp xếp các từ thành câu đúng', text: p.vi, words: sh, answer: p.w, phon: p.p };
  }
  const wordOpts = (w, pool, key) => shuffle([w[key], ...sample(uniq(pool.filter(x => x !== w && x[key] !== w[key]).map(x => x[key])), 3)]);

  // ----- 🎧 Nghe -----
  function dialogueHTML(t, id) {
    const first = t.dialogue[0].s;
    return `<div class="dialogue ${S.settings.phon ? 'show-ph' : ''}" id="${id}">${t.dialogue.map((l, k) => `
      <div class="line ${l.s === first ? 'left' : 'right'}" data-k="${k}">
        <div class="who cjk">${esc(l.s)}</div>
        <div class="bubble"><button class="mini" data-say="${esc(l.w)}">🔊</button><span class="en cjk">${esc(l.w)}</span><span class="ph">${esc(l.p)}</span><span class="vi">${esc(l.vi)}</span></div>
      </div>`).join('')}</div>`;
  }
  function paneListen(t, pane) {
    const first = t.dialogue[0].s;
    pane.innerHTML = `
      <div class="card">
        <div class="card-head"><h3>💬 Hội thoại</h3>
          <div class="row" style="margin:0">
            <button class="btn small primary" id="playAll">▶ Nghe cả đoạn</button>
            <label class="switch"><input type="checkbox" id="hideEn"> Ẩn chữ</label>
            <label class="switch"><input type="checkbox" id="showPh" ${S.settings.phon ? 'checked' : ''}> ${L.phon}</label>
            <label class="switch"><input type="checkbox" id="showVi"> Dịch</label>
          </div></div>
        <p class="muted small">Mẹo: nghe 2–3 lần với “Dịch”, rồi bật “Ẩn chữ” để luyện nghe thật sự.</p>
        ${dialogueHTML(t, 'dlg')}
      </div>
      <div class="card" id="quizBox">
        <h3>🎧 Bài nghe (8 câu)</h3>
        <p class="muted">5 câu nghe từ & chọn nghĩa, 3 câu nghe cả câu & chọn nghĩa đúng.</p>
        <button class="btn primary" id="startQ">▶ Bắt đầu</button>
      </div>`;
    const dlg = $('#dlg');
    $('#hideEn').onchange = e => dlg.classList.toggle('hide-en', e.target.checked);
    $('#showPh').onchange = e => dlg.classList.toggle('show-ph', e.target.checked);
    $('#showVi').onchange = e => dlg.classList.toggle('show-vi', e.target.checked);
    $('#playAll').onclick = async () => {
      const my = ++runToken;
      const lines = $$('.line', dlg);
      for (let k = 0; k < t.dialogue.length; k++) {
        if (my !== runToken) return;
        lines.forEach(x => x.classList.remove('playing'));
        lines[k].classList.add('playing');
        lines[k].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await speak(t.dialogue[k].w, { pitch: t.dialogue[k].s === first ? 1 : 1.25 });
        await sleep(400);
      }
      lines.forEach(x => x.classList.remove('playing'));
    };
    $('#startQ').onclick = () => {
      stopAll();
      runQuiz($('#quizBox'), () => {
        const vq = sample(t.vocab, 5).map(w => ({
          type: 'mcq', prompt: 'Nghe và chọn nghĩa đúng', audio: w.w,
          options: wordOpts(w, t.vocab, 'vi'), correct: w.vi, reveal: `<b class="cjk">${esc(w.w)}</b> (${esc(w.p)}) = ${esc(w.vi)}`
        }));
        const pq = sample(t.phrases, 3).map(p => ({
          type: 'mcq', prompt: 'Nghe cả câu và chọn nghĩa đúng', audio: p.w,
          options: wordOpts(p, t.phrases, 'vi'), correct: p.vi, reveal: `<b class="cjk">${esc(disp(p.w))}</b> – ${esc(p.p)}`
        }));
        return [...vq, ...pq];
      }, (pct, after) => {
        if (pct >= 0.6) markDone(t, 'listen');
        after.innerHTML = nextSkillLink(t, 'listen');
      });
    };
  }

  // ----- 🗣️ Nói -----
  const noSRNote = `<div class="notice">⚠️ Trình duyệt này chưa hỗ trợ nhận giọng nói. Hãy mở bằng <b>Chrome</b> hoặc <b>Edge</b> (máy tính hoặc Android) để được chấm điểm tự động. Bạn vẫn có thể “nghe – nhại theo” và tự đánh giá.</div>`;
  function paneSpeak(t, pane) {
    pane.innerHTML = `${SR ? '' : noSRNote}
      <div class="seg"><button class="seg-btn active" data-m="drill">🎯 Luyện từng câu</button><button class="seg-btn" data-m="role">🎭 Nhập vai hội thoại</button></div>
      <div id="spk"></div>`;
    const box = $('#spk');
    $$('.seg-btn', pane).forEach(b => b.onclick = () => {
      stopAll();
      $$('.seg-btn', pane).forEach(x => x.classList.toggle('active', x === b));
      (b.dataset.m === 'drill' ? speakDrill : rolePlay)(t, box);
    });
    speakDrill(t, box);
  }
  function speakSuccess(t, w) {
    const p = tp(t.id); p.speakOk = p.speakOk || [];
    if (!p.speakOk.includes(w)) {
      p.speakOk.push(w); save(); addXP(3);
      if (p.speakOk.length >= Math.ceil(t.phrases.length * 0.6)) markDone(t, 'speak');
    }
  }
  async function micScore(target, res, mic) {
    if (mic.classList.contains('rec')) { if (currentRec) currentRec.stop(); return null; }
    mic.classList.add('rec'); res.innerHTML = '<span class="muted">🎧 Đang nghe… hãy nói</span>';
    let r = null;
    try {
      const alts = await recognize();
      r = scoreSpeech(alts, target);
      res.innerHTML = scoreHTML(r);
    } catch (e) { res.innerHTML = `<div class="notice">${recErr(e)}</div>`; }
    mic.classList.remove('rec');
    return r;
  }
  function speakDrill(t, box) {
    let i = 0;
    const items = t.phrases;
    function draw() {
      const p = items[i];
      const okList = tp(t.id).speakOk || [];
      box.innerHTML = `
        <div class="card speak-card">
          <div class="q-top"><span class="muted small">Câu ${i + 1}/${items.length}</span><div class="bar thin"><i style="width:${okList.length / items.length * 100}%"></i></div><span class="small">✅ ${okList.length}</span></div>
          <div class="say-en cjk">${esc(disp(p.w))} ${okList.includes(p.w) ? '✅' : ''}</div>
          ${phonHTML(p.p, 'say-ph')}
          <div class="say-vi">${esc(p.vi)}</div>
          <div class="row center">${sayBtns(p.w)}</div>
          ${SR ? `<button class="mic" id="mic" title="Bấm để nói">🎙️</button><div class="muted small">Nghe mẫu → bấm mic → đọc to câu trên</div>` : ''}
          <div class="row center"><button class="btn good small" id="selfOk">👍 Tôi nói tốt rồi</button><button class="btn warn small" id="selfNo">🐢 Nghe chậm lại</button></div>
          <div id="res" style="margin-top:10px"></div>
          <div class="row between"><button class="btn" id="prev" ${i === 0 ? 'disabled' : ''}>← Câu trước</button><button class="btn" id="next">${i + 1 < items.length ? 'Câu sau →' : 'Về câu đầu ↺'}</button></div>
        </div>`;
      $('#prev').onclick = () => { i--; draw(); };
      $('#next').onclick = () => { i = (i + 1) % items.length; draw(); };
      if (SR) {
        const mic = $('#mic');
        mic.onclick = async () => { const r = await micScore(p.w, $('#res'), mic); if (r && r.score >= 70) speakSuccess(t, p.w); };
      }
      $('#selfOk').onclick = () => { speakSuccess(t, p.w); i = (i + 1) % items.length; draw(); };
      $('#selfNo').onclick = () => speak(p.w, { slow: true });
    }
    draw();
  }
  function rolePlay(t, box) {
    const speakers = uniq(t.dialogue.map(l => l.s));
    let role = speakers[1];
    function setup() {
      box.innerHTML = `
        <div class="card">
          <h3>🎭 Nhập vai</h3>
          <p class="muted">Máy sẽ đọc lời nhân vật kia. Đến lượt bạn thì bấm mic và nói câu của mình (hoặc bấm “Tôi đã nói”).</p>
          <div class="row"><span>Bạn đóng vai:</span>${speakers.map(s => `<button class="btn small cjk ${s === role ? 'primary' : ''}" data-role="${esc(s)}">${esc(s)}</button>`).join('')}</div>
          <label class="switch"><input type="checkbox" id="hideMine"> Ẩn câu mẫu của tôi (khó hơn – chỉ xem nghĩa tiếng Việt)</label>
          <div class="row"><button class="btn primary" id="go">▶ Bắt đầu</button></div>
          <div class="role-log dialogue show-ph show-vi" id="log"></div>
        </div>`;
      $$('[data-role]', box).forEach(b => b.onclick = () => { role = b.dataset.role; setup(); });
      $('#go').onclick = () => play($('#hideMine').checked);
    }
    async function play(hideMine) {
      const my = ++runToken;
      const log = $('#log'); log.innerHTML = '';
      $('#go').disabled = true;
      const first = t.dialogue[0].s;
      for (const l of t.dialogue) {
        if (my !== runToken) return;
        const d = document.createElement('div');
        d.className = 'line ' + (l.s === first ? 'left' : 'right');
        if (l.s !== role) {
          d.innerHTML = `<div class="who cjk">${esc(l.s)}</div><div class="bubble"><button class="mini" data-say="${esc(l.w)}">🔊</button><span class="en cjk">${esc(l.w)}</span><span class="ph">${esc(l.p)}</span><span class="vi">${esc(l.vi)}</span></div>`;
          log.appendChild(d); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          await speak(l.w, { pitch: 1.15 });
          await sleep(350);
        } else {
          d.innerHTML = `<div class="who">🙋 Bạn (${esc(l.s)})</div><div class="bubble turn"><span class="en cjk ${hideMine ? 'hide' : ''}">${esc(l.w)}</span><span class="ph ${hideMine ? 'hide' : ''}">${esc(l.p)}</span><span class="vi">${esc(l.vi)}</span>
            <div class="row" style="margin:6px 0 0">${SR ? '<button class="mic small-mic">🎙️</button>' : ''}<button class="btn small good">✔ Tôi đã nói</button><button class="mini" data-say="${esc(l.w)}" data-slow="1">🐢 Nghe mẫu</button></div><div class="rr small"></div></div>`;
          log.appendChild(d); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          await new Promise(res => {
            const mic = $('.mic', d), okb = $('.btn.good', d), rr = $('.rr', d);
            okb.onclick = () => res();
            if (mic) mic.onclick = async () => {
              const r = await micScore(l.w, rr, mic);
              if (r && r.score >= 60) { $$('.hide', d).forEach(x => x.classList.remove('hide')); setTimeout(res, 900); }
            };
          });
          $$('.hide', d).forEach(x => x.classList.remove('hide'));
          $$('button', d).forEach(b => { if (!b.dataset.say) b.disabled = true; });
        }
      }
      if (my !== runToken) return;
      const end = document.createElement('div');
      end.className = 'center';
      end.innerHTML = `<div class="emoji">🎉</div><b>Hoàn thành vai diễn!</b><div class="row center"><button class="btn" id="again2">🔁 Chơi lại</button></div>`;
      log.appendChild(end); end.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      addXP(10, '🎭 Nhập vai xong!');
      $('#again2').onclick = () => play(hideMine);
      $('#go').disabled = false;
    }
    setup();
  }

  // ----- 📖 Đọc -----
  function paneRead(t, pane) {
    const r = t.reading;
    pane.innerHTML = `
      <div class="card">
        <div class="card-head"><h3 class="cjk">📖 ${esc(r.title)}</h3>
          <div class="row" style="margin:0">
            <button class="btn small primary" id="rdAll">▶ Nghe cả bài</button>
            <label class="switch"><input type="checkbox" id="rPh" ${S.settings.phon ? 'checked' : ''}> ${L.phon}</label>
            <label class="switch"><input type="checkbox" id="rVi"> Dịch</label>
          </div></div>
        <p class="muted small">👆 Chạm vào một câu để nghe câu đó.</p>
        <div class="passage2 ${S.settings.phon ? 'show-ph' : ''}" id="psg">${r.text.map((s, k) => `
          <div class="sent2" data-k="${k}"><div class="cjk s-w">${esc(s.w)}</div><div class="s-ph">${esc(s.p)}</div><div class="s-vi">${esc(s.vi)}</div></div>`).join('')}</div>
      </div>
      <div class="card gram-card">
        <h3>📐 Ngữ pháp trong bài</h3>
        <ul class="g-points">${(t.grammar || []).map(g => `<li>${g}</li>`).join('')}</ul>
      </div>
      <div class="card" id="rq"><h3>❓ Câu hỏi đọc hiểu</h3><p class="muted">Đọc bài rồi trả lời ${r.qs.length} câu hỏi.</p><button class="btn primary" id="startR">▶ Trả lời câu hỏi</button></div>`;
    const psg = $('#psg');
    $('#rPh').onchange = e => psg.classList.toggle('show-ph', e.target.checked);
    $('#rVi').onchange = e => psg.classList.toggle('show-vi', e.target.checked);
    $$('.sent2', psg).forEach(el => el.onclick = () => {
      $$('.sent2', psg).forEach(x => x.classList.remove('reading')); el.classList.add('reading');
      speak(r.text[+el.dataset.k].w);
    });
    $('#rdAll').onclick = async () => {
      const my = ++runToken, els = $$('.sent2', psg);
      for (let k = 0; k < r.text.length; k++) {
        if (my !== runToken) return;
        els.forEach(x => x.classList.remove('reading')); els[k].classList.add('reading');
        await speak(r.text[k].w); await sleep(300);
      }
      els.forEach(x => x.classList.remove('reading'));
    };
    $('#startR').onclick = () => {
      runQuiz($('#rq'), () => r.qs.map(q => ({ type: 'mcq', prompt: esc(q.q), options: shuffle(q.o), correct: q.o[q.a] })),
        (pct, after) => { if (pct >= 0.5) markDone(t, 'read'); after.innerHTML = nextSkillLink(t, 'read'); }, '❓ Câu hỏi đọc hiểu');
    };
  }

  // ----- ✍️ Viết -----
  function paneWrite(t, pane) {
    pane.innerHTML = `
      <div class="seg write-seg"><button class="seg-btn active" data-m="order">🧩 Sắp xếp</button><button class="seg-btn" data-m="dict">🎧 Nghe – chép</button><button class="seg-btn" data-m="type">⌨️ Dịch câu</button><button class="seg-btn" data-m="hand">🖌️ Viết chữ</button></div>
      <div class="card" id="wbox"></div>`;
    const box = $('#wbox');
    const modes = {
      order() {
        box.innerHTML = `<h3>🧩 Sắp xếp câu</h3><p class="muted">Xem nghĩa tiếng Việt, chạm các từ theo đúng thứ tự để tạo câu ${L.name.toLowerCase()}.</p><button class="btn primary" id="go">▶ Bắt đầu (6 câu)</button>`;
        $('#go').onclick = () => runQuiz(box, () => sample(t.phrases, 6).map(orderQ),
          (pct, after) => { if (pct >= 0.6) markDone(t, 'write'); after.innerHTML = nextSkillLink(t, 'write'); });
      },
      type() {
        box.innerHTML = `<h3>⌨️ Gõ câu</h3>
          <p class="muted">Dịch câu tiếng Việt sang ${L.name.toLowerCase()}. Bạn có thể gõ bằng ${L.id === 'zh' ? '<b>chữ Hán</b> hoặc <b>pinyin không dấu</b> (vd: <i>ni hao</i>)' : '<b>chữ Hangul</b> hoặc <b>phiên âm La-tinh</b> (vd: <i>annyeonghaseyo</i>)'}.</p>
          <p class="muted small">💡 Muốn gõ ${L.id === 'zh' ? 'chữ Hán' : 'Hangul'}: thêm bàn phím ${L.id === 'zh' ? '“Tiếng Trung (giản thể) – Pinyin”' : '“Tiếng Hàn”'} trong cài đặt điện thoại/máy tính.</p>
          <button class="btn primary" id="go">▶ Bắt đầu (5 câu)</button>`;
        $('#go').onclick = () => runQuiz(box, () => sample(t.phrases, 5).map(p => ({
          type: 'type', prompt: 'Viết câu này bằng ' + L.name.toLowerCase(), text: p.vi, answer: p.w, phon: p.p,
          ph: L.id === 'zh' ? 'Gõ chữ Hán hoặc pinyin…' : 'Gõ Hangul hoặc phiên âm…'
        })), (pct, after) => { if (pct >= 0.6) markDone(t, 'write'); after.innerHTML = nextSkillLink(t, 'write'); });
      },
      dict() {
        box.innerHTML = `<h3>🎧 Nghe – chép chính tả</h3>
          <p class="muted">Nghe câu ${L.name.toLowerCase()} rồi gõ lại. Gõ bằng ${L.id === 'zh' ? '<b>chữ Hán</b> hoặc <b>pinyin không dấu</b>' : '<b>Hangul</b> hoặc <b>phiên âm La-tinh</b>'} đều được. Bấm 🐢 để nghe chậm.</p>
          <button class="btn primary" id="go">▶ Bắt đầu (5 câu)</button>`;
        const pool = t.phrases.concat(t.dialogue.filter(d => d.w.length <= 16));
        $('#go').onclick = () => runQuiz(box, () => sample(pool, 5).map(p => ({
          type: 'type', prompt: '🎧 Nghe và viết lại câu bạn nghe được', audio: p.w, answer: p.w, phon: p.p, sub: '',
          ph: L.id === 'zh' ? 'Gõ chữ Hán hoặc pinyin…' : 'Gõ Hangul hoặc phiên âm…', after: p.vi
        })), (pct, after) => { if (pct >= 0.6) markDone(t, 'write'); after.innerHTML = nextSkillLink(t, 'write'); });
      },
      hand() { handwriting(t, box); }
    };
    $$('.seg-btn', pane).forEach(b => b.onclick = () => {
      stopAll();
      $$('.seg-btn', pane).forEach(x => x.classList.toggle('active', x === b));
      modes[b.dataset.m]();
    });
    modes.order();
  }

  // 🖌️ Tập viết: tiếng Trung dùng Hanzi Writer (thứ tự nét + chấm nét); nếu không tải được thì tô chữ trên khung.
  let hwLoad = null;
  function loadHanziWriter() {
    if (window.HanziWriter) return Promise.resolve(true);
    if (!hwLoad) hwLoad = new Promise(res => {
      const s = document.createElement('script');
      s.src = 'js/vendor/hanzi-writer.min.js';
      s.onload = () => res(!!window.HanziWriter); s.onerror = () => res(false);
      document.head.appendChild(s);
    });
    return hwLoad;
  }
  const hwData = ch => fetch('js/vendor/hanzi/' + encodeURIComponent(ch) + '.json').then(r => { if (!r.ok) throw 0; return r.json(); })
    .catch(() => fetch('https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/' + encodeURIComponent(ch) + '.json').then(r => r.json()));
  function handwriting(t, box) {
    const words = t.vocab.filter(w => w.w.replace(/\s/g, '').length <= 4);
    let i = 0;
    async function draw() {
      const w = words[i];
      const chars = Array.from(w.w.replace(/\s/g, ''));
      box.innerHTML = `
        <h3>🖌️ Tập viết chữ</h3>
        <div class="q-top"><span class="muted small">${i + 1}/${words.length}</span><div class="bar thin"><i style="width:${i / words.length * 100}%"></i></div></div>
        <div class="center"><span class="cjk hw-word">${esc(w.w)}</span> <button class="mini" data-say="${esc(w.w)}">🔊</button><div class="muted">${esc(w.p)} · ${esc(w.vi)}</div></div>
        <div id="hwArea" class="hw-area"></div>
        <div class="row center" id="hwBtns"></div>
        <p class="muted small center" id="hwTip"></p>
        <div class="row between"><button class="btn" id="hp" ${i === 0 ? 'disabled' : ''}>← Chữ trước</button><button class="btn primary" id="hn">${i + 1 < words.length ? 'Chữ sau →' : 'Về chữ đầu ↺'}</button></div>`;
      $('#hp').onclick = () => { i--; draw(); };
      $('#hn').onclick = () => { addXP(1, '🖌️'); i = (i + 1) % words.length; draw(); };
      const area = $('#hwArea'), btns = $('#hwBtns'), tip = $('#hwTip');
      if (L.id === 'zh' && await loadHanziWriter()) {
        const size = Math.min(150, Math.floor((area.clientWidth || 300) / chars.length) - 12);
        const writers = chars.map(ch => {
          const el = document.createElement('div'); el.className = 'hw-cell'; area.appendChild(el);
          return window.HanziWriter.create(el, ch, { width: size, height: size, padding: 6, showOutline: true, showCharacter: false, strokeAnimationSpeed: 1, delayBetweenStrokes: 250, strokeColor: isDark() ? '#f1e6d8' : '#3b2a1e', outlineColor: isDark() ? '#4a3a2e' : '#e3d3bb', drawingColor: isDark() ? '#e2ab70' : '#8b5a2b', highlightColor: isDark() ? '#e39b55' : '#c8792f', charDataLoader: (c, ok, err) => hwData(c).then(ok, err) });
        });
        btns.innerHTML = `<button class="btn" id="hwAnim">🎬 Xem thứ tự nét</button><button class="btn primary" id="hwQuiz">✍️ Tự viết (máy chấm)</button>`;
        tip.textContent = 'Xem thứ tự nét trước, rồi bấm “Tự viết” và vẽ từng nét bằng ngón tay / chuột. Sai nét máy sẽ nhắc.';
        $('#hwAnim').onclick = async () => { for (const wr of writers) { wr.hideCharacter(); await wr.animateCharacter(); } };
        $('#hwQuiz').onclick = () => {
          let k = 0;
          const next = () => {
            if (k >= writers.length) { toast('🎉 Viết đúng rồi!'); speak(w.w); return; }
            const wr = writers[k++];
            wr.hideCharacter();
            wr.quiz({ onComplete: next });
          };
          next();
        };
        setTimeout(() => $('#hwAnim') && $('#hwAnim').click(), 300);
      } else {
        traceCanvas(area, w.w.replace(/\s/g, ''));
        btns.innerHTML = `<button class="btn" id="hwClr">↺ Xóa</button><button class="btn" id="hwFade">👁️ Ẩn/hiện chữ mẫu</button>`;
        tip.textContent = L.id === 'ko'
          ? 'Tô theo chữ mẫu. Quy tắc viết Hangul: từ trái sang phải, từ trên xuống dưới; mỗi chữ ghép thành một ô vuông.'
          : 'Tô theo chữ mẫu: ngang trước sổ sau, trên trước dưới sau, trái trước phải sau.';
        $('#hwClr').onclick = () => area.clear();
        $('#hwFade').onclick = () => area.classList.toggle('no-guide');
      }
    }
    draw();
  }
  function traceCanvas(area, text) {
    const n = Array.from(text).length;
    const W = Math.min(area.clientWidth || 320, 120 * Math.max(n, 2) + 40), H = Math.min(180, Math.max(120, Math.floor(W / Math.max(n, 1.4))));
    area.innerHTML = `<div class="trace" style="width:${W}px;height:${H}px"><div class="trace-guide cjk" style="font-size:${Math.floor(Math.min(H * 0.8, (W - 20) / n))}px">${esc(text)}</div><canvas width="${W * 2}" height="${H * 2}" style="width:${W}px;height:${H}px"></canvas></div>`;
    const cv = $('canvas', area), ctx = cv.getContext('2d');
    ctx.scale(2, 2); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = isDark() ? '#e2ab70' : '#8b5a2b';
    let down = false;
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.1, y); ctx.stroke(); };
    cv.onpointermove = e => { if (!down) return; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); };
    cv.onpointerup = cv.onpointercancel = () => { down = false; };
    area.clear = () => ctx.clearRect(0, 0, cv.width, cv.height);
  }

  // ---------------- ⚡ Ôn tập nhanh ----------------
  function renderReview() {
    const visited = L.topics.filter(t => S.topics[tkey(t.id)]);
    const src = (visited.length ? visited : L.topics.slice(0, 1));
    const all = src.flatMap(t => t.vocab);
    const known = all.filter(w => isKnown(w) || isHalf(w));
    const pool = known.length >= 6 ? known : all;
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">⚡</span><div><h1>Ôn tập nhanh</h1><div class="muted">${L.flag} ${esc(L.name)} · ${pool.length} từ trong các chủ đề bạn đã học</div></div></div>
      <div class="card" id="rv"><p>10 câu hỏi trộn: nhìn chữ chọn nghĩa, nghe chọn chữ, đọc nghĩa chọn chữ.</p><button class="btn primary" id="go">▶ Bắt đầu</button></div>`;
    const allW = L.topics.flatMap(t => t.vocab);
    $('#go').onclick = () => runQuiz($('#rv'), () => sample(pool, Math.min(10, pool.length)).map((w, k) => {
      const kind = k % 3;
      if (kind === 0) return { type: 'mcq', prompt: 'Chữ này nghĩa là gì?', text: w.w, textCjk: true, sub: S.settings.phon ? w.p : '', options: wordOpts(w, allW, 'vi'), correct: w.vi, sayAfter: w.w, reveal: `${esc(w.p)}` };
      if (kind === 1) return { type: 'mcq', prompt: 'Nghe và chọn chữ đúng', audio: w.w, cjk: true, options: wordOpts(w, allW, 'w'), correct: w.w, reveal: `${esc(w.p)} = ${esc(w.vi)}` };
      return { type: 'mcq', prompt: `“${esc(w.vi)}” trong ${esc(L.name.toLowerCase())} là:`, cjk: true, options: wordOpts(w, allW, 'w'), correct: w.w, sayAfter: w.w, reveal: `${esc(w.p)}` };
    }), (pct) => { bumpDaily('drills'); if (pct >= 0.8) addXP(5, '⚡ Ôn tập giỏi!'); else checkQuests(); }, '⚡ Ôn tập nhanh');
  }

  // ---------------- 🎵 Pinyin & thanh điệu (tiếng Trung) ----------------
  const TONES = [
    { n: 1, mark: 'ā', ch: '妈', py: 'mā', vi: 'mẹ', pts: '5,10 55,10', desc: 'Thanh 1 – <b>cao, ngang, đều</b> như hát nốt cao kéo dài (giống thanh ngang nhưng cao hơn).' },
    { n: 2, mark: 'á', ch: '麻', py: 'má', vi: 'tê; cây gai', pts: '5,28 55,8', desc: 'Thanh 2 – <b>đi lên</b> từ giữa lên cao, gần giống <b>dấu sắc</b>.' },
    { n: 3, mark: 'ǎ', ch: '马', py: 'mǎ', vi: 'con ngựa', pts: '5,22 28,36 55,12', desc: 'Thanh 3 – <b>xuống thấp rồi lên</b>, gần giống <b>dấu hỏi</b> kéo dài. Nói nhanh thường chỉ xuống thấp.' },
    { n: 4, mark: 'à', ch: '骂', py: 'mà', vi: 'mắng', pts: '5,8 55,36', desc: 'Thanh 4 – <b>rơi mạnh</b> từ cao xuống thấp, dứt khoát, gần giống <b>dấu nặng</b> nhưng bắt đầu cao.' },
    { n: 0, mark: 'a', ch: '吗', py: 'ma', vi: '(trợ từ hỏi)', pts: '', desc: 'Thanh nhẹ – <b>ngắn, nhẹ</b>, không dấu. Thường ở cuối từ: 妈妈 māma, 谢谢 xièxie.' }
  ];
  const INITIALS = [
    ['b', '八', 'bā', 'gần “p” Việt, không bật hơi'], ['p', '爬', 'pá', '“p” bật hơi mạnh'], ['m', '妈', 'mā', 'như “m”'], ['f', '发', 'fā', 'như “ph”'],
    ['d', '大', 'dà', 'gần “t” Việt, không bật hơi'], ['t', '他', 'tā', 'như “th”, bật hơi'], ['n', '你', 'nǐ', 'như “n”'], ['l', '来', 'lái', 'như “l”'],
    ['g', '哥', 'gē', 'gần “c/k”, không bật hơi'], ['k', '看', 'kàn', '“k” bật hơi mạnh'], ['h', '好', 'hǎo', 'giữa “h” và “kh”'],
    ['j', '家', 'jiā', 'gần “ch”, không bật hơi'], ['q', '七', 'qī', '“ch” bật hơi'], ['x', '小', 'xiǎo', 'như “x”'],
    ['zh', '中', 'zhōng', 'gần “tr”, uốn lưỡi'], ['ch', '吃', 'chī', '“tr” uốn lưỡi, bật hơi'], ['sh', '是', 'shì', '“s” uốn lưỡi'], ['r', '人', 'rén', '“r” nhẹ, uốn lưỡi'],
    ['z', '在', 'zài', 'gần “ch” đầu lưỡi (ts)'], ['c', '菜', 'cài', '“ts” bật hơi'], ['s', '四', 'sì', 'như “x”'],
    ['y', '一', 'yī', 'như “i/d” nhẹ'], ['w', '我', 'wǒ', 'như “u/o” lướt']
  ];
  const FINALS = [
    ['a', '啊', 'a', 'a'], ['o', '我', 'wǒ', 'ua/uô'], ['e', '饿', 'è', 'giữa “ơ” và “ưa”'], ['i', '衣', 'yī', 'i'], ['u', '五', 'wǔ', 'u'], ['ü', '鱼', 'yú', 'chu môi đọc “i” (uy)'],
    ['ai', '爱', 'ài', 'ai'], ['ei', '黑', 'hēi', 'ây'], ['ao', '好', 'hǎo', 'ao'], ['ou', '狗', 'gǒu', 'âu'],
    ['an', '安', 'ān', 'an'], ['en', '人', 'rén', 'ân'], ['ang', '忙', 'máng', 'ang'], ['eng', '冷', 'lěng', 'âng'], ['ong', '中', 'zhōng', 'ung'],
    ['ia', '家', 'jiā', 'ia'], ['ie', '谢', 'xiè', 'iê'], ['iao', '小', 'xiǎo', 'iêu'], ['iu', '六', 'liù', 'iêu (ngắn)'], ['ian', '天', 'tiān', 'iên'], ['in', '您', 'nín', 'in'], ['ing', '名', 'míng', 'inh'],
    ['ua', '花', 'huā', 'oa'], ['uo', '多', 'duō', 'ua/uô'], ['uai', '快', 'kuài', 'oai'], ['ui', '贵', 'guì', 'uây'], ['uan', '晚', 'wǎn', 'oan'], ['un', '问', 'wèn', 'uân'],
    ['üe', '学', 'xué', 'uê'], ['er', '二', 'èr', '“ơ” cong lưỡi']
  ];
  const TONE_SETS = [['妈', '麻', '马', '骂', 'ma'], ['八', '拔', '把', '爸', 'ba'], ['衣', '姨', '椅', '意', 'yi'], ['汤', '糖', '躺', '烫', 'tang'], ['书', '熟', '鼠', '树', 'shu'], ['七', '骑', '起', '气', 'qi'], ['通', '同', '桶', '痛', 'tong']];
  const TONE_PY = { ma: ['mā', 'má', 'mǎ', 'mà'], ba: ['bā', 'bá', 'bǎ', 'bà'], yi: ['yī', 'yí', 'yǐ', 'yì'], tang: ['tāng', 'táng', 'tǎng', 'tàng'], shu: ['shū', 'shú', 'shǔ', 'shù'], qi: ['qī', 'qí', 'qǐ', 'qì'], tong: ['tōng', 'tóng', 'tǒng', 'tòng'] };
  const toneSvg = pts => pts ? `<svg viewBox="0 0 60 44" class="tone-svg"><line x1="2" y1="6" x2="58" y2="6" /><line x1="2" y1="38" x2="58" y2="38" /><polyline points="${pts}" /></svg>` : '<svg viewBox="0 0 60 44" class="tone-svg"><line x1="2" y1="6" x2="58" y2="6" /><line x1="2" y1="38" x2="58" y2="38" /><circle cx="30" cy="26" r="4" /></svg>';
  function renderPinyin() {
    const b = bp(); if (!b.visited) { b.visited = true; save(); }
    const tile = ([k, ch, py, tip]) => `<button class="abc-tile py-tile" data-say="${esc(ch)}"><div class="abc-L">${esc(k)}</div><div class="cjk abc-ex">${esc(ch)} <small>${esc(py)}</small></div><div class="abc-ipa">${esc(tip)}</div></button>`;
    app.innerHTML = `
      <a class="back" href="#/zh">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🎵</span><div><h1>Pinyin & 4 thanh điệu</h1><div class="muted cjk">拼音 · “Bảng chữ cái” của tiếng Trung</div></div></div>
      <section class="card">
        <h3>👋 Bắt đầu thế nào?</h3>
        <p>Chữ Hán không đọc được theo mặt chữ, vì vậy người ta dùng <b>pinyin</b> (chữ La-tinh) để ghi cách đọc. Mỗi âm tiết có 3 phần:</p>
        <div class="py-anatomy"><span class="pa-i">m</span><span class="pa-f">ā</span><span class="pa-eq">=</span><span class="pa-i">thanh mẫu</span>+<span class="pa-f">vận mẫu</span>+<span class="pa-t">thanh điệu</span></div>
        <p class="muted small">Người Việt có lợi thế lớn: tiếng Việt cũng có thanh điệu và rất nhiều từ Hán Việt (学习 xuéxí = học tập, 越南 Yuènán = Việt Nam).</p>
      </section>
      <section class="card">
        <h3>🎵 4 thanh điệu + thanh nhẹ</h3>
        <p class="muted small">Bấm từng ô để nghe. Cùng âm “ma” nhưng khác thanh là khác nghĩa hoàn toàn!</p>
        <div class="tone-grid">${TONES.map(t => `<button class="tone-tile" data-say="${t.ch}">${toneSvg(t.pts)}<div class="tone-py">${t.py}</div><div class="cjk tone-ch">${t.ch}</div><div class="small muted">${t.vi}</div></button>`).join('')}</div>
        <ul class="g-points">${TONES.map(t => `<li>${t.desc}</li>`).join('')}</ul>
        <div class="row center"><button class="btn" id="playTones">▶ Nghe lần lượt mā má mǎ mà ma</button></div>
      </section>
      <section class="card">
        <h3>🔡 Thanh mẫu (phụ âm đầu) – 23 âm</h3>
        <p class="muted small">Bấm để nghe chữ ví dụ. Chú ý các cặp <b>không bật hơi / bật hơi</b>: b–p, d–t, g–k, j–q, zh–ch, z–c (đặt tay trước miệng: âm bật hơi sẽ thấy hơi phả ra).</p>
        <div class="abc-grid">${INITIALS.map(tile).join('')}</div>
      </section>
      <section class="card">
        <h3>🔠 Vận mẫu (vần) thường gặp</h3>
        <div class="abc-grid">${FINALS.map(tile).join('')}</div>
      </section>
      <section class="card">
        <h3>📏 Quy tắc biến điệu cần nhớ</h3>
        <ul class="g-points">
          <li>Hai thanh 3 đứng liền nhau → thanh 3 đầu đọc thành <b>thanh 2</b>: 你好 nǐ hǎo đọc là <b>ní hǎo</b>. <button class="mini" data-say="你好">🔊</button></li>
          <li><b>不 (bù)</b> đứng trước thanh 4 → đọc <b>bú</b>: 不是 bú shì, 不要 bú yào. <button class="mini" data-say="不是">🔊</button></li>
          <li><b>一 (yī)</b> trước thanh 4 → <b>yí</b> (一个 yí gè); trước thanh 1, 2, 3 → <b>yì</b> (一杯 yì bēi). <button class="mini" data-say="一个">🔊</button></li>
          <li>Dấu thanh đặt trên nguyên âm chính theo thứ tự ưu tiên: <b>a → o/e → i/u</b> (riêng iu, ui đặt trên chữ sau: liù, guì).</li>
        </ul>
      </section>
      <section class="card" id="toneQuiz">
        <h3>🎯 Kiểm tra: nghe và chọn thanh điệu (10 câu)</h3>
        <p class="muted">${b.quiz != null ? `Điểm cao nhất: <b>${Math.round(b.quiz * 100)}%</b>` : 'Đạt 70% là bạn đã sẵn sàng học các chủ đề!'}</p>
        <button class="btn primary" id="startTone">▶ Bắt đầu</button>
      </section>
      <div class="row center"><a class="btn primary" href="#/zh/topic/${L.topics[0].id}">Học chủ đề đầu tiên: ${L.topics[0].icon} ${esc(L.topics[0].name)} →</a></div>`;
    $('#playTones').onclick = async () => {
      const my = ++runToken;
      for (const t of TONES) { if (my !== runToken) return; await speak(t.ch, { slow: true }); await sleep(250); }
    };
    $('#startTone').onclick = () => runQuiz($('#toneQuiz'), () => Array.from({ length: 10 }, () => {
      const set = TONE_SETS[Math.floor(Math.random() * TONE_SETS.length)], k = Math.floor(Math.random() * 4);
      const opts = TONE_PY[set[4]];
      return { type: 'mcq', prompt: 'Nghe và chọn pinyin đúng thanh điệu', audio: set[k], options: opts.slice(), correct: opts[k], reveal: `<span class="cjk">${set[k]}</span> = ${opts[k]} (thanh ${k + 1})` };
    }), pct => { const bb = bp(); bb.quiz = Math.max(bb.quiz || 0, pct); save(); if (pct >= 0.7) addXP(10, '🎵 Nắm được thanh điệu!'); }, '🎯 Nghe và chọn thanh điệu');
  }

  // ---------------- 🔤 Bảng chữ Hangul (tiếng Hàn) ----------------
  const H_L = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const H_V = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
  const H_T = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const R_L = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
  const R_V = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
  const R_T = { '': '', 'ㄱ': 'k', 'ㄴ': 'n', 'ㄷ': 't', 'ㄹ': 'l', 'ㅁ': 'm', 'ㅂ': 'p', 'ㅇ': 'ng' };
  const compose = (l, v, t = 0) => String.fromCharCode(0xAC00 + (l * 21 + v) * 28 + t);
  const VOWELS = [
    ['ㅏ', 'a', 'a'], ['ㅑ', 'ya', 'ia'], ['ㅓ', 'eo', 'ơ (mở miệng)'], ['ㅕ', 'yeo', 'iơ'], ['ㅗ', 'o', 'ô'], ['ㅛ', 'yo', 'iô'],
    ['ㅜ', 'u', 'u'], ['ㅠ', 'yu', 'iu'], ['ㅡ', 'eu', 'ư'], ['ㅣ', 'i', 'i']
  ];
  const VOWELS2 = [['ㅐ', 'ae', 'e'], ['ㅔ', 'e', 'ê'], ['ㅒ', 'yae', 'ie'], ['ㅖ', 'ye', 'iê'], ['ㅘ', 'wa', 'oa'], ['ㅙ', 'wae', 'oe'], ['ㅚ', 'oe', 'uê'], ['ㅝ', 'wo', 'uơ'], ['ㅞ', 'we', 'uê'], ['ㅟ', 'wi', 'uy'], ['ㅢ', 'ui', 'ưi']];
  const CONS = [
    ['ㄱ', 'g/k', 'c/k nhẹ'], ['ㄴ', 'n', 'n'], ['ㄷ', 'd/t', 't nhẹ'], ['ㄹ', 'r/l', 'r (đầu) / l (cuối)'], ['ㅁ', 'm', 'm'], ['ㅂ', 'b/p', 'b/p nhẹ'], ['ㅅ', 's', 'x'],
    ['ㅇ', '–/ng', 'câm ở đầu, “ng” ở cuối'], ['ㅈ', 'j', 'ch nhẹ'], ['ㅊ', 'ch', 'ch bật hơi'], ['ㅋ', 'k', 'kh bật hơi'], ['ㅌ', 't', 'th bật hơi'], ['ㅍ', 'p', 'ph bật hơi'], ['ㅎ', 'h', 'h']
  ];
  const CONS2 = [['ㄲ', 'kk', 'k căng (cc)'], ['ㄸ', 'tt', 't căng'], ['ㅃ', 'pp', 'p căng'], ['ㅆ', 'ss', 'x căng'], ['ㅉ', 'jj', 'ch căng']];
  const sylV = j => compose(11, H_V.indexOf(j)); // ㅇ + nguyên âm
  const sylC = j => compose(H_L.indexOf(j), 0); // phụ âm + ㅏ
  function renderHangul() {
    const b = bp(); if (!b.visited) { b.visited = true; save(); }
    const vt = ([j, r, vi]) => `<button class="abc-tile" data-say="${sylV(j)}"><div class="abc-L cjk">${j}</div><div class="abc-ex cjk">${sylV(j)} <small>${r}</small></div><div class="abc-ipa">≈ ${esc(vi)}</div></button>`;
    const ct = ([j, r, vi]) => `<button class="abc-tile" data-say="${sylC(j)}"><div class="abc-L cjk">${j}</div><div class="abc-ex cjk">${sylC(j)} <small>${r}</small></div><div class="abc-ipa">${esc(vi)}</div></button>`;
    const FIN = ['', 'ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅇ'];
    app.innerHTML = `
      <a class="back" href="#/ko">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🔤</span><div><h1>Bảng chữ Hangul</h1><div class="muted cjk">한글 · Đọc được tiếng Hàn sau 1–2 buổi</div></div></div>
      <section class="card">
        <h3>👋 Hangul là gì?</h3>
        <p>Hangul là bảng chữ cái ghép vần, giống tiếng Việt: <b>phụ âm + nguyên âm (+ phụ âm cuối)</b> ghép lại thành <b>một ô vuông</b> = một âm tiết.</p>
        <div class="py-anatomy cjk"><span class="pa-i">ㅎ</span>+<span class="pa-f">ㅏ</span>+<span class="pa-t">ㄴ</span><span class="pa-eq">=</span><b style="font-size:2rem">한</b><button class="mini" data-say="한">🔊</button><span class="muted small">(han – “Hàn”)</span></div>
        <p class="muted small">Tiếng Hàn có ~60% từ gốc Hán, nhiều từ đọc gần giống Hán Việt: 학생 (hakseng – học sinh), 가족 (gajok – gia tộc/gia đình), 주의 (jui – chú ý).</p>
      </section>
      <section class="card">
        <h3>🅰️ 10 nguyên âm cơ bản</h3>
        <p class="muted small">Nguyên âm đứng một mình phải thêm <b>ㅇ</b> (câm) phía trước: ㅏ → 아. Nét dài đứng (ㅏ ㅓ ㅣ) thì ㅇ bên trái; nét dài ngang (ㅗ ㅜ ㅡ) thì ㅇ ở trên.</p>
        <div class="abc-grid">${VOWELS.map(vt).join('')}</div>
        <h4 style="margin-top:16px">Nguyên âm ghép (11)</h4>
        <div class="abc-grid">${VOWELS2.map(vt).join('')}</div>
      </section>
      <section class="card">
        <h3>🅱️ 14 phụ âm cơ bản</h3>
        <p class="muted small">Bấm để nghe phụ âm ghép với ㅏ. Chú ý 3 nhóm: <b>thường</b> (ㄱ ㄷ ㅂ ㅈ), <b>bật hơi</b> (ㅋ ㅌ ㅍ ㅊ) và <b>căng</b> (ㄲ ㄸ ㅃ ㅉ ㅆ).</p>
        <div class="abc-grid">${CONS.map(ct).join('')}</div>
        <h4 style="margin-top:16px">Phụ âm căng (5)</h4>
        <div class="abc-grid">${CONS2.map(ct).join('')}</div>
      </section>
      <section class="card">
        <h3>🧱 Tự ghép chữ</h3>
        <p class="muted small">Chọn phụ âm đầu, nguyên âm và phụ âm cuối (patchim) để tạo chữ rồi nghe cách đọc.</p>
        <div class="builder">
          <label>Phụ âm đầu<select id="bL">${H_L.map((j, k) => `<option value="${k}" ${k === 6 ? 'selected' : ''}>${j}${k === 11 ? ' (câm)' : ''}</option>`).join('')}</select></label>
          <label>Nguyên âm<select id="bV">${H_V.map((j, k) => `<option value="${k}">${j}</option>`).join('')}</select></label>
          <label>Patchim<select id="bT">${FIN.map(j => `<option value="${H_T.indexOf(j)}">${j || '(không)'}</option>`).join('')}</select></label>
        </div>
        <div class="build-out"><span class="cjk" id="bOut"></span><span id="bRom" class="muted"></span><button class="btn round big" id="bSay">🔊</button></div>
      </section>
      <section class="card">
        <h3>🔚 Patchim – phụ âm cuối</h3>
        <p>Phụ âm nằm ở dưới cùng ô chữ gọi là <b>patchim (받침)</b>. Dù có nhiều chữ, khi đọc chỉ có <b>7 âm cuối</b>:</p>
        <ul class="g-points">
          <li><b>ㄱ ㅋ ㄲ</b> → đọc “k” (như “c” cuối tiếng Việt): 책 (chaek – sách) <button class="mini" data-say="책">🔊</button></li>
          <li><b>ㄴ</b> → “n”: 산 (san – núi) <button class="mini" data-say="산">🔊</button></li>
          <li><b>ㄷ ㅌ ㅅ ㅆ ㅈ ㅊ ㅎ</b> → “t”: 옷 (ot – áo) <button class="mini" data-say="옷">🔊</button></li>
          <li><b>ㄹ</b> → “l”: 물 (mul – nước) <button class="mini" data-say="물">🔊</button></li>
          <li><b>ㅁ</b> → “m”: 밤 (bam – đêm) <button class="mini" data-say="밤">🔊</button></li>
          <li><b>ㅂ ㅍ</b> → “p”: 밥 (bap – cơm) <button class="mini" data-say="밥">🔊</button></li>
          <li><b>ㅇ</b> → “ng”: 방 (bang – phòng) <button class="mini" data-say="방">🔊</button></li>
        </ul>
        <p class="muted small">Nối âm: nếu chữ sau bắt đầu bằng ㅇ, patchim “trượt” sang: 한국어 đọc là <b>han-gu-geo</b>, 이름이 đọc là <b>i-reu-mi</b>. <button class="mini" data-say="한국어">🔊</button></p>
      </section>
      <section class="card">
        <h3>🗣️ Quy tắc biến âm – đọc cho tự nhiên</h3>
        <p class="muted">Chữ Hàn viết một đằng, đọc hơi khác một chút khi các chữ đứng cạnh nhau. Không cần học thuộc ngay: cứ nghe nhiều là quen. Chạm vào từng ví dụ để nghe.</p>
        <h4 class="rule-h">🔗 Nối âm (연음)</h4><p class="small">Patchim + chữ bắt đầu bằng ㅇ → patchim chuyển sang chữ sau.</p>
        <div class="rule-ex"><button class="chip cjk" data-say="음악">음악 <small>[eu-mak] · âm nhạc</small></button><button class="chip cjk" data-say="한국어">한국어 <small>[han-gu-geo] · tiếng Hàn</small></button><button class="chip cjk" data-say="읽어요">읽어요 <small>[il-geo-yo] · đọc</small></button><button class="chip cjk" data-say="있어요">있어요 <small>[i-sseo-yo] · có</small></button></div>
        <h4 class="rule-h">👃 Mũi hóa (비음화)</h4><p class="small">Âm cuối “k, t, p” gặp ㄴ hoặc ㅁ → đọc thành “ng, n, m”.</p>
        <div class="rule-ex"><button class="chip cjk" data-say="합니다">합니다 <small>[ham-ni-da] · (đuôi trang trọng)</small></button><button class="chip cjk" data-say="감사합니다">감사합니다 <small>[gam-sa-ham-ni-da] · cảm ơn</small></button><button class="chip cjk" data-say="한국말">한국말 <small>[han-gung-mal] · tiếng Hàn</small></button><button class="chip cjk" data-say="거짓말">거짓말 <small>[geo-jin-mal] · lời nói dối</small></button></div>
        <h4 class="rule-h">🤫 ㅎ câm</h4><p class="small">ㅎ đứng cuối gặp nguyên âm thì gần như không đọc.</p>
        <div class="rule-ex"><button class="chip cjk" data-say="좋아요">좋아요 <small>[jo-a-yo] · tốt, thích</small></button><button class="chip cjk" data-say="많이">많이 <small>[ma-ni] · nhiều</small></button><button class="chip cjk" data-say="괜찮아요">괜찮아요 <small>[gwaen-cha-na-yo] · không sao</small></button></div>
        <h4 class="rule-h">💨 Bật hơi (격음화)</h4><p class="small">“k, t, p” gặp ㅎ (hoặc ㅎ gặp ㄱ ㄷ ㅈ) → thành ㅋ ㅌ ㅍ ㅊ.</p>
        <div class="rule-ex"><button class="chip cjk" data-say="축하해요">축하해요 <small>[chu-ka-hae-yo] · chúc mừng</small></button><button class="chip cjk" data-say="입학">입학 <small>[i-pak] · nhập học</small></button><button class="chip cjk" data-say="좋다">좋다 <small>[jo-ta] · tốt</small></button><button class="chip cjk" data-say="따뜻해요">따뜻해요 <small>[tta-tteu-tae-yo] · ấm áp</small></button></div>
        <h4 class="rule-h">💪 Căng hóa (경음화)</h4><p class="small">Sau âm cuối “k, t, p”, phụ âm ㄱ ㄷ ㅂ ㅅ ㅈ đọc căng thành ㄲ ㄸ ㅃ ㅆ ㅉ.</p>
        <div class="rule-ex"><button class="chip cjk" data-say="학교">학교 <small>[hak-kkyo] · trường học</small></button><button class="chip cjk" data-say="식당">식당 <small>[sik-ttang] · nhà hàng</small></button><button class="chip cjk" data-say="잡지">잡지 <small>[jap-jji] · tạp chí</small></button><button class="chip cjk" data-say="약속">약속 <small>[yak-ssok] · cuộc hẹn</small></button></div>
        <h4 class="rule-h">🌀 Lỏng hóa (유음화)</h4><p class="small">ㄴ đứng cạnh ㄹ → cả hai đọc thành “l-l”.</p>
        <div class="rule-ex"><button class="chip cjk" data-say="설날">설날 <small>[seol-lal] · Tết</small></button><button class="chip cjk" data-say="신라">신라 <small>[sil-la] · Silla</small></button><button class="chip cjk" data-say="연락">연락 <small>[yeol-lak] · liên lạc</small></button></div>
      </section>
      <section class="card" id="hgQuiz">
        <h3>🎯 Kiểm tra: nghe và chọn chữ đúng (10 câu)</h3>
        <p class="muted">${b.quiz != null ? `Điểm cao nhất: <b>${Math.round(b.quiz * 100)}%</b>` : 'Đạt 70% là bạn đã sẵn sàng học các chủ đề!'}</p>
        <button class="btn primary" id="startHg">▶ Bắt đầu</button>
      </section>
      <div class="row center"><a class="btn primary" href="#/ko/topic/${L.topics[0].id}">Học chủ đề đầu tiên: ${L.topics[0].icon} ${esc(L.topics[0].name)} →</a></div>`;
    const bL = $('#bL'), bV = $('#bV'), bT = $('#bT');
    const upd = () => {
      const l = +bL.value, v = +bV.value, t = +bT.value, ch = compose(l, v, t);
      $('#bOut').textContent = ch;
      $('#bRom').textContent = (R_L[l] + R_V[v] + (R_T[H_T[t]] || '')) || '';
      return ch;
    };
    [bL, bV, bT].forEach(s => s.onchange = () => speak(upd()));
    $('#bSay').onclick = () => speak(upd());
    upd();
    // Các nhóm chữ dễ nhầm để kiểm tra
    const GROUPS = [['가', '카', '까'], ['다', '타', '따'], ['바', '파', '빠'], ['자', '차', '짜'], ['사', '싸', '자'], ['어', '오', '우'], ['으', '우', '이'], ['애', '야', '여'], ['안', '앙', '암'], ['갑', '감', '강'], ['물', '불', '풀'], ['말', '발', '살'], ['요', '유', '여'], ['나', '라', '마']];
    $('#startHg').onclick = () => runQuiz($('#hgQuiz'), () => sample(GROUPS, 10).map(g => {
      const c = g[Math.floor(Math.random() * g.length)];
      return { type: 'mcq', prompt: 'Nghe và chọn chữ đúng', audio: c, cjk: true, options: shuffle(g), correct: c };
    }), pct => { const bb = bp(); bb.quiz = Math.max(bb.quiz || 0, pct); save(); if (pct >= 0.7) addXP(10, '🔤 Đọc được Hangul rồi!'); }, '🎯 Nghe và chọn chữ');
  }

  // ---------------- 🧠 Ôn tập ngắt quãng (SRS) ----------------
  // Mỗi từ có lịch ôn riêng: nhớ được thì lần sau ôn cách xa hơn (1 → 3 → 7 → 21 → 60 → 120 ngày), quên thì ôn lại ngày mai.
  const SRS_DAYS = [1, 3, 7, 21, 60, 120];
  const SRS_MAX = 20; // tối đa số từ mỗi lượt ôn
  const dayAfter = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
  const fmtDay = iso => { const [, m, d] = iso.split('-'); return `${d}/${m}`; };
  const inDays = n => n <= 0 ? 'hôm nay' : n === 1 ? 'ngày mai' : n < 30 ? `${n} ngày` : n < 365 ? `${Math.round(n / 30)} tháng` : 'hơn 1 năm';
  const WIDX = {};
  function wordIndex() { // khóa "zh:你好" → { w, t } của ngôn ngữ đang học
    if (WIDX[L.id]) return WIDX[L.id];
    const m = {};
    L.topics.forEach(t => t.vocab.forEach(w => { const k = wkey(w); if (!m[k]) m[k] = { w, t }; }));
    return (WIDX[L.id] = m);
  }
  // Từ đã thuộc / mang máng từ trước khi có tính năng này: rải đều vào 7 ngày tới để không bị dồn.
  function srsMigrate() {
    const W = wordIndex(); let i = 0;
    Object.keys(W).forEach(k => {
      if ((S.known[k] || S.half[k]) && !S.srs[k]) { S.srs[k] = { due: dayAfter(i % 7), step: 0, lapses: 0 }; i++; }
    });
    return i;
  }
  function srsAdd(k) { if (!S.srs[k]) S.srs[k] = { due: dayAfter(1), step: 0, lapses: 0, t: Date.now() }; }
  function srsHalf(k) { const r = S.srs[k]; S.srs[k] = { due: dayAfter(1), step: 0, lapses: r ? r.lapses || 0 : 0, t: Date.now() }; }
  function srsForgot(k) { const r = S.srs[k]; S.srs[k] = { due: dayAfter(1), step: 0, lapses: r ? (r.lapses || 0) + 1 : 0, t: Date.now() }; }
  const srsNextStep = (r, g) => g === 0 ? 0 : Math.min(SRS_DAYS.length - 1, (r.step || 0) + g);
  function srsRate(k, g) {
    const r = S.srs[k] || { step: 0, lapses: 0 }, step = srsNextStep(r, g);
    S.srs[k] = { due: dayAfter(g === 0 ? 1 : SRS_DAYS[step]), step, lapses: (r.lapses || 0) + (g === 0 ? 1 : 0), t: Date.now() };
  }
  const srsKeys = () => { const W = wordIndex(); return Object.keys(S.srs).filter(k => W[k]); };
  function srsDue() {
    const today = ymd(new Date());
    return srsKeys().filter(k => S.srs[k].due <= today)
      .sort((a, b) => S.srs[a].due.localeCompare(S.srs[b].due) || (S.srs[b].lapses || 0) - (S.srs[a].lapses || 0));
  }
  function srsNextDate() { const today = ymd(new Date()); return srsKeys().map(k => S.srs[k].due).filter(d => d > today).sort()[0] || null; }
  function srsHomeCard() {
    if (srsMigrate()) save();
    const total = srsKeys().length;
    if (!total) return '';
    const due = srsDue().length;
    if (!due) {
      const nx = srsNextDate();
      return `<section class="card srs-card done"><div class="srs-ic">🧠</div>
        <div class="srs-txt"><b>Hôm nay đã ôn xong! 🎉</b><div class="muted small">${total} từ đang trong lịch ôn${nx ? ` · Lần ôn tới: ${fmtDay(nx)}` : ''}</div></div></section>`;
    }
    return `<a class="card srs-card" href="${href('srs')}"><div class="srs-ic">🧠</div>
      <div class="srs-txt"><b>Hôm nay cần ôn: ${due} từ</b><div class="muted small">Ôn đúng lúc sắp quên giúp nhớ lâu hơn. Mất khoảng ${Math.max(1, Math.round(Math.min(due, SRS_MAX) * 8 / 60))} phút.</div></div>
      <span class="btn primary small">Ôn ngay →</span></a>`;
  }
  function renderSrs() {
    if (srsMigrate()) save();
    const head = `<a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🧠</span><div><h1>Ôn tập hôm nay</h1><div class="muted">${L.flag} Nhìn chữ, nhớ nghĩa rồi bấm “Hiện nghĩa” để kiểm tra.</div></div></div>`;
    const queue = srsDue().slice(0, SRS_MAX);
    if (!queue.length) {
      const nx = srsNextDate();
      app.innerHTML = head + `<div class="card center">
        <div class="big-emoji">🎉</div><h2>Hôm nay không còn từ nào cần ôn</h2>
        <p class="muted">${nx ? `Lần ôn tới: <b>${fmtDay(nx)}</b>.` : 'Hãy học từ mới ở phần 📚 Từ vựng. Từ nào bạn đã lật thẻ sẽ tự vào lịch ôn.'}</p>
        <div class="row center"><a class="btn" href="${href('review')}">⚡ Ôn tập nhanh</a><a class="btn primary" href="#/${L.id}">🏠 Trang chủ</a></div></div>`;
      return;
    }
    const W = wordIndex(), firstTry = new Set(queue), requeued = new Set();
    let i = 0, shown = false, good = 0, again = 0;
    const left = srsDue().length - queue.length;
    function draw() {
      if (i >= queue.length) return finish();
      const k = queue[i], { w, t } = W[k], r = S.srs[k] || { step: 0 };
      const retry = requeued.has(k);
      const lbl = g => inDays(g === 0 || retry ? 1 : SRS_DAYS[srsNextStep(r, g)]);
      app.innerHTML = head + `<div class="card srs-box">
        <div class="q-top"><span class="muted small">${i + 1}/${queue.length}</span><div class="bar thin"><i style="width:${i / queue.length * 100}%"></i></div></div>
        <div class="srs-word cjk">${esc(w.w)}</div>
        ${S.settings.phon || shown ? phonHTML(w.p, 'ipa center') : ''}
        <div class="muted small center">${t.icon} ${esc(t.name)}${S.half[k] ? ' · 🤔 đang nhớ mang máng' : (r.lapses || 0) >= 2 ? ' · <span class="srs-hard">từ hay quên</span>' : ''}</div>
        <div class="row center">${sayBtns(w.w)}</div>
        ${shown ? `<div class="srs-mean">${esc(w.vi)}</div>
          <p class="muted small center">Bạn nhớ từ này thế nào?</p>
          <div class="srs-grade">
            <button class="btn warn" data-g="0">😕 Quên<small>${lbl(0)}</small></button>
            <button class="btn good" data-g="1">🙂 Nhớ<small>${lbl(1)}</small></button>
            <button class="btn" data-g="2">😎 Dễ<small>${lbl(2)}</small></button>
          </div>`
        : `<div class="row center"><button class="btn primary" id="srsShow">👀 Hiện nghĩa</button></div>`}
        ${kbdTip('Phím tắt: <kbd>Space</kbd> hiện nghĩa · <kbd>1</kbd> Quên · <kbd>2</kbd> Nhớ · <kbd>3</kbd> Dễ')}
      </div>`;
      if (!shown) { $('#srsShow').onclick = () => { shown = true; draw(); }; speak(w.w); return; }
      $$('[data-g]').forEach(b => b.onclick = () => {
        const g = +b.dataset.g;
        if (g === 0 || !retry) srsRate(k, g);
        if (g > 0 && !retry && !S.known[k]) { S.known[k] = true; delete S.half[k]; } // nhớ được khi ôn → tính là đã thuộc
        if (g === 0) {
          again++;
          if (!requeued.has(k)) { requeued.add(k); queue.push(k); } // gặp lại 1 lần cuối lượt
          save();
        } else if (firstTry.has(k)) { good++; addXP(1); } else save();
        firstTry.delete(k);
        i++; shown = false; draw();
      });
    }
    function finish() {
      addXP(5, '🧠 Ôn tập xong!');
      const nx = srsNextDate();
      app.innerHTML = head + `<div class="card center">
        <div class="big-emoji">🧠✨</div><h2>Xong lượt ôn hôm nay!</h2>
        <p>Nhớ ngay: <b>${good}</b> từ · Cần ôn lại: <b>${again}</b> lần</p>
        <p class="muted small">${left > 0 ? `Còn ${left} từ đến hạn — bấm “Ôn tiếp” nếu bạn còn sức.` : nx ? `Lần ôn tới: ${fmtDay(nx)}. Những từ bạn quên sẽ quay lại vào ngày mai.` : ''}</p>
        <div class="row center">${left > 0 ? '<button class="btn" id="srsMore">🔁 Ôn tiếp</button>' : ''}<a class="btn primary" href="#/${L.id}">🏠 Trang chủ</a></div></div>`;
      const m = $('#srsMore'); if (m) m.onclick = renderSrs;
    }
    draw();
  }

  // ---------------- 🔎 Sổ tay tra câu ----------------
  // Gõ tiếng Việt có dấu hay không dấu, gõ pinyin/phiên âm, hoặc gõ thẳng chữ Hán/Hangul đều tìm được.
  const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
    .replace(/[-'’]/g, '').replace(/[^a-z0-9\u1100-\u11ff\u3130-\u318f\u3400-\u9fff\uac00-\ud7af]+/g, ' ').trim();
  const PB = {};
  function pbIndex() {
    if (PB[L.id]) return PB[L.id];
    const seen = new Set(), out = [];
    const add = (kind, t, x) => {
      const nat = disp(x.w), k = clean(nat); if (seen.has(k)) return; seen.add(k);
      out.push({ kind, t, w: x.w, nat, p: x.p, vi: x.vi, f: fold(x.vi + ' ' + x.p + ' ' + nat), fv: fold(x.vi), fp: fold(x.p), raw: (x.vi + ' ' + x.p).toLowerCase().normalize('NFC') });
    };
    L.topics.forEach(t => t.phrases.forEach(x => add('phrase', t, x)));
    L.topics.forEach(t => t.dialogue.forEach(x => add('line', t, x)));
    L.topics.forEach(t => t.vocab.forEach(x => add('word', t, x)));
    return (PB[L.id] = out);
  }
  const PB_SUGGEST = ['bao nhiêu tiền', 'nhà vệ sinh', 'không hiểu', 'nói chậm', 'giúp', 'đau', 'bác sĩ', 'lạc đường', 'phòng', 'tính tiền', 'đắt', 'cay', 'hộ chiếu', 'wifi', 'cảm ơn', 'xin lỗi'];
  function pbSearch(q, topic) {
    const all = pbIndex(), fq = fold(q), words = fq.split(' ').filter(Boolean);
    if (!words.length && !topic) return [];
    const res = all.filter(x => (!topic || x.t.id === topic) && words.every(w => x.f.includes(w)));
    // Gõ có dấu ("đau") thì câu đúng dấu xếp trước câu chỉ giống khi bỏ dấu ("đâu")
    const raw = q.toLowerCase().normalize('NFC').split(/\s+/).filter(Boolean);
    const exact = x => raw.every(w => x.raw.includes(w) || x.nat.includes(w));
    const rank = { phrase: 0, line: 1, word: 2 };
    const score = x => (exact(x) ? 0 : 20) + (fq && (x.fv.includes(fq) || x.fp.includes(fq)) ? 0 : 10) + rank[x.kind] * 3 + x.nat.length / 100;
    return res.map(x => [score(x), x]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
  }
  function renderPhrasebook() {
    const topics = tripTopics().concat(L.topics.filter(t => t.group !== 'trip'));
    const ss = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k) || ''; sessionStorage.setItem(k, v); } catch (e) { return ''; } };
    let q = ss('pbQ_' + L.id), topic = ss('pbT_' + L.id);
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🔎</span><div><h1>Sổ tay tra câu</h1><div class="muted">${L.flag} Gõ tiếng Việt (có dấu hay không dấu đều được), ${L.id === 'zh' ? 'pinyin hoặc chữ Hán' : 'phiên âm hoặc chữ Hàn'}.</div></div></div>
      <div class="pb-search card">
        <input id="pbQ" type="search" placeholder="Ví dụ: bao nhiêu tiền, nhà vệ sinh, đau bụng…" autocomplete="off" enterkeyhint="search" value="${esc(q)}">
        <button class="pb-clear" id="pbClear" aria-label="Xóa" title="Xóa"${q ? '' : ' hidden'}>✕</button>
      </div>
      <div class="pb-topics">${topics.map(t => `<button class="chip pb-topic${topic === t.id ? ' on' : ''}" data-t="${t.id}">${t.icon} ${esc(t.name)}</button>`).join('')}</div>
      <div id="pbRes"></div>
      <p class="muted small center pb-off">📴 Trang này dùng được cả khi không có mạng (sau khi đã mở web một lần). Bấm 🔍 để phóng to chữ, giơ cho người bản xứ đọc.</p>`;
    const inp = $('#pbQ');
    function show() {
      ss('pbQ_' + L.id, q); ss('pbT_' + L.id, topic);
      $('#pbClear').hidden = !q;
      $$('.pb-topic').forEach(b => b.classList.toggle('on', b.dataset.t === topic));
      const box = $('#pbRes');
      if (!q.trim() && !topic) {
        box.innerHTML = `<div class="card"><div class="label">💡 Thử tìm</div><div class="pb-sug">${PB_SUGGEST.map(s => `<button class="chip" data-q="${esc(s)}">${esc(s)}</button>`).join('')}</div>
          <p class="muted small">Hoặc chọn một chủ đề ở trên để xem tất cả câu hay dùng.</p></div>`;
        $$('[data-q]', box).forEach(b => b.onclick = () => { q = b.dataset.q; inp.value = q; show(); });
        return;
      }
      const res = pbSearch(q, topic).slice(0, 80);
      if (!res.length) {
        box.innerHTML = `<div class="card center"><p>Chưa có câu nào khớp với “${esc(q)}”.</p><p class="muted small">Thử từ khóa ngắn hơn, ví dụ “đau”, “tiền”, “phòng”, “xe”.</p></div>`;
        return;
      }
      const kindName = { phrase: 'Câu', line: 'Hội thoại', word: 'Từ' };
      box.innerHTML = `<p class="muted small">${res.length} kết quả</p>` + res.map((x, k) => `
        <div class="pb-item ${x.kind}">
          <div class="pb-en cjk">${esc(x.nat)}</div>
          ${S.settings.phon ? phonHTML(x.p, 'pb-ph') : ''}
          <div class="pb-vi">${esc(x.vi)}</div>
          <div class="pb-foot">
            <div class="pb-meta">${kindName[x.kind]} · ${x.t.icon} ${esc(x.t.name)}</div>
            <div class="pb-act">
              <button class="btn round" data-say="${esc(x.w)}" title="Nghe">🔊</button>
              <button class="btn round" data-say="${esc(x.w)}" data-slow="1" title="Nghe chậm">🐢</button>
              <button class="btn round" data-big="${k}" title="Phóng to cho người bản xứ xem">🔍</button>
            </div>
          </div>
        </div>`).join('');
      $$('[data-big]', box).forEach(b => b.onclick = () => showBig(res[+b.dataset.big]));
    }
    let tm;
    inp.oninput = () => { q = inp.value; clearTimeout(tm); tm = setTimeout(show, 120); };
    $('#pbClear').onclick = () => { q = ''; inp.value = ''; show(); inp.focus(); };
    $$('.pb-topic').forEach(b => b.onclick = () => { topic = topic === b.dataset.t ? '' : b.dataset.t; show(); });
    show();
    if (!q && matchMedia('(hover: hover)').matches) inp.focus();
  }
  // Màn hình chữ to để giơ cho người bản xứ đọc
  function showBig(x) {
    const ov = document.createElement('div');
    ov.className = 'big-view';
    ov.innerHTML = `<button class="sheet-x big-x" aria-label="Đóng">✕</button>
      <div class="big-en cjk">${esc(x.nat)}</div>
      <div class="big-ph">${esc(x.p)}</div>
      <div class="big-vi">${esc(x.vi)}</div>
      <div class="row center"><button class="btn round big" data-say="${esc(x.w)}">🔊</button><button class="btn round" data-say="${esc(x.w)}" data-slow="1">🐢</button></div>
      <p class="muted small">Chạm ra ngoài hoặc ✕ để đóng</p>`;
    const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); window.removeEventListener('hashchange', close); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    ov.onclick = e => { if (!e.target.closest('[data-say]')) close(); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', close);
    document.body.appendChild(ov);
  }

  // ---------------- 🔢 Luyện nghe số & giá tiền ----------------
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const grp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const NUM_MODES = {
    zh: [
      { id: 'n100', ic: '🔢', name: 'Số 0–100', sub: 'Nghe và gõ số' },
      { id: 'price', ic: '💴', name: 'Giá tiền', sub: 'Nghe “… 块” khi mua bán' },
      { id: 'big', ic: '🧮', name: 'Số lớn', sub: '百 · 千 · 万' },
      { id: 'read', ic: '👀', name: 'Đọc số', sub: 'Nhìn chữ Hán, gõ số' },
      { id: 'phone', ic: '📱', name: 'Số điện thoại', sub: 'Số 1 đọc là yāo' },
      { id: 'time', ic: '🕒', name: 'Giờ giấc', sub: '… 点 … 分' },
      { id: 'date', ic: '📅', name: 'Ngày tháng', sub: '… 月 … 号' }
    ],
    ko: [
      { id: 'n100', ic: '🔢', name: 'Số 0–100', sub: 'Số Hán-Hàn: 일, 이, 삼…' },
      { id: 'native', ic: '🖐️', name: 'Số thuần Hàn', sub: '하나, 둘, 셋… (1–99)' },
      { id: 'price', ic: '💴', name: 'Giá tiền', sub: 'Nghe “… 원” khi mua bán' },
      { id: 'read', ic: '👀', name: 'Đọc số', sub: 'Nhìn chữ Hàn, gõ số' },
      { id: 'phone', ic: '📱', name: 'Số điện thoại', sub: 'Số 0 đọc là 공' },
      { id: 'time', ic: '🕒', name: 'Giờ giấc', sub: '… 시 … 분' },
      { id: 'date', ic: '📅', name: 'Ngày tháng', sub: '… 월 … 일' }
    ]
  };
  function numQ(mode) {
    const zh = L.id === 'zh';
    const make = (n, native, extra = {}) => ({ type: 'num', prompt: '🎧 Nghe và gõ số bạn nghe được', audio: native, native, say: native, answer: n, phon: zh ? pyNum(native) : roKo(native), ...extra });
    if (mode === 'n100') { const n = rnd(0, 100); return make(n, zh ? numZh(n) : numKo(n)); }
    if (mode === 'native') { const n = rnd(1, 99); return make(n, nativeKo(n), { prompt: '🎧 Nghe số thuần Hàn và gõ số' }); }
    if (mode === 'price') {
      if (zh) { const n = Math.random() < 0.7 ? rnd(1, 100) : rnd(10, 99) * 10 + (Math.random() < 0.5 ? 0 : rnd(1, 9)); return make(n, priceZh(n), { prompt: '🎧 Món này giá bao nhiêu tệ (块)?', answerShow: n + ' tệ' }); }
      const n = rnd(5, 999) * 100; return make(n, numKo(n) + ' 원', { prompt: '🎧 Món này giá bao nhiêu won (원)?', answerShow: grp(n) + ' won' });
    }
    if (mode === 'big') { const n = [rnd(100, 999), rnd(100, 999) * 10, rnd(100, 999) * 100][rnd(0, 2)]; return make(n, numZh(n), { answerShow: grp(n) }); }
    if (mode === 'read') {
      const n = [rnd(0, 99), rnd(100, 999), rnd(10, 999) * 10, rnd(10, 999) * 100][rnd(0, 3)];
      const native = zh ? numZh(n) : numKo(n);
      return { type: 'num', prompt: '👀 Số này là bao nhiêu?', text: native, textCjk: true, native, say: native, answer: n, answerShow: grp(n), phon: zh ? pyNum(native) : roKo(native) };
    }
    if (mode === 'time') {
      const h = rnd(1, 12), r = Math.random(), m = r < 0.3 ? 0 : r < 0.5 ? 30 : r < 0.85 ? rnd(1, 11) * 5 : rnd(1, 59);
      const half = m === 30 && Math.random() < 0.5;
      const native = zh ? (h === 2 ? '两' : numZh(h)) + '点' + (!m ? '' : half ? '半' : (m < 10 ? '零' : '') + numZh(m) + '分')
        : KO_HOUR[h] + ' 시' + (!m ? '' : half ? ' 반' : ' ' + numKo(m) + ' 분');
      return { type: 'num', kind: 'time', prompt: '🎧 Mấy giờ? Gõ giờ:phút', ph: 'Ví dụ 7:30', audio: native, native, say: native, answer: '' + h + String(m).padStart(2, '0'), parts: [h, m], answerShow: h + ':' + String(m).padStart(2, '0'), phon: zh ? pyNum(native) : roKo(native) };
    }
    if (mode === 'date') {
      const mo = rnd(1, 12), d = rnd(1, [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1]);
      const native = zh ? numZh(mo) + '月' + numZh(d) + '号' : monthKo(mo) + ' ' + numKo(d) + '일';
      return { type: 'num', kind: 'date', prompt: '🎧 Ngày mấy tháng mấy? Gõ ngày/tháng', ph: 'Ví dụ 15/3', audio: native, native, say: native, answer: '' + d + mo, parts: [d, mo], answerShow: d + '/' + mo, phon: zh ? pyNum(native) : roKo(native) };
    }
    // phone
    const D = zh ? '零幺二三四五六七八九' : ['공', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
    const digits = zh ? '1' + rnd(3, 9) + Array.from({ length: 9 }, () => rnd(0, 9)).join('') : '010' + Array.from({ length: 8 }, () => rnd(0, 9)).join('');
    const parts = [digits.slice(0, 3), digits.slice(3, 7), digits.slice(7)];
    const native = parts.map(p => [...p].map(c => D[+c]).join('')).join(' ');
    return { type: 'num', prompt: '🎧 Nghe và gõ số điện thoại', audio: native, native, say: native, answer: digits, answerShow: parts.join(zh ? ' ' : '-'), phon: zh ? pyNum(native) : roKo(native) };
  }
  function renderNumbers() {
    const zh = L.id === 'zh', modes = NUM_MODES[L.id];
    let mode = modes[0].id;
    const base = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100, 1000, 10000];
    const tile = n => { const nat = zh ? numZh(n) : numKo(n); return `<button class="abc-tile" data-say="${esc(nat)}"><div class="abc-L">${grp(n)}</div><div class="abc-ex cjk">${esc(nat)}</div><div class="abc-ipa">${esc(zh ? pyNum(nat) : roKo(nat))}</div></button>`; };
    const ntile = n => `<button class="abc-tile" data-say="${esc(nativeKo(n))}"><div class="abc-L">${n}</div><div class="abc-ex cjk">${esc(nativeKo(n))}</div><div class="abc-ipa">${esc(roKo(nativeKo(n)))}</div></button>`;
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🔢</span><div><h1>Luyện nghe số & giá tiền</h1><div class="muted">${L.flag} Nghe người bán nói giá, đọc số điện thoại, số phòng… không còn bối rối!</div></div></div>
      <details class="card num-ref">
        <summary><b>📋 Bảng số cơ bản</b> <span class="muted small">(chạm để mở · chạm từng ô để nghe)</span></summary>
        <div class="abc-grid" style="margin-top:12px">${base.map(tile).join('')}</div>
        ${zh ? `<ul class="g-points">
          <li>Số 11–99 ghép như tiếng Việt: <b class="cjk">十一</b> = mười một, <b class="cjk">三十五</b> = ba mươi lăm.</li>
          <li>Số có số 0 ở giữa thêm <b class="cjk">零</b>: 105 = <b class="cjk">一百零五</b>. Trong số lớn, 10 đọc là <b class="cjk">一十</b>: 110 = <b class="cjk">一百一十</b>.</li>
          <li>Tiếng Trung đếm theo <b>vạn</b>: 10.000 = <b class="cjk">一万</b>, 50.000 = <b class="cjk">五万</b>.</li>
          <li>Khi nói số lượng/tiền, 2 thường là <b class="cjk">两</b> (liǎng): <b class="cjk">两块</b> = 2 tệ, <b class="cjk">两百</b> = 200.</li>
          <li>Đọc số điện thoại, số phòng: đọc từng chữ số, số 1 đọc là <b class="cjk">幺</b> (yāo) cho khỏi nhầm với 7.</li>
          <li>🕒 Giờ: <b class="cjk">点</b> = giờ, <b class="cjk">分</b> = phút, <b class="cjk">半</b> = rưỡi: 7:30 = <b class="cjk">七点半</b>, 2:05 = <b class="cjk">两点零五分</b>.</li>
          <li>📅 Ngày tháng: tháng trước, ngày sau: 15/3 = <b class="cjk">三月十五号</b> (văn viết dùng <b class="cjk">日</b> thay cho 号).</li></ul>`
        : `<ul class="g-points">
          <li>Tiếng Hàn có <b>2 hệ số</b>: <b>Hán-Hàn</b> (일, 이, 삼…) dùng cho tiền, số điện thoại, ngày tháng, phút; <b>thuần Hàn</b> (하나, 둘, 셋…) dùng đếm đồ vật, tuổi, giờ.</li>
          <li>10, 100, 1000, 10.000 không cần “một” phía trước: <b class="cjk">십, 백, 천, 만</b>. 15.000 = <b class="cjk">만 오천</b>.</li>
          <li>Tiếng Hàn đếm theo <b>vạn</b> (만): 50.000 = <b class="cjk">오만</b>, 120.000 = <b class="cjk">십이만</b>.</li>
          <li>Số điện thoại đọc từng chữ số, số 0 đọc là <b class="cjk">공</b>: 010 = <b class="cjk">공일공</b>.</li>
          <li>🕒 Giờ dùng <b>số thuần Hàn</b>, phút dùng <b>số Hán-Hàn</b>: 3:20 = <b class="cjk">세 시 이십 분</b>, 7:30 = <b class="cjk">일곱 시 반</b>.</li>
          <li>📅 Ngày tháng dùng số Hán-Hàn, tháng trước ngày sau: 15/3 = <b class="cjk">삼월 십오일</b>. Chú ý: tháng 6 = <b class="cjk">유월</b>, tháng 10 = <b class="cjk">시월</b>.</li></ul>
          <h3>🖐️ Số thuần Hàn</h3><div class="abc-grid">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30].map(ntile).join('')}</div>
          <p class="muted small">Trước danh từ, 하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네, 스물 → 스무: <b class="cjk">한 개</b> (1 cái), <b class="cjk">두 명</b> (2 người).</p>`}
      </details>
      <div class="rv-modes num-modes">${modes.map(m => `<button class="rv-mode${m.id === mode ? ' on' : ''}" data-m="${m.id}"><span class="rv-ic">${m.ic}</span><b>${m.name}</b><small>${m.sub}</small></button>`).join('')}</div>
      <div class="card" id="nq"></div>`;
    const start = () => {
      $$('.rv-mode').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      const m = modes.find(x => x.id === mode);
      runQuiz($('#nq'), () => { const seen = new Set(), out = []; let g = 0; while (out.length < 10 && g++ < 200) { const q = numQ(mode); if (!seen.has(q.answer)) { seen.add(q.answer); out.push(q); } } return out; },
        pct => { bumpDaily('drills'); if (pct >= 0.8) addXP(5, '🔢 Tai nghe số tốt lắm!'); else checkQuests(); }, `${m.ic} ${m.name}`);
    };
    $$('.rv-mode').forEach(b => b.onclick = () => { mode = b.dataset.m; start(); });
    start();
  }

  // ---------------- 📌 Bảng tra nhanh (trong Sổ tay ngữ pháp) ----------------
  // [từ, phiên âm, nghĩa/cách dùng, ví dụ, nghĩa ví dụ]
  const QUICK = {
    zh: [
      { ic: '🔢', name: 'Lượng từ hay dùng', note: 'Giữa số và danh từ luôn có lượng từ: 一<b>本</b>书 (một quyển sách). Không biết dùng gì thì dùng <b>个</b>.', rows: [
        ['个', 'gè', 'cái, người (dùng chung)', '一个人', 'một người'],
        ['本', 'běn', 'quyển (sách, vở)', '两本书', 'hai quyển sách'],
        ['杯', 'bēi', 'cốc, ly', '一杯茶', 'một cốc trà'],
        ['瓶', 'píng', 'chai', '一瓶水', 'một chai nước'],
        ['件', 'jiàn', 'chiếc (áo), việc', '一件衣服', 'một chiếc áo'],
        ['条', 'tiáo', 'vật dài: quần, váy, cá, đường', '一条裤子', 'một cái quần'],
        ['双', 'shuāng', 'đôi', '一双鞋', 'một đôi giày'],
        ['张', 'zhāng', 'tờ, tấm (vé, giấy, giường, bàn)', '两张票', 'hai tấm vé'],
        ['只', 'zhī', 'con (động vật nhỏ)', '一只猫', 'một con mèo'],
        ['辆', 'liàng', 'chiếc (xe)', '一辆车', 'một chiếc xe'],
        ['口', 'kǒu', 'người (đếm số người trong nhà)', '我家有四口人', 'nhà tôi có 4 người'],
        ['次', 'cì', 'lần', '去过一次', 'đã đi một lần']
      ] },
      { ic: '✨', name: 'Trợ từ nhỏ mà có võ', note: 'Những chữ nhỏ đứng sau động từ hoặc cuối câu, làm thay đổi ý nghĩa cả câu.', rows: [
        ['吗', 'ma', 'cuối câu → câu hỏi có/không', '你好吗？', 'Bạn khỏe không?'],
        ['呢', 'ne', 'còn … thì sao?', '你呢？', 'Còn bạn?'],
        ['吧', 'ba', 'nhé (rủ rê); chắc là', '我们走吧！', 'Mình đi thôi!'],
        ['了', 'le', 'đã xảy ra; có thay đổi', '我吃了。', 'Tôi ăn rồi.'],
        ['的', 'de', 'của; nối tính từ với danh từ', '我的朋友', 'bạn của tôi'],
        ['过', 'guo', 'đã từng', '我去过北京。', 'Tôi từng đến Bắc Kinh.'],
        ['在', 'zài', 'đang (trước động từ); ở', '我在吃饭。', 'Tôi đang ăn cơm.'],
        ['得', 'de', 'nối động từ với mức độ', '你说得很好。', 'Bạn nói rất giỏi.']
      ] },
      { ic: '❓', name: 'Từ để hỏi', note: 'Tiếng Trung giữ nguyên trật tự câu, chỉ thay từ để hỏi vào chỗ cần hỏi – giống tiếng Việt!', rows: [
        ['什么', 'shénme', 'gì, cái gì', '你叫什么？', 'Bạn tên gì?'],
        ['谁', 'shéi', 'ai', '他是谁？', 'Anh ấy là ai?'],
        ['哪儿', 'nǎr', 'ở đâu', '你去哪儿？', 'Bạn đi đâu?'],
        ['几', 'jǐ', 'mấy (số nhỏ)', '现在几点？', 'Bây giờ mấy giờ?'],
        ['多少', 'duōshao', 'bao nhiêu', '多少钱？', 'Bao nhiêu tiền?'],
        ['什么时候', 'shénme shíhou', 'khi nào', '你什么时候来？', 'Khi nào bạn đến?'],
        ['怎么', 'zěnme', 'thế nào, làm sao', '怎么走？', 'Đi thế nào?'],
        ['为什么', 'wèishénme', 'tại sao', '为什么不去？', 'Tại sao không đi?']
      ] }
    ],
    ko: [
      { ic: '🧩', name: 'Trợ từ (조사)', note: 'Trợ từ gắn ngay sau danh từ để cho biết vai trò của nó trong câu. Dạng đầu dùng khi danh từ <b>có patchim</b>, dạng sau khi <b>không có</b>.', rows: [
        ['은 / 는', 'eun / neun', 'chủ đề (còn … thì)', '저는 학생이에요.', 'Tôi là học sinh.'],
        ['이 / 가', 'i / ga', 'chủ ngữ', '이름이 뭐예요?', 'Tên bạn là gì?'],
        ['을 / 를', 'eul / reul', 'tân ngữ', '밥을 먹어요.', 'Tôi ăn cơm.'],
        ['에', 'e', 'đến, ở, vào lúc', '학교에 가요.', 'Tôi đi đến trường.'],
        ['에서', 'eseo', 'tại (nơi làm việc gì); từ', '집에서 공부해요.', 'Tôi học ở nhà.'],
        ['하고', 'hago', 'và, với', '친구하고 가요.', 'Tôi đi với bạn.'],
        ['도', 'do', 'cũng', '저도 좋아요.', 'Tôi cũng thích.'],
        ['(으)로', '(eu)ro', 'bằng; về hướng', '버스로 가요.', 'Tôi đi bằng xe buýt.'],
        ['의', 'ui (đọc “e”)', 'của', '친구의 집', 'nhà của bạn'],
        ['부터 … 까지', 'buteo … kkaji', 'từ … đến …', '아홉 시부터 다섯 시까지', 'từ 9 giờ đến 5 giờ'],
        ['한테', 'hante', 'cho (ai), với (ai)', '엄마한테 전화해요.', 'Tôi gọi điện cho mẹ.']
      ] },
      { ic: '🔚', name: 'Đuôi câu thường gặp', note: 'Động từ tiếng Hàn luôn đứng cuối câu, và phần đuôi cho biết thì, mức độ lịch sự, ý muốn…', rows: [
        ['-아요 / 어요', '-ayo / -eoyo', 'lịch sự thân mật (dùng nhiều nhất)', '가요. 먹어요.', 'Đi. Ăn.'],
        ['-ㅂ니다 / 습니다', '-mnida / -seumnida', 'trang trọng (tin tức, công việc)', '감사합니다.', 'Xin cảm ơn.'],
        ['-았어요 / 었어요', '-asseoyo / -eosseoyo', 'quá khứ: đã …', '먹었어요.', 'Tôi đã ăn.'],
        ['-(으)ㄹ 거예요', '-(eu)l geoyeyo', 'tương lai: sẽ …', '내일 갈 거예요.', 'Mai tôi sẽ đi.'],
        ['-고 싶어요', '-go sipeoyo', 'muốn …', '한국에 가고 싶어요.', 'Tôi muốn đi Hàn Quốc.'],
        ['-(으)세요', '-(eu)seyo', 'xin hãy … (lịch sự)', '앉으세요.', 'Mời ngồi.'],
        ['-(으)ㄹ 수 있어요', '-(eu)l su isseoyo', 'có thể …', '한국어를 할 수 있어요.', 'Tôi nói được tiếng Hàn.'],
        ['안 + động từ', 'an', 'không … (phủ định)', '안 가요.', 'Tôi không đi.'],
        ['-지 마세요', '-ji maseyo', 'đừng …', '가지 마세요.', 'Đừng đi.']
      ] },
      { ic: '❓', name: 'Từ để hỏi', note: 'Đặt từ để hỏi vào chỗ cần hỏi, giữ đuôi câu -아요/어요 và lên giọng ở cuối.', rows: [
        ['뭐', 'mwo', 'gì, cái gì', '이게 뭐예요?', 'Cái này là gì?'],
        ['누구', 'nugu', 'ai', '누구예요?', 'Ai vậy?'],
        ['어디', 'eodi', 'ở đâu', '화장실이 어디예요?', 'Nhà vệ sinh ở đâu?'],
        ['언제', 'eonje', 'khi nào', '언제 와요?', 'Khi nào bạn đến?'],
        ['몇', 'myeot', 'mấy', '몇 시예요?', 'Mấy giờ rồi?'],
        ['얼마', 'eolma', 'bao nhiêu (tiền)', '얼마예요?', 'Bao nhiêu tiền?'],
        ['어떻게', 'eotteoke', 'thế nào, bằng cách nào', '어떻게 가요?', 'Đi thế nào?'],
        ['왜', 'wae', 'tại sao', '왜 안 와요?', 'Tại sao không đến?']
      ] }
    ]
  };
  const quickHTML = () => QUICK[L.id].map((g, i) => `
    <details class="card quick"${i === 0 ? ' open' : ''}>
      <summary><b>${g.ic} ${g.name}</b> <span class="muted small">(${g.rows.length})</span></summary>
      <p class="small muted">${g.note}</p>
      <table class="vlist qtable">${g.rows.map(r => `<tr><td><b class="cjk vw">${esc(r[0])}</b><div class="ipa">${esc(r[1])}</div></td><td>${esc(r[2])}</td>
        <td><span class="cjk">${esc(r[3])}</span><div class="small muted">${esc(r[4])}</div></td><td style="text-align:right"><button class="mini" data-say="${esc(r[3])}">🔊</button></td></tr>`).join('')}</table>
    </details>`).join('');

  // ---------------- 📐 Sổ tay ngữ pháp ----------------
  function renderGrammar() {
    const list = orderedTopics();
    const items = list.filter(t => (t.grammar || []).length);
    const strip = h => fold(h.replace(/<[^>]+>/g, ' '));
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">📐</span><div><h1>Sổ tay ngữ pháp</h1><div class="muted">${L.flag} Toàn bộ ghi chú ngữ pháp của ${items.length} chủ đề – xem lại nhanh trước khi học bài mới.</div></div></div>
      <h2 class="section-title">📌 Bảng tra nhanh</h2>
      ${quickHTML()}
      <h2 class="section-title">📚 Ghi chú theo chủ đề</h2>
      <div class="pb-search card"><input id="gQ" type="search" placeholder="Tìm mẫu câu, ví dụ: phủ định, câu hỏi, ${L.id === 'zh' ? '了, 吗, 的' : '이에요, 있어요, 주세요'}…" autocomplete="off"></div>
      <div id="gList">${items.map(t => `
        <section class="card gram-card" data-id="${t.id}">
          <h3>${t.icon} ${esc(t.name)} <a class="small" href="${href('topic/' + t.id + '/read')}">Mở bài đọc →</a></h3>
          <ul class="g-points">${t.grammar.map((g, k) => `<li data-k="${k}">${g}</li>`).join('')}</ul>
        </section>`).join('')}</div>
      <p class="muted center" id="gNone" hidden>Không tìm thấy ghi chú nào phù hợp.</p>`;
    const idx = items.map(t => ({ t, lines: t.grammar.map(g => strip(g) + ' ' + fold(t.name)), raw: t.grammar.map(g => g.replace(/<[^>]+>/g, ' ')) }));
    $('#gQ').oninput = e => {
      const q = e.target.value.trim(), fq = fold(q), words = fq.split(' ').filter(Boolean), nat = hasNative(q);
      let any = false;
      idx.forEach(({ t, lines, raw }) => {
        const sec = $(`.gram-card[data-id="${t.id}"]`);
        let n = 0;
        lines.forEach((l, k) => { const ok = !q || (nat ? raw[k].includes(q) : words.every(w => l.includes(w))); $(`li[data-k="${k}"]`, sec).hidden = !ok; if (ok) n++; });
        sec.hidden = !n; if (n) any = true;
      });
      $('#gNone').hidden = any;
    };
  }

  // ---------------- 🏅 Huy hiệu ----------------
  // per: true = tính riêng cho từng thứ tiếng. val() trả về tiến độ hiện tại, so với need.
  const knownCount = () => L.topics.flatMap(t => t.vocab).filter(isKnown).length;
  const doneTopicCount = () => L.topics.filter(t => topicPct(t.id) === 1).length;
  const skillCount = sk => L.topics.filter(t => skillDone(t.id, sk)).length;
  const goalDays = () => Object.values(S.days).filter(x => x >= S.goal).length;
  const longMemory = () => srsKeys().filter(k => (S.srs[k].step || 0) >= 3).length;
  const BADGES = [
    { id: 'first', ic: '🌱', name: 'Khởi đầu', desc: 'Kiếm được điểm XP đầu tiên', val: () => S.xp, need: 1 },
    { id: 'basics', per: true, ic: '🔤', name: 'Biết đọc chữ', desc: () => L.id === 'zh' ? 'Đạt 70% bài kiểm tra pinyin' : 'Đạt 70% bài kiểm tra Hangul', val: () => (bp().quiz || 0) >= 0.7 ? 1 : 0, need: 1 },
    { id: 'streak3', ic: '🔥', name: 'Giữ lửa', desc: 'Học 3 ngày liên tiếp', val: () => S.bestStreak, need: 3 },
    { id: 'streak7', ic: '🔥', name: 'Một tuần chăm chỉ', desc: 'Học 7 ngày liên tiếp', val: () => S.bestStreak, need: 7 },
    { id: 'streak30', ic: '🏅', name: 'Thói quen thép', desc: 'Học 30 ngày liên tiếp', val: () => S.bestStreak, need: 30 },
    { id: 'goal7', ic: '🎯', name: 'Đúng mục tiêu', desc: 'Đạt mục tiêu ngày 7 lần', val: goalDays, need: 7 },
    { id: 'w50', per: true, ic: '📚', name: '50 từ đầu tiên', desc: 'Thuộc 50 từ', val: knownCount, need: 50 },
    { id: 'w150', per: true, ic: '📖', name: 'Vốn từ khá', desc: 'Thuộc 150 từ', val: knownCount, need: 150 },
    { id: 'wall', per: true, ic: '🧠', name: 'Từ điển sống', desc: () => `Thuộc toàn bộ ${L.topics.flatMap(t => t.vocab).length} từ`, val: knownCount, need: () => L.topics.flatMap(t => t.vocab).length },
    { id: 't1', per: true, ic: '✅', name: 'Chủ đề đầu tiên', desc: 'Hoàn thành đủ 5 kỹ năng của 1 chủ đề', val: doneTopicCount, need: 1 },
    { id: 't5', per: true, ic: '🏆', name: 'Năm chủ đề', desc: 'Hoàn thành 5 chủ đề', val: doneTopicCount, need: 5 },
    { id: 'tall', per: true, ic: '👑', name: 'Tốt nghiệp sơ cấp', desc: () => `Hoàn thành cả ${L.topics.length} chủ đề`, val: doneTopicCount, need: () => L.topics.length },
    { id: 'speak5', per: true, ic: '🗣️', name: 'Mạnh dạn nói', desc: 'Xong phần Nói ở 5 chủ đề', val: () => skillCount('speak'), need: 5 },
    { id: 'write5', per: true, ic: '✍️', name: 'Chăm viết', desc: 'Xong phần Viết ở 5 chủ đề', val: () => skillCount('write'), need: 5 },
    { id: 'mem20', per: true, ic: '💎', name: 'Trí nhớ dài hạn', desc: '20 từ nhớ được ít nhất 3 tuần (ôn tập ngắt quãng)', val: longMemory, need: 20 },
    { id: 'exam80', per: true, ic: '🎓', name: 'Vượt qua kiểm tra', desc: 'Đạt 80% bài kiểm tra tổng hợp', val: () => (S.exams[L.id] || []).some(h => h.pct >= 0.8) ? 1 : 0, need: 1 },
    { id: 'xp1000', ic: '⭐', name: 'Nghìn sao', desc: 'Đạt 1000 XP', val: () => S.xp, need: 1000 }
  ];
  const bKey = b => b.per ? L.id + ':' + b.id : b.id;
  const bNeed = b => typeof b.need === 'function' ? b.need() : b.need;
  const bDesc = b => typeof b.desc === 'function' ? b.desc() : b.desc;
  let badgeTimer;
  function checkBadges() {
    const fresh = BADGES.filter(b => !S.badges[bKey(b)] && b.val() >= bNeed(b));
    if (!fresh.length) return;
    fresh.forEach(b => { S.badges[bKey(b)] = ymd(new Date()); });
    save();
    clearTimeout(badgeTimer);
    badgeTimer = setTimeout(() => toast(`🏅 Huy hiệu mới: ${fresh[0].ic} ${fresh[0].name}${fresh.length > 1 ? ` (+${fresh.length - 1})` : ''}`, 3200), 1700);
  }

  // ---------------- 📊 Tiến độ của tôi ----------------
  // Một tông nâu cho lịch học. Nền sáng: càng nhiều XP càng đậm; nền tối: càng nhiều XP càng sáng.
  const heatColors = () => isDark() ? ['#352a21', '#5e4228', '#8f5f33', '#c48a50', '#f0c48e'] : ['#eee3d2', '#e2c9a6', '#c99a65', '#a26b39', '#6f4520'];
  function heatLevel(xp) { return !xp ? 0 : xp < S.goal / 2 ? 1 : xp < S.goal ? 2 : xp < S.goal * 2 ? 3 : 4; }
  function renderStats() {
    if (srsMigrate()) save();
    const days = S.days, today = new Date();
    // 12 tuần, cột = tuần (Thứ Hai → Chủ Nhật)
    const start = new Date(today); start.setDate(start.getDate() - ((today.getDay() + 6) % 7) - 7 * 11);
    const cells = [];
    for (let k = 0; k < 84; k++) { const d = new Date(start); d.setDate(start.getDate() + k); cells.push(d); }
    const studied = Object.keys(days).filter(k => days[k] > 0);
    const last84 = cells.filter(d => d <= today).map(d => days[ymd(d)] || 0);
    const xp84 = last84.reduce((a, b) => a + b, 0), act84 = last84.filter(Boolean).length;
    const fmt = d => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
    const vocab = L.topics.flatMap(t => t.vocab);
    const known = knownCount();
    const STEPS = [['Mới học', 'ôn lại sau 1 ngày'], ['1–3 ngày', ''], ['1 tuần', ''], ['3 tuần', ''], ['2 tháng', ''], ['4 tháng+', '']];
    const dist = STEPS.map(() => 0); srsKeys().forEach(k => dist[Math.min(5, S.srs[k].step || 0)]++);
    const maxD = Math.max(1, ...dist);
    const HEAT = heatColors();
    const tile = (ic, v, l) => `<div class="st-tile"><div class="st-ic">${ic}</div><div class="st-v">${v}</div><div class="st-l">${l}</div></div>`;
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">📊</span><div><h1>Tiến độ của tôi</h1><div class="muted">${L.flag} ${esc(L.name)} · XP và chuỗi ngày tính chung cho cả hai thứ tiếng</div></div></div>
      <div class="st-tiles">
        ${tile('⭐', S.xp, 'Tổng XP')}
        ${tile('🔥', shownStreak(), 'Chuỗi hiện tại')}
        ${tile('🏅', S.bestStreak, 'Chuỗi dài nhất')}
        ${tile('📅', studied.length, 'Ngày đã học')}
        ${tile('📚', `${known}<small>/${vocab.length}</small>`, 'Từ đã thuộc')}
        ${tile('✅', `${doneTopicCount()}<small>/${L.topics.length}</small>`, 'Chủ đề xong')}
      </div>

      <section class="card">
        <h3>🗓️ Lịch học 12 tuần</h3>
        <p class="muted small">${act84 ? `Bạn đã học <b>${act84}</b> ngày, được <b>${xp84}</b> XP trong 12 tuần qua.` : 'Chưa có ngày học nào trong 12 tuần qua — bắt đầu hôm nay nhé!'} Chạm vào một ô để xem chi tiết.</p>
        <div class="heat-wrap">
          <div class="heat-days"><span>T2</span><span></span><span>T4</span><span></span><span>T6</span><span></span><span>CN</span></div>
          <div class="heat" role="grid" aria-label="Lịch học 12 tuần">${cells.map(d => {
            const k = ymd(d), xp = days[k] || 0, fut = d > today;
            const lbl = `${fmt(d)}: ${fut ? 'chưa tới' : xp ? xp + ' XP' : 'không học'}`;
            return `<button class="hc${fut ? ' fut' : ''}${k === ymd(today) ? ' today' : ''}" style="background:${fut ? 'transparent' : HEAT[heatLevel(xp)]}" data-l="${lbl}" title="${lbl}" aria-label="${lbl}"${fut ? ' disabled' : ''}></button>`;
          }).join('')}</div>
        </div>
        <div class="heat-foot"><span id="heatRead" class="small">Hôm nay: ${todayXP()} XP</span>
          <span class="heat-legend small">Ít ${HEAT.map((c, i) => `<i style="background:${c}" title="${['Không học', 'Dưới nửa mục tiêu', 'Gần đạt mục tiêu', 'Đạt mục tiêu', 'Gấp đôi mục tiêu'][i]}"></i>`).join('')} Nhiều</span></div>
      </section>

      <section class="card">
        <h3>🧠 Độ bền trí nhớ</h3>
        <p class="muted small">${srsKeys().length ? `${srsKeys().length} từ đang trong lịch ôn. Cột càng về bên phải thì càng nhớ lâu.` : 'Chưa có từ nào trong lịch ôn. Lật thẻ ở phần 📚 Từ vựng để bắt đầu.'}</p>
        <div class="mem-bars">${STEPS.map((s, i) => `<div class="mem-row"><span class="mem-l">${s[0]}</span><span class="mem-track"><i style="width:${dist[i] / maxD * 100}%;background:${HEAT[Math.min(4, i)] === HEAT[0] ? HEAT[1] : HEAT[Math.min(4, i)]}"></i></span><b class="mem-n">${dist[i]}</b></div>`).join('')}</div>
        ${srsDue().length ? `<div class="row"><a class="btn primary small" href="${href('srs')}">🧠 Ôn ${srsDue().length} từ đến hạn</a></div>` : ''}
      </section>

      <section class="card">
        <h3>🏅 Huy hiệu <span class="muted small">${BADGES.filter(b => S.badges[bKey(b)]).length}/${BADGES.length}</span></h3>
        <div class="badges">${BADGES.map(b => {
          const got = S.badges[bKey(b)], v = Math.min(b.val(), bNeed(b));
          return `<div class="badge${got ? ' got' : ''}" title="${esc(bDesc(b))}"><div class="b-ic">${b.ic}</div><b>${esc(b.name)}</b><small>${esc(bDesc(b))}</small>
            ${got ? `<small class="b-date">✓ ${got.split('-').reverse().slice(0, 2).join('/')}</small>` : bNeed(b) > 1 ? `<div class="bar thin"><i style="width:${v / bNeed(b) * 100}%"></i></div><small>${v}/${bNeed(b)}</small>` : ''}</div>`;
        }).join('')}</div>
      </section>

      <section class="card">
        <h3>📚 Từ đã thuộc theo chủ đề</h3>
        <div class="tp-list">${orderedTopics().map(t => {
          const k = t.vocab.filter(isKnown).length;
          return `<a class="tp-row" href="${href('topic/' + t.id)}"><span class="tp-ic">${t.icon}</span><span class="tp-name">${esc(t.name)}</span>
            <span class="tp-dots">${SKILLS.map(s => `<i class="${skillDone(t.id, s.id) ? 'on' : ''}" title="${s.name}"></i>`).join('')}</span>
            <span class="tp-bar"><i style="width:${k / t.vocab.length * 100}%"></i></span><span class="tp-n">${k}/${t.vocab.length}</span></a>`;
        }).join('')}</div>
        <p class="muted small">Chấm tròn = 5 kỹ năng (Từ vựng · Nghe · Nói · Đọc · Viết). <a href="${href('words')}">📒 Xem kho từ vựng →</a></p>
      </section>`;
    $$('.hc').forEach(c => c.onclick = () => { $('#heatRead').textContent = c.dataset.l; $$('.hc.sel').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); });
  }

  // ---------------- 📒 Kho từ vựng ----------------
  function renderWords() {
    const ss = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k) || ''; sessionStorage.setItem(k, v); } catch (e) { return ''; } };
    let filter = ss('wF') || 'all', q = '';
    const all = orderedTopics().flatMap(t => t.vocab.map(w => ({ w, t })));
    const status = w => isKnown(w) ? 'known' : isHalf(w) ? 'half' : S.srs[wkey(w)] ? 'seen' : 'new';
    const FILTERS = [['all', 'Tất cả'], ['known', '✅ Đã thuộc'], ['half', '🤔 Mang máng'], ['new', '🆕 Chưa học']];
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">📒</span><div><h1>Kho từ vựng</h1><div class="muted">${L.flag} ${all.length} từ trong ${L.topics.length} chủ đề · chạm 🔊 để nghe</div></div></div>
      <div class="pb-search card"><input id="wQ" type="search" placeholder="Tìm từ: tiếng Việt, ${L.id === 'zh' ? 'pinyin hoặc chữ Hán' : 'phiên âm hoặc chữ Hàn'}…" autocomplete="off"></div>
      <div class="pb-topics" id="wF">${FILTERS.map(([k, n]) => `<button class="chip${k === filter ? ' on' : ''}" data-f="${k}">${n} <small>${k === 'all' ? all.length : all.filter(x => k === 'new' ? ['new', 'seen'].includes(status(x.w)) : status(x.w) === k).length}</small></button>`).join('')}</div>
      <div id="wList"></div>`;
    function show() {
      const fq = fold(q), words = fq.split(' ').filter(Boolean), nat = hasNative(q);
      const rows = all.filter(({ w }) => {
        const st = status(w);
        if (filter === 'known' && st !== 'known') return false;
        if (filter === 'half' && st !== 'half') return false;
        if (filter === 'new' && !(st === 'new' || st === 'seen')) return false;
        if (!q.trim()) return true;
        return nat ? w.w.includes(q.trim()) : words.every(x => fold(w.vi + ' ' + w.p).includes(x));
      });
      const groups = [];
      rows.forEach(r => { const g = groups[groups.length - 1]; if (g && g.t === r.t) g.items.push(r.w); else groups.push({ t: r.t, items: [r.w] }); });
      $('#wList').innerHTML = groups.length ? groups.map(g => `
        <section class="card wgroup"><h3><a href="${href('topic/' + g.t.id)}">${g.t.icon} ${esc(g.t.name)}</a></h3>
        <table class="vlist">${g.items.map(w => { const st = status(w); return `
          <tr><td><span class="cjk vw">${esc(w.w)}</span> ${st === 'known' ? '<span class="known-mark" title="Đã thuộc">✓</span>' : st === 'half' ? '<span class="half-mark" title="Nhớ mang máng">🤔</span>' : ''}<div class="ipa">${esc(w.p)}</div></td>
          <td>${esc(w.vi)}</td><td style="text-align:right"><button class="mini" data-say="${esc(w.w)}">🔊</button></td></tr>`; }).join('')}</table></section>`).join('')
        : `<div class="card center muted">${filter === 'known' ? 'Chưa có từ nào đã thuộc. Lật thẻ và bấm “✅ Đã thuộc” nhé!' : filter === 'half' ? 'Không có từ nào đang nhớ mang máng.' : 'Không tìm thấy từ nào.'}</div>`;
    }
    $$('#wF .chip').forEach(b => b.onclick = () => { filter = b.dataset.f; ss('wF', filter); $$('#wF .chip').forEach(x => x.classList.toggle('on', x === b)); show(); });
    let tm; $('#wQ').oninput = e => { q = e.target.value; clearTimeout(tm); tm = setTimeout(show, 120); };
    show();
  }

  // ---------------- 🎓 Kiểm tra tổng hợp ----------------
  const EXAM_SCOPES = [
    { id: 'seen', name: '📖 Chủ đề đã học', pick: () => L.topics.filter(t => S.topics[tkey(t.id)]) },
    { id: 'base', name: '🌱 Giao tiếp cơ bản', pick: () => L.topics.filter(t => !t.group) },
    { id: 'trip', name: '✈️ Du lịch', pick: () => tripTopics() },
    { id: 'life', name: '🧳 Cuộc sống & bạn bè', pick: () => L.topics.filter(t => t.group === 'more' || t.group === 'social') },
    { id: 'all', name: '🌏 Tất cả', pick: () => L.topics }
  ];
  function examQuestions(topics) {
    const words = topics.flatMap(t => t.vocab), phrases = topics.flatMap(t => t.phrases);
    const allW = L.topics.flatMap(t => t.vocab), allP = L.topics.flatMap(t => t.phrases);
    const ex = x => ({ w: x.w, p: x.p, vi: x.vi });
    const ws = sample(words, 12), ps = sample(phrases, 8);
    const q = [];
    ws.slice(0, 5).forEach(w => q.push({ type: 'mcq', part: '🎧 Nghe', prompt: 'Nghe và chọn nghĩa đúng', audio: w.w, options: wordOpts(w, allW, 'vi'), correct: w.vi, reveal: `<span class="cjk">${esc(w.w)}</span> · ${esc(w.p)}`, ex: ex(w) }));
    ps.slice(0, 4).forEach(p => q.push({ type: 'mcq', part: '🎧 Nghe', prompt: 'Nghe câu và chọn nghĩa đúng', audio: p.w, options: wordOpts(p, allP, 'vi'), correct: p.vi, reveal: `<span class="cjk">${esc(disp(p.w))}</span>`, ex: ex(p) }));
    ws.slice(5, 9).forEach(w => q.push({ type: 'mcq', part: '📖 Đọc', prompt: 'Từ này nghĩa là gì?', text: w.w, textCjk: true, options: wordOpts(w, allW, 'vi'), correct: w.vi, sayAfter: w.w, reveal: esc(w.p), ex: ex(w) }));
    ws.slice(9, 12).forEach(w => q.push({ type: 'mcq', part: '📖 Đọc', prompt: `“${esc(w.vi)}” là:`, cjk: true, options: wordOpts(w, allW, 'w'), correct: w.w, sayAfter: w.w, reveal: esc(w.p), ex: ex(w) }));
    ps.slice(4, 8).forEach(p => q.push(Object.assign(orderQ(p), { part: '✍️ Viết', ex: ex(p) })));
    return q.map((x, k) => Object.assign(x, { prompt: `<span class="ex-part">${x.part}</span> ${x.prompt}` }));
  }
  function renderExam() {
    const hist = (S.exams[L.id] = S.exams[L.id] || []);
    const best = hist.length ? Math.max(...hist.map(h => h.pct)) : null;
    let scope = EXAM_SCOPES[0].pick().length >= 3 ? 'seen' : 'base';
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🎓</span><div><h1>Kiểm tra tổng hợp</h1><div class="muted">${L.flag} 20 câu: 9 nghe · 7 đọc · 4 viết. Đạt <b>80%</b> là bạn đã nắm chắc phần này!</div></div></div>
      <div class="card" id="exBox">
        <h3>Chọn phạm vi kiểm tra</h3>
        <div class="pb-sug" id="exScope">${EXAM_SCOPES.map(sc => { const n = sc.pick().length; return `<button class="chip${sc.id === scope ? ' on' : ''}" data-s="${sc.id}"${n ? '' : ' disabled'}>${sc.name} <small>${n} chủ đề</small></button>`; }).join('')}</div>
        <p class="muted small">💡 Không có giới hạn thời gian, nhưng đồng hồ sẽ đếm để bạn biết mình tiến bộ thế nào.</p>
        <button class="btn primary" id="exGo">▶ Bắt đầu kiểm tra</button>
      </div>
      <section class="card">
        <h3>📈 Lịch sử ${best != null ? `<span class="muted small">· cao nhất ${Math.round(best * 100)}%</span>` : ''}</h3>
        ${hist.length ? `<table class="vlist ex-hist">${hist.slice(-10).reverse().map(h => `<tr><td>${h.date.split('-').reverse().join('/')}</td><td>${esc(h.scope)}</td><td>${Math.floor(h.sec / 60)}:${pad(h.sec % 60)}</td><td style="text-align:right"><b class="${h.pct >= 0.8 ? 'ok' : ''}">${Math.round(h.pct * 100)}%</b></td></tr>`).join('')}</table>` : '<p class="muted">Bạn chưa làm bài kiểm tra nào.</p>'}
      </section>`;
    $$('#exScope .chip').forEach(b => b.onclick = () => { scope = b.dataset.s; $$('#exScope .chip').forEach(x => x.classList.toggle('on', x === b)); });
    $('#exGo').onclick = () => {
      const sc = EXAM_SCOPES.find(x => x.id === scope), topics = sc.pick();
      const t0 = Date.now(), box = $('#exBox');
      const timer = document.createElement('div'); timer.className = 'ex-timer'; timer.textContent = '⏱ 0:00';
      box.before(timer);
      const tick = setInterval(() => { if (!document.body.contains(timer)) return clearInterval(tick); const s = Math.round((Date.now() - t0) / 1000); timer.textContent = `⏱ ${Math.floor(s / 60)}:${pad(s % 60)}`; }, 1000);
      runQuiz(box, () => examQuestions(topics), (pct, after, wrong) => {
        clearInterval(tick);
        const sec = Math.round((Date.now() - t0) / 1000);
        daily().drills++;
        hist.push({ date: ymd(new Date()), t: Date.now(), pct, sec, scope: sc.name.replace(/^\S+\s/, '') }); if (hist.length > 30) hist.shift();
        save();
        if (pct >= 0.8) addXP(10, '🎓 Đạt bài kiểm tra!'); else checkBadges();
        timer.textContent = `⏱ ${Math.floor(sec / 60)}:${pad(sec % 60)} · ${pct >= 0.8 ? '🎓 Đạt!' : 'Chưa đạt 80% – ôn thêm nhé'}`;
        const qa = $('#qAgain', box); if (qa) qa.hidden = true; // làm lại = bài mới (để tính giờ đúng)
        after.innerHTML = `<button class="btn primary" id="exBack">🔁 Làm bài mới · xem lịch sử</button>`;
        $('#exBack').onclick = renderExam;
        if (wrong.length) {
          const sec2 = document.createElement('div');
          sec2.className = 'ex-wrong';
          sec2.innerHTML = `<h3>📝 Xem lại ${wrong.length} câu sai</h3><table class="vlist">${wrong.map(q => `<tr><td><span class="cjk vw">${esc(disp(q.ex.w))}</span><div class="ipa">${esc(q.ex.p)}</div></td><td>${esc(q.ex.vi)}</td><td style="text-align:right"><button class="mini" data-say="${esc(q.ex.w)}">🔊</button></td></tr>`).join('')}</table>`;
          box.appendChild(sec2);
        }
      }, sc.name);
    };
  }

  // ---------------- 🎯 Nhiệm vụ hôm nay ----------------
  function daily() {
    const t = ymd(new Date());
    if (!S.daily || S.daily.date !== t) S.daily = { date: t, words: 0, skills: 0, drills: 0, bonus: false, dueStart: srsDue().length };
    return S.daily;
  }
  const bumpDaily = k => { daily()[k]++; save(); };
  function quests() {
    const d = daily(), next = orderedTopics().find(t => topicPct(t.id) < 1) || L.topics[0];
    const due = srsDue().length;
    const q = [
      { ic: '📚', name: 'Thuộc 5 từ mới', done: d.words >= 5, prog: `${Math.min(d.words, 5)}/5`, href: href('topic/' + next.id + '/vocab') },
      { ic: '✅', name: 'Hoàn thành 1 kỹ năng của chủ đề', done: d.skills >= 1, prog: `${Math.min(d.skills, 1)}/1`, href: href('topic/' + next.id) }
    ];
    if (d.dueStart > 0) q.push({ ic: '🧠', name: 'Ôn hết từ đến hạn', done: due === 0, prog: due ? `còn ${due}` : 'xong', href: href('srs') });
    else q.push({ ic: '🏋️', name: 'Làm 1 bài luyện tập (trò chơi, luyện tai, Hán Việt, nghe số…)', done: d.drills >= 1, prog: `${Math.min(d.drills, 1)}/1`, href: href('ear') });
    q.push({ ic: '🎯', name: `Đạt mục tiêu ${S.goal} XP`, done: todayXP() >= S.goal, prog: `${Math.min(todayXP(), S.goal)}/${S.goal}` });
    return q;
  }
  let questTimer;
  function checkQuests() {
    const d = daily();
    if (d.bonus || !quests().every(q => q.done)) return;
    d.bonus = true; save();
    clearTimeout(questTimer);
    questTimer = setTimeout(() => addXP(10, '🎁 Xong cả 4 nhiệm vụ hôm nay!'), 1900);
  }
  function questCard() {
    const q = quests(), n = q.filter(x => x.done).length;
    return `<section class="card quest-card${n === q.length ? ' all' : ''}">
      <div class="quest-head"><b>🎯 Nhiệm vụ hôm nay</b><span class="pill">${n}/${q.length}</span></div>
      <ul class="quests">${q.map(x => `<li class="${x.done ? 'done' : ''}">
        ${x.href && !x.done ? `<a href="${x.href}">` : '<span>'}<span class="q-ic">${x.done ? '✔' : x.ic}</span><span class="q-name">${esc(x.name)}</span><span class="q-prog">${x.prog}</span>${x.href && !x.done ? '</a>' : '</span>'}
      </li>`).join('')}</ul>
      <p class="muted small">${n === q.length ? (daily().bonus ? '🎁 Tuyệt vời! Bạn đã nhận +10 XP thưởng hôm nay.' : '🎁 Đang cộng +10 XP thưởng…') : 'Xong cả 4 nhiệm vụ được thưởng <b>+10 XP</b>.'}</p>
    </section>`;
  }

  // ---------------- 👂 Luyện tai ----------------
  // Tiếng Trung: nghe từ thật, chọn pinyin đúng thanh điệu. Tiếng Hàn: phân biệt phụ âm thường/bật hơi/căng, ㅓ/ㅗ, n/ng/m cuối.
  const TONE_V = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
  const MARK = {}; Object.entries(TONE_V).forEach(([b, s]) => [...s].forEach((c, k) => { MARK[c] = [b, k]; MARK[c.toUpperCase()] = [b.toUpperCase(), k]; }));
  function toneVariants(p) {
    const ch = [...p], pos = ch.map((c, i) => MARK[c] ? i : -1).filter(i => i >= 0), out = new Set();
    pos.forEach(i => { const [b, t] = MARK[ch[i]]; const set = TONE_V[b.toLowerCase()]; for (let k = 0; k < 4; k++) if (k !== t) { const c2 = ch.slice(); const m = set[k]; c2[i] = b === b.toUpperCase() && b !== b.toLowerCase() ? m.toUpperCase() : m; out.add(c2.join('')); } });
    out.delete(p);
    return [...out];
  }
  const tones = p => [...p].filter(c => MARK[c]).map(c => MARK[c][1] + 1);
  const KO_L = [[0, 1, 15], [3, 4, 16], [7, 8, 17], [12, 13, 14], [9, 10]], KO_V = [[4, 8], [18, 13], [6, 12]], KO_T = [[4, 21, 16]];
  function hangulVariants(w) {
    const ch = [...w], out = new Set();
    ch.forEach((c, i) => {
      const code = c.charCodeAt(0) - 0xAC00; if (code < 0 || code > 11171) return;
      const l = Math.floor(code / 588), v = Math.floor(code % 588 / 28), t = code % 28;
      const put = (L2, V2, T2) => { const c2 = ch.slice(); c2[i] = compose(L2, V2, T2); out.add(c2.join('')); };
      KO_L.forEach(g => { if (g.includes(l)) g.forEach(x => x !== l && put(x, v, t)); });
      KO_V.forEach(g => { if (g.includes(v)) g.forEach(x => x !== v && put(l, x, t)); });
      KO_T.forEach(g => { if (g.includes(t)) g.forEach(x => x !== t && put(l, v, x)); });
    });
    out.delete(w);
    return [...out];
  }
  function earQuestions() {
    const words = uniq(L.topics.flatMap(t => t.vocab).map(w => w.w)).map(w => L.topics.flatMap(t => t.vocab).find(x => x.w === w));
    if (L.id === 'zh') {
      const ok = words.filter(w => { const t = tones(w.p); return t.length >= 1 && t.length <= 3 && !t.some((x, i) => x === 3 && t[i + 1] === 3) && !/\s/.test(w.w); });
      return sample(ok, 10).map(w => ({ type: 'mcq', prompt: '👂 Nghe và chọn pinyin <b>đúng thanh điệu</b>', audio: w.w, options: shuffle([w.p, ...sample(toneVariants(w.p), 3)]), correct: w.p, reveal: `<span class="cjk">${esc(w.w)}</span> = ${esc(w.vi)}`, sayAfter: w.w, ex: w }));
    }
    const ok = words.filter(w => !/\s/.test(w.w) && [...w.w].length <= 4 && hangulVariants(w.w).length >= 3);
    return sample(ok, 10).map(w => ({ type: 'mcq', prompt: '👂 Nghe và chọn <b>cách viết đúng</b>', audio: w.w, cjk: true, options: shuffle([w.w, ...sample(hangulVariants(w.w), 3)]), correct: w.w, reveal: `${esc(w.p)} = ${esc(w.vi)}`, sayAfter: w.w, ex: w }));
  }
  function renderEar() {
    const zh = L.id === 'zh';
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">👂</span><div><h1>Luyện tai</h1><div class="muted">${L.flag} ${zh ? 'Phân biệt 4 thanh điệu qua từ thật – điểm khó nhất của tiếng Trung.' : 'Phân biệt những âm người Việt hay nghe nhầm.'}</div></div></div>
      <section class="card">
        ${zh ? `<p>Mỗi câu: nghe một từ, chọn pinyin có <b>dấu thanh</b> đúng. Các đáp án chỉ khác nhau ở thanh điệu.</p>
          <ul class="g-points"><li><b>ā</b> thanh 1: cao, ngang · <b>á</b> thanh 2: đi lên (như dấu sắc) · <b>ǎ</b> thanh 3: xuống rồi lên (như dấu hỏi) · <b>à</b> thanh 4: rơi mạnh (như dấu huyền nhưng dứt khoát).</li>
          <li>Chưa chắc? Ôn lại ở <a href="${href('basics')}">🎵 Pinyin & 4 thanh điệu</a>.</li></ul>`
        : `<p>Mỗi câu: nghe một từ, chọn cách viết đúng. Các đáp án khác nhau ở một âm dễ nhầm:</p>
          <ul class="g-points"><li>Phụ âm <b>thường – bật hơi – căng</b>: ㄱ/ㅋ/ㄲ, ㄷ/ㅌ/ㄸ, ㅂ/ㅍ/ㅃ, ㅈ/ㅊ/ㅉ, ㅅ/ㅆ.</li>
          <li>Nguyên âm <b>ㅓ (ơ) / ㅗ (ô)</b>, <b>ㅡ (ư) / ㅜ (u)</b>, <b>ㅕ / ㅛ</b>.</li>
          <li>Âm cuối <b>ㄴ (n) / ㅇ (ng) / ㅁ (m)</b>.</li></ul>`}
      </section>
      <div class="card" id="earBox"><button class="btn primary" id="earGo">▶ Bắt đầu (10 câu)</button></div>`;
    $('#earGo').onclick = () => runQuiz($('#earBox'), earQuestions, (pct, after, wrong) => {
      bumpDaily('drills');
      if (pct >= 0.8) addXP(5, '👂 Tai thính quá!'); else checkQuests();
      if (wrong.length) after.insertAdjacentHTML('afterend', `<div class="ex-wrong"><h3>📝 Nghe lại ${wrong.length} từ sai</h3><table class="vlist">${wrong.map(q => `<tr><td><span class="cjk vw">${esc(q.ex.w)}</span><div class="ipa">${esc(q.ex.p)}</div></td><td>${esc(q.ex.vi)}</td><td style="text-align:right"><button class="mini" data-say="${esc(q.ex.w)}">🔊</button><button class="mini" data-say="${esc(q.ex.w)}" data-slow="1">🐢</button></td></tr>`).join('')}</table></div>`);
    }, '👂 Luyện tai');
  }

  // ---------------- 🔗 Mẹo Hán Việt ----------------
  function hvRows() {
    const H = window.HANVIET[L.id], zh = L.id === 'zh';
    const map = (r, trap) => zh ? { w: r[0], p: r[1], han: '', hv: r[2], vi: r[3], trap } : { w: r[0], p: r[1], han: r[2], hv: r[3], vi: r[4], trap };
    return [...H.words.map(r => map(r, false)), ...H.traps.map(r => map(r, true))];
  }
  const hvShort = s => s.split(/\s*[(;]/)[0].trim();
  function hvQuestions() {
    const all = hvRows();
    return sample(all, 10).map((x, k) => {
      const reveal = `<span class="cjk">${esc(x.w)}</span>${x.han ? ` <span class="cjk">${esc(x.han.replace('-', ''))}</span>` : ''} · Hán Việt <b>${esc(x.hv)}</b> = ${esc(x.vi)}`;
      const pick = (val, f) => shuffle([val, ...shuffle(uniq(all.map(f))).filter(v => v !== val).slice(0, 3)]);
      if (k % 2 === 0) return { type: 'mcq', prompt: '🔗 Từ này đọc theo âm <b>Hán Việt</b> là gì?', audio: x.w, text: x.w, textCjk: true, sub: x.p, options: pick(x.hv, y => y.hv), correct: x.hv, reveal, ex: x };
      return { type: 'mcq', prompt: '💡 Đoán <b>nghĩa</b> của từ (gợi ý: đọc to lên, nghĩ âm Hán Việt)', audio: x.w, text: x.w, textCjk: true, sub: x.p, options: pick(hvShort(x.vi), y => hvShort(y.vi)), correct: hvShort(x.vi), reveal, ex: x };
    });
  }
  function renderHanviet() {
    const H = window.HANVIET[L.id], zh = L.id === 'zh', HV = window.HANVIET;
    const chip = (say, big, small) => `<button class="chip cjk" data-say="${esc(say)}">${esc(big)} <small>${small}</small></button>`;
    const exChip = e => zh ? chip(e[0], e[0], `${esc(e[1])} · ${esc(e[2])}`) : chip(e[2], e[2], `${esc(e[1])} · ${esc(e[0])}`);
    const row = x => `<tr data-f="${esc(fold([x.w, x.p, x.hv, x.vi, x.han].join(' ')))}"><td><span class="cjk vw">${esc(x.w)}</span><div class="ipa">${esc(x.p)}</div></td>
      <td>${x.han ? `<span class="cjk small">${esc(x.han)}</span><br>` : ''}<b>${esc(x.hv)}</b></td><td>${esc(x.vi)}</td>
      <td style="text-align:right"><button class="mini" data-say="${esc(x.w)}">🔊</button></td></tr>`;
    const rows = hvRows();
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🔗</span><div><h1>Mẹo Hán Việt</h1><div class="muted">${L.flag} Lợi thế riêng của người Việt: đoán nghĩa và cách đọc từ âm Hán Việt.</div></div></div>
      <section class="card"><p>${H.intro}</p>
        <p class="small muted">Bấm vào bất kỳ chữ nào để nghe. ${zh ? 'Mỗi ô: chữ Hán · âm Hán Việt · pinyin.' : 'Mỗi ô: âm Hàn · âm Hán Việt · chữ Hán gốc (Hanja).'}</p></section>
      <section class="card"><h2>🧭 Quy luật chuyển âm</h2>
        ${H.rules.map(r => `<h4 class="rule-h">${esc(r.t)}</h4>${r.d ? `<p class="small">${esc(r.d)}</p>` : ''}<div class="rule-ex">${r.ex.map(exChip).join('')}</div>`).join('')}
      </section>
      <section class="card"><h2>🔢 Số đếm cũng là Hán Việt</h2>
        <p class="small">${zh ? 'Số tiếng Trung đọc gần giống số Hán Việt: nhất, nhị, tam, tứ…' : 'Bộ số Hán-Hàn (dùng cho tiền, ngày tháng, số điện thoại) chính là số Hán Việt: nhất, nhị, tam, tứ…'}</p>
        <div class="rule-ex">${HV.nums.map(n => zh ? chip(n[0], n[0], `${esc(n[1])} · ${esc(n[2])}`) : chip(n[3], n[3], `${esc(n[1])} · ${esc(n[0])}`)).join('')}</div>
      </section>
      <section class="card"><h2>🈶 ${HV.chars.length} chữ Hán hay gặp</h2>
        <div class="rule-ex">${HV.chars.map(c => zh ? chip(c[0], c[0], `${esc(c[2])} · ${esc(c[3])}`) : chip(c[4], c[4], `${esc(c[2])} · ${esc(c[1])}`)).join('')}</div>
      </section>
      <section class="card"><h2>📚 Từ vựng Hán Việt (${H.words.length})</h2>
        <input class="text-in" id="hvQ" placeholder="Tìm theo tiếng Việt, Hán Việt, ${zh ? 'pinyin, chữ Hán' : 'phiên âm, chữ Hàn'}…" autocomplete="off">
        <table class="vlist" id="hvT">${rows.filter(x => !x.trap).map(row).join('')}</table>
        <p class="muted small hidden" id="hvNone">Không tìm thấy từ nào.</p>
      </section>
      <section class="card"><h2>⚠️ Cẩn thận: âm quen, nghĩa khác</h2>
        <p class="small">Những từ dưới đây có âm Hán Việt quen thuộc nhưng <b>nghĩa đã khác</b> tiếng Việt hiện đại – rất dễ hiểu nhầm.</p>
        <table class="vlist">${rows.filter(x => x.trap).map(row).join('')}</table>
      </section>
      <div class="card" id="hvBox"><h3>🎯 Thử đoán nghĩa</h3><p class="small muted">10 câu: nghe từ, đoán âm Hán Việt hoặc nghĩa tiếng Việt.</p><button class="btn primary" id="hvGo">▶ Bắt đầu</button></div>`;
    $('#hvQ').oninput = e => {
      const q = fold(e.target.value.trim()); let n = 0;
      $$('#hvT tr').forEach(tr => { const show = !q || tr.dataset.f.includes(q); tr.classList.toggle('hidden', !show); n += show; });
      $('#hvNone').classList.toggle('hidden', n > 0);
    };
    $('#hvGo').onclick = () => runQuiz($('#hvBox'), hvQuestions, (pct, after, wrong) => {
      bumpDaily('drills');
      if (pct >= 0.8) addXP(5, '🔗 Cao thủ Hán Việt!'); else checkQuests();
      if (wrong.length) after.insertAdjacentHTML('afterend', `<div class="ex-wrong"><h3>📝 Ôn lại ${wrong.length} từ</h3><table class="vlist">${wrong.map(q => row(q.ex)).join('')}</table></div>`);
    }, '🔗 Đoán nghĩa Hán Việt');
  }

  // ---------------- 🎮 Ghép cặp nhanh ----------------
  // Từ để chơi: chủ đề đã mở hoặc từ đã học; người mới thì lấy 4 chủ đề đầu
  function gamePool() {
    const seen = L.topics.filter(t => (S.topics[tkey(t.id)] || {}).visited || t.vocab.some(w => isKnown(w) || isHalf(w)));
    const src = (seen.length >= 2 ? seen : L.topics.slice(0, 4)).flatMap(t => t.vocab);
    const out = [], ws = new Set(), vs = new Set();
    shuffle(src).forEach(w => { const v = w.vi.split(/[,;(]/)[0].trim(); if (!ws.has(w.w) && !vs.has(v)) { ws.add(w.w); vs.add(v); out.push(Object.assign({}, w, { v })); } });
    return out;
  }
  const gm = () => ((S.games = S.games || {})[L.id] = S.games[L.id] || {});
  function renderMatch() {
    const best = () => gm().matchBest;
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🎮</span><div><h1>Ghép cặp nhanh</h1><div class="muted">${L.flag} Ghép 6 từ với nghĩa đúng càng nhanh càng tốt. Chọn sai bị cộng 3 giây!</div></div></div>
      <div class="card" id="mBox"></div>`;
    const box = $('#mBox');
    let timer = null;
    function intro() {
      clearInterval(timer);
      box.innerHTML = `<div class="center"><div class="emoji">⏱️</div>
        <p>${best() ? `Kỷ lục của bạn: <b>${best().toFixed(1)} giây</b>` : 'Chưa có kỷ lục – chơi ván đầu tiên nào!'}</p>
        <p class="muted small">Từ lấy từ các chủ đề bạn đã học. Bấm một ô chữ ${L.id === 'zh' ? 'Hán' : 'Hàn'} rồi bấm ô nghĩa tương ứng.</p>
        <button class="btn primary" id="mGo">▶ Bắt đầu</button></div>`;
      $('#mGo').onclick = play;
    }
    function play() {
      const pool = gamePool(), words = pool.slice(0, 6);
      if (words.length < 4) { box.innerHTML = '<p>Chưa đủ từ để chơi.</p>'; return; }
      const tiles = shuffle([...words.map((w, i) => ({ i, side: 'w', text: w.w })), ...words.map((w, i) => ({ i, side: 'v', text: w.v }))]);
      let pick = null, done = 0, penalty = 0, mistakes = 0;
      const t0 = Date.now(), now = () => (Date.now() - t0) / 1000 + penalty;
      box.innerHTML = `<div class="q-top"><span class="small">⏱️ <b id="mT">0.0</b> giây</span><div class="bar thin"><i id="mBar" style="width:0%"></i></div><span class="small">❌ <b id="mX">0</b></span></div>
        <div class="match-grid">${tiles.map((t, k) => `<button class="match-tile ${t.side === 'w' ? 'cjk mw' : 'mv'}" data-k="${k}">${esc(t.text)}</button>`).join('')}</div>`;
      timer = setInterval(() => { const el = $('#mT'); if (el) el.textContent = now().toFixed(1); else clearInterval(timer); }, 100);
      $$('.match-tile', box).forEach(b => b.onclick = () => {
        const t = tiles[+b.dataset.k];
        if (b.classList.contains('ok')) return;
        if (t.side === 'w') speak(words[t.i].w);
        if (!pick || pick.t.side === t.side) { if (pick) pick.b.classList.remove('sel'); pick = { t, b }; b.classList.add('sel'); return; }
        const a = pick; pick = null; a.b.classList.remove('sel');
        if (a.t.i === t.i) {
          [a.b, b].forEach(x => { x.classList.add('ok'); x.disabled = true; });
          done++; $('#mBar').style.width = (done / words.length * 100) + '%';
          if (done === words.length) finish(now(), mistakes, words);
        } else {
          penalty += 3; mistakes++; $('#mX').textContent = mistakes;
          [a.b, b].forEach(x => { x.classList.remove('bad'); void x.offsetWidth; x.classList.add('bad'); });
        }
      });
    }
    function finish(sec, mistakes, words) {
      clearInterval(timer);
      const g = gm(), old = g.matchBest, rec = !old || sec < old;
      if (rec) g.matchBest = +sec.toFixed(1);
      g.plays = (g.plays || 0) + 1; save();
      bumpDaily('drills');
      addXP(rec && old ? 10 : 5, rec && old ? '🏆 Kỷ lục mới!' : '🎮 Ghép cặp');
      box.innerHTML = `<div class="center"><div class="emoji">${rec ? '🏆' : mistakes ? '👍' : '🌟'}</div>
        <h3>${sec.toFixed(1)} giây${mistakes ? ` <span class="muted small">(${mistakes} lần sai)</span>` : ''}</h3>
        <p class="muted">${rec ? (old ? `Phá kỷ lục cũ ${old.toFixed(1)} giây!` : 'Kỷ lục đầu tiên của bạn!') : `Kỷ lục: ${g.matchBest.toFixed(1)} giây`}</p>
        <table class="vlist">${words.map(w => `<tr><td><span class="cjk vw">${esc(w.w)}</span><div class="ipa">${esc(w.p)}</div></td><td>${esc(w.vi)}</td><td style="text-align:right"><button class="mini" data-say="${esc(w.w)}">🔊</button></td></tr>`).join('')}</table>
        <div class="row center"><button class="btn primary" id="mAgain">🔁 Ván mới</button></div></div>`;
      $('#mAgain').onclick = play;
    }
    intro();
  }

  // ---------------- 🧩 Cấu tạo chữ ----------------
  // Chữ ví dụ được chọn để KHÔNG chứa bộ thủ nào khác trong danh sách → câu đố không có 2 đáp án đúng
  const RADICALS = [
    ['亻', '人', 'nhân', 'người', ['你', '他', '们', '住']], ['口', '', 'khẩu', 'miệng', ['吃', '叫', '吗', '听']],
    ['女', '', 'nữ', 'phụ nữ', ['妈', '姐', '妹', '好']], ['木', '', 'mộc', 'cây, gỗ', ['林', '森', '树', '机']],
    ['氵', '水', 'thủy', 'nước', ['没', '海', '洗', '汤']], ['火', '灬', 'hỏa', 'lửa', ['灯', '炒', '烧', '烤']],
    ['日', '', 'nhật', 'mặt trời, ngày', ['早', '晚', '时', '昨']], ['月', '肉', 'nguyệt / nhục', 'trăng; thịt, cơ thể', ['朋', '脸', '脑', '服']],
    ['忄', '心', 'tâm', 'tim, tình cảm', ['忙', '快', '怕', '性']], ['扌', '手', 'thủ', 'tay, động tác', ['打', '找', '把', '推']],
    ['讠', '言', 'ngôn', 'lời nói', ['讲', '认', '让', '谁']], ['钅', '金', 'kim', 'kim loại', ['钱', '银', '铁', '针']],
    ['饣', '食', 'thực', 'ăn uống', ['饭', '饮', '饺', '饱']], ['宀', '', 'miên', 'mái nhà', ['家', '字', '室', '定']],
    ['艹', '', 'thảo', 'cỏ, cây cỏ', ['节', '苹', '英', '芬']], ['⺮', '竹', 'trúc', 'tre', ['笔', '第', '等']],
    ['纟', '糸', 'mịch', 'sợi tơ', ['红', '绿', '经', '级']], ['⻊', '足', 'túc', 'chân', ['跑', '跳', '跟', '距']],
    ['目', '', 'mục', 'mắt', ['眼', '睡', '盯']], ['辶', '', 'sước', 'bước đi', ['这', '还', '进', '远']],
    ['贝', '', 'bối', 'vỏ sò, tiền', ['贵', '费', '购']], ['雨', '', 'vũ', 'mưa, thời tiết', ['雪', '雷', '零', '需']],
    ['疒', '', 'nạch', 'bệnh tật', ['病', '疼', '瘦']], ['衤', '衣', 'y', 'quần áo', ['衬', '被', '初']],
    ['犭', '犬', 'khuyển', 'thú vật', ['狼', '独', '狮']], ['王', '玉', 'ngọc', 'ngọc, đá quý', ['玩', '球', '现', '理']],
    ['门', '', 'môn', 'cửa', ['们', '闹', '闭', '闪']], ['车', '', 'xa', 'xe', ['辆', '转', '软', '轮']],
  ];
  // Hangul: 19 phụ âm đầu · 21 nguyên âm · phụ âm cuối đơn
  const HG_I = [['ㄱ', 'g'], ['ㄲ', 'kk'], ['ㄴ', 'n'], ['ㄷ', 'd'], ['ㄸ', 'tt'], ['ㄹ', 'r'], ['ㅁ', 'm'], ['ㅂ', 'b'], ['ㅃ', 'pp'], ['ㅅ', 's'], ['ㅆ', 'ss'], ['ㅇ', ''], ['ㅈ', 'j'], ['ㅉ', 'jj'], ['ㅊ', 'ch'], ['ㅋ', 'k'], ['ㅌ', 't'], ['ㅍ', 'p'], ['ㅎ', 'h']];
  const HG_V = [['ㅏ', 'a'], ['ㅐ', 'ae'], ['ㅑ', 'ya'], ['ㅒ', 'yae'], ['ㅓ', 'eo'], ['ㅔ', 'e'], ['ㅕ', 'yeo'], ['ㅖ', 'ye'], ['ㅗ', 'o'], ['ㅘ', 'wa'], ['ㅙ', 'wae'], ['ㅚ', 'oe'], ['ㅛ', 'yo'], ['ㅜ', 'u'], ['ㅝ', 'wo'], ['ㅞ', 'we'], ['ㅟ', 'wi'], ['ㅠ', 'yu'], ['ㅡ', 'eu'], ['ㅢ', 'ui'], ['ㅣ', 'i']];
  // [chữ, chỉ số trong bảng Unicode, cách đọc khi đứng cuối]
  const HG_F = [['—', 0, ''], ['ㄱ', 1, 'k'], ['ㄲ', 2, 'k'], ['ㅋ', 24, 'k'], ['ㄴ', 4, 'n'], ['ㄷ', 7, 't'], ['ㅅ', 19, 't'], ['ㅆ', 20, 't'], ['ㅈ', 22, 't'], ['ㅊ', 23, 't'], ['ㅌ', 25, 't'], ['ㅎ', 27, 't'], ['ㄹ', 8, 'l'], ['ㅁ', 16, 'm'], ['ㅂ', 17, 'p'], ['ㅍ', 26, 'p'], ['ㅇ', 21, 'ng']];
  const hgCompose = (i, v, f) => String.fromCharCode(0xAC00 + (i * 21 + v) * 28 + HG_F[f][1]);
  const hgRom = (i, v, f) => HG_I[i][1] + HG_V[v][1] + HG_F[f][2];
  function hgSplit(ch) { // tách âm tiết → [đầu, nguyên âm, chỉ số trong HG_F] (null nếu âm cuối kép)
    const c = ch.charCodeAt(0) - 0xAC00; if (c < 0 || c > 11171) return null;
    const fi = HG_F.findIndex(x => x[1] === c % 28); if (fi < 0) return null;
    return [Math.floor(c / 588), Math.floor(c % 588 / 28), fi];
  }
  function renderParts() { (L.id === 'zh' ? renderRadicals : renderHangulBuilder)(); }
  function renderRadicals() {
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🧩</span><div><h1>Bộ thủ – chìa khóa nhớ chữ Hán</h1><div class="muted">${L.flag} Nhìn bộ thủ là đoán được chữ nói về cái gì.</div></div></div>
      <section class="card"><p>Khoảng 80% chữ Hán là <b>chữ hình thanh</b>: một phần chỉ <b>nghĩa</b> (bộ thủ), một phần gợi <b>âm đọc</b>.</p>
        <div class="formula"><button class="chip cjk" data-say="妈">妈 <small>mā · mẹ</small></button> = <button class="chip cjk" data-say="女">女 <small>nữ · nghĩa “phụ nữ”</small></button> + <button class="chip cjk" data-say="马">马 <small>mǎ · gợi âm “ma”</small></button></div>
        <div class="formula"><button class="chip cjk" data-say="河">河 <small>hé · sông</small></button> = <button class="chip cjk" data-say="水">氵 <small>thủy · nước</small></button> + <button class="chip cjk" data-say="可">可 <small>kě · gợi âm</small></button></div>
        <p class="small muted">Bộ thủ thường đứng bên trái hoặc phía trên, và nhiều khi được viết gọn (水 → 氵, 手 → 扌, 心 → 忄). Bấm vào chữ để nghe.</p></section>
      <section class="card"><h2>📚 ${RADICALS.length} bộ thủ hay gặp nhất</h2>
        <div class="rad-grid">${RADICALS.map(r => `<div class="rad"><div class="rad-h"><span class="cjk rad-c">${r[0]}</span><div><b>${esc(r[2])}</b>${r[1] ? ` <span class="cjk muted small">(${r[1]})</span>` : ''}<div class="small muted">${esc(r[3])}</div></div></div>
          <div class="rad-ex">${r[4].map(c => `<button class="chip cjk" data-say="${c}">${c}</button>`).join('')}</div></div>`).join('')}</div></section>
      <div class="card" id="radBox"><h3>🎯 Đoán bộ thủ</h3><p class="small muted">10 câu: nhìn chữ, chọn bộ thủ chỉ nghĩa của nó.</p><button class="btn primary" id="radGo">▶ Bắt đầu</button></div>`;
    $('#radGo').onclick = () => runQuiz($('#radBox'), () => sample(RADICALS.flatMap(r => r[4].map(c => ({ c, r }))), 10).map(({ c, r }) => {
      const opts = shuffle([r, ...sample(RADICALS.filter(x => x !== r && !x[4].includes(c) && !(r[0] === '⻊' && x[0] === '口')), 3)]);
      return { type: 'mcq', prompt: '🧩 Chữ này có bộ thủ nào?', audio: c, text: c, textCjk: true, options: opts.map(x => `${x[0]} ${x[2]} – ${x[3]}`), correct: `${r[0]} ${r[2]} – ${r[3]}`, reveal: `<span class="cjk">${c}</span> có bộ <span class="cjk">${r[0]}</span> (${esc(r[2])})` };
    }), pct => { bumpDaily('drills'); if (pct >= 0.8) addXP(5, '🧩 Giỏi bộ thủ!'); else checkQuests(); }, '🧩 Đoán bộ thủ');
  }
  function renderHangulBuilder() {
    let cur = [0, 0, 0], target = null, round = 0, score = 0;
    app.innerHTML = `
      <a class="back" href="#/${L.id}">← Trang chủ</a>
      <div class="topic-title"><span class="big-icon">🧩</span><div><h1>Tự ghép chữ Hangul</h1><div class="muted">${L.flag} Mỗi âm tiết = phụ âm đầu + nguyên âm (+ phụ âm cuối).</div></div></div>
      <div class="card hg-card">
        <div class="hg-out"><div class="hg-syl cjk" id="hgSyl"></div><div><div class="hg-rom" id="hgRom"></div><div class="small muted" id="hgEq"></div>
          <div class="row"><button class="btn round big" id="hgSay" title="Nghe">🔊</button><button class="btn round" id="hgSlow" title="Nghe chậm">🐢</button></div></div></div>
        <h4 class="rule-h">1️⃣ Phụ âm đầu <span class="muted small">(ㅇ đứng đầu không đọc)</span></h4><div class="hg-row" id="hgI"></div>
        <h4 class="rule-h">2️⃣ Nguyên âm</h4><div class="hg-row" id="hgV"></div>
        <h4 class="rule-h">3️⃣ Phụ âm cuối – patchim <span class="muted small">(chỉ có 7 cách đọc: k, n, t, l, m, p, ng)</span></h4><div class="hg-row" id="hgF"></div>
      </div>
      <div class="card" id="hgChal"><h3>🎯 Nghe và ghép</h3><p class="small muted">Máy đọc một âm tiết lấy từ bài học – bạn ghép lại cho đúng. 10 lượt.</p><button class="btn primary" id="hgGo">▶ Bắt đầu</button></div>`;
    const chips = (el, arr, idx, lab) => { $(el).innerHTML = arr.map((x, k) => `<button class="chip cjk hg-chip${cur[idx] === k ? ' on' : ''}" data-k="${k}">${x[0]}${lab(x) ? ` <small>${lab(x)}</small>` : ''}</button>`).join(''); };
    function draw(sayIt) {
      chips('#hgI', HG_I, 0, x => x[1] || '∅'); chips('#hgV', HG_V, 1, x => x[1]); chips('#hgF', HG_F, 2, x => x[2]);
      const s = hgCompose(...cur);
      $('#hgSyl').textContent = s; $('#hgRom').textContent = hgRom(...cur);
      $('#hgEq').textContent = `${HG_I[cur[0]][0]} + ${HG_V[cur[1]][0]}${cur[2] ? ' + ' + HG_F[cur[2]][0] : ''}`;
      [['#hgI', 0], ['#hgV', 1], ['#hgF', 2]].forEach(([el, i]) => $$('.hg-chip', $(el)).forEach(b => b.onclick = () => { cur[i] = +b.dataset.k; draw(!target); }));
      if (sayIt) speak(s);
    }
    $('#hgSay').onclick = () => speak(hgCompose(...cur));
    $('#hgSlow').onclick = () => speak(hgCompose(...cur), { slow: true });
    draw(false);
    const sylls = uniq(L.topics.flatMap(t => t.vocab).flatMap(w => [...w.w])).filter(ch => hgSplit(ch));
    function next() {
      if (round >= 10) {
        target = null; bumpDaily('drills');
        if (score >= 8) addXP(5, '🧩 Ghép chữ siêu!'); else checkQuests();
        $('#hgChal').innerHTML = `<div class="center"><div class="emoji">${score >= 8 ? '🏆' : '💪'}</div><h3>Đúng ${score}/10</h3><button class="btn primary" id="hgGo">🔁 Chơi lại</button></div>`;
        $('#hgGo').onclick = start; return;
      }
      round++; target = sample(sylls, 1)[0]; cur = [11, 0, 0]; draw(false);
      $('#hgChal').innerHTML = `<div class="q-top"><span class="muted small">Lượt ${round}/10</span><div class="bar thin"><i style="width:${(round - 1) * 10}%"></i></div><span class="small">✅ ${score}</span></div>
        <p class="q-prompt">👂 Nghe rồi ghép âm tiết ở bảng phía trên</p>
        <div class="row center"><button class="btn round big" id="tSay">🔊</button><button class="btn round" id="tSlow">🐢</button></div>
        <div id="fb" class="feedback"></div><div class="row end"><button class="btn primary" id="hgCheck">Kiểm tra</button><button class="btn primary hidden" id="hgNext">Lượt tiếp →</button></div>`;
      $('#tSay').onclick = () => speak(target); $('#tSlow').onclick = () => speak(target, { slow: true });
      speak(target);
      $('#hgCheck').onclick = () => {
        const mine = hgCompose(...cur), ok = mine === target, [i, v, f] = hgSplit(target);
        if (ok) { score++; addXP(2); }
        $('#fb').className = 'feedback ' + (ok ? 'ok' : 'bad');
        $('#fb').innerHTML = (ok ? '🎉 Chính xác! ' : `❌ Bạn ghép <span class="cjk">${mine}</span>. Đáp án: `) + `<b class="cjk">${target}</b> = ${HG_I[i][0]} + ${HG_V[v][0]}${f ? ' + ' + HG_F[f][0] : ''} [${hgRom(i, v, f)}]`;
        $('#hgCheck').classList.add('hidden'); $('#hgNext').classList.remove('hidden');
        cur = [i, v, f]; draw(false);
      };
      $('#hgNext').onclick = next;
      $('#hgChal').scrollIntoView({ block: 'nearest' });
    }
    function start() { round = 0; score = 0; next(); }
    $('#hgGo').onclick = start;
  }

  // ---------------- 🧰 Công cụ (trang chủ) ----------------
  function toolsHTML() {
    const due = srsDue().length;
    const tool = (path, ic, name, sub, badge) => `<a class="topic-card tool-card" href="${href(path)}"><div class="ic">${ic}</div><div class="t">${name}${badge ? ` <span class="pill">${badge}</span>` : ''}</div><div class="s">${sub}</div></a>`;
    return `<div class="grid">
      ${tool('srs', '🧠', 'Ôn tập ngắt quãng', 'Ôn đúng lúc sắp quên – nhớ lâu', due ? due + ' từ' : '')}
      ${tool('phrasebook', '🔎', 'Sổ tay tra câu', 'Tìm nhanh câu cần nói, phóng to cho người bản xứ xem')}
      ${tool('match', '🎮', 'Ghép cặp nhanh', 'Trò chơi ghép từ với nghĩa, đua kỷ lục thời gian', 'Mới')}
      ${tool('parts', '🧩', L.id === 'zh' ? 'Bộ thủ chữ Hán' : 'Tự ghép chữ Hangul', L.id === 'zh' ? 'Nhìn bộ thủ đoán nghĩa chữ: 氵 nước, 扌 tay…' : 'Bấm ghép ㅎ + ㅏ + ㄴ = 한, nghe ngay', 'Mới')}
      ${tool('ear', '👂', 'Luyện tai', L.id === 'zh' ? 'Phân biệt 4 thanh điệu qua từ thật' : 'Phân biệt ㄱ/ㅋ/ㄲ, ㅓ/ㅗ, n/ng/m')}
      ${tool('hanviet', '🔗', 'Mẹo Hán Việt', L.id === 'zh' ? '学生 = học sinh: đoán nghĩa từ âm Hán Việt' : '학생 = học sinh: 60% từ Hàn là từ Hán', 'Mới')}
      ${tool('numbers', '🔢', 'Nghe số & giá tiền', L.id === 'zh' ? 'Số đếm, giá “块”, số điện thoại' : 'Số Hán-Hàn, thuần Hàn, giá “원”')}
      ${tool('grammar', '📐', 'Sổ tay ngữ pháp', 'Mọi ghi chú ngữ pháp ở một chỗ')}
      ${tool('exam', '🎓', 'Kiểm tra tổng hợp', '20 câu nghe – đọc – viết, có tính giờ')}
      ${tool('review', '⚡', 'Ôn tập nhanh', '10 câu trắc nghiệm trộn')}
      ${tool('stats', '📊', 'Tiến độ & Huy hiệu', 'Lịch học 12 tuần, độ bền trí nhớ, ' + BADGES.length + ' huy hiệu', BADGES.filter(b => S.badges[bKey(b)]).length + '🏅')}
      ${tool('words', '📒', 'Kho từ vựng', 'Mọi từ đã học, lọc theo đã thuộc / chưa thuộc')}
    </div>`;
  }

  // ---------------- 🌙 Giao diện sáng / tối ----------------
  const isDark = () => document.documentElement.classList.contains('dark');
  const darkMQ = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : { matches: false };
  function applyTheme() {
    const t = S.settings.theme || 'auto', before = isDark();
    const d = t === 'dark' || (t === 'auto' && darkMQ.matches);
    document.documentElement.classList.toggle('dark', d);
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = d ? '#1b1511' : '#8b5a2b';
    return before !== d;
  }
  if (darkMQ.addEventListener) darkMQ.addEventListener('change', () => { if (applyTheme() && /\/stats/.test(location.hash)) route(); });

  // ---------------- Cài đặt & sao lưu ----------------
  function fillVoices() {
    CODES.forEach(c => {
      const sel = $('#voice_' + c); if (!sel) return;
      const vs = voicesFor(c);
      const cur = pickVoice(c);
      sel.innerHTML = vs.length ? vs.map(v => `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')
        : `<option value="">⚠️ Chưa có giọng ${LANGS[c].name} trên máy này</option>`;
    });
  }
  function openSettings() {
    fillVoices();
    $$('.voice-row').forEach(r => { r.hidden = r.dataset.lang !== L.id; }); // chỉ hiện giọng của ngôn ngữ đang học
    $('#rate').value = S.settings.rate; $('#rateVal').textContent = S.settings.rate;
    $('#goalSel').value = S.goal;
    $('#phonChk').checked = !!S.settings.phon;
    $('#themeSel').value = S.settings.theme || 'auto';
    backupUI();
    $('#backupInfo').textContent = S.lastBackup ? 'Lần sao lưu gần nhất: ' + new Date(S.lastBackup).toLocaleString('vi-VN') : 'Bạn chưa sao lưu lần nào.';
    phonAtOpen = S.settings.phon;
    $('#settings').showModal();
  }
  let phonAtOpen = null, themeChanged = false;
  function exportFile() {
    S.lastBackup = new Date().toISOString(); save();
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `trung-han-daily-saoluu-${ymd(new Date())}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('💾 Đã tải file sao lưu');
  }
  function importData(txt) {
    try {
      const d = JSON.parse(txt);
      if (!d || typeof d !== 'object' || !('xp' in d)) throw 0;
      S = normalizeState(d); S.epoch = Date.now(); L = LANGS[S.lang]; save(); applyTheme(); updateHeader();
      $('#settings').close(); toast('✅ Đã khôi phục tiến độ', 2200); route();
    } catch (e) { toast('⚠️ File/mã sao lưu không hợp lệ', 2500); }
  }
  function initSettings() {
    $('#openSettings').onclick = openSettings;
    // 🌐 Menu chọn ngôn ngữ trên thanh trên cùng: đổi ngôn ngữ nhưng giữ nguyên trang đang xem
    const langMenu = $('#langMenu'), langBtn = $('#langBtn');
    const closeLang = () => { langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); };
    langBtn.onclick = e => {
      e.stopPropagation();
      if (!langMenu.hidden) return closeLang();
      langMenu.innerHTML = CODES.map(c => `<button type="button" role="menuitemradio" aria-checked="${c === L.id}" class="lang-item${c === L.id ? ' on' : ''}" data-c="${c}"><span class="flag">${LANGS[c].flag}</span><span><b>${LANGS[c].name}</b><small class="cjk">${LANGS[c].native}</small></span>${c === L.id ? '<span class="tick">✓</span>' : ''}</button>`).join('');
      langMenu.hidden = false; langBtn.setAttribute('aria-expanded', 'true');
      $$('.lang-item', langMenu).forEach(b => b.onclick = () => {
        closeLang();
        const c = b.dataset.c; if (c === L.id) return;
        const rest = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
        if (LANGS[rest[0]]) rest.shift();
        location.hash = '#/' + [c, ...rest].join('/');
        toast(`${LANGS[c].flag} Đã chuyển sang ${LANGS[c].name}`);
      });
    };
    document.addEventListener('click', e => { if (!langMenu.hidden && !e.target.closest('.lang-wrap')) closeLang(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !langMenu.hidden) closeLang(); });
    CODES.forEach(c => {
      const sel = $('#voice_' + c);
      sel.onchange = () => { S.settings.voice[c] = sel.value; save(); };
      $('#test_' + c).onclick = () => speak(c === 'zh' ? '你好！我是你的汉语老师。' : '안녕하세요! 저는 한국어 선생님이에요.', { lang: c });
    });
    $('#rate').oninput = e => { S.settings.rate = +e.target.value; $('#rateVal').textContent = S.settings.rate; save(); };
    $('#goalSel').onchange = e => { S.goal = +e.target.value; save(); };
    $('#phonChk').onchange = e => { S.settings.phon = e.target.checked; save(); };
    $('#themeSel').onchange = e => { S.settings.theme = e.target.value; save(); themeChanged = applyTheme() || themeChanged; };
    $('#exportFile').onclick = exportFile;
    $('#importFileBtn').onclick = () => $('#importFile').click();
    $('#importFile').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => importData(r.result); r.readAsText(f); e.target.value = ''; };
    $('#copyCode').onclick = async () => {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      try { await navigator.clipboard.writeText(code); toast('📋 Đã sao chép mã – dán sang máy khác'); }
      catch (e) { $('#codeIn').value = code; $('#codeIn').select(); toast('Hãy sao chép mã trong ô bên dưới'); }
    };
    $('#importCode').onclick = () => {
      const v = $('#codeIn').value.trim(); if (!v) return;
      try { importData(decodeURIComponent(escape(atob(v)))); } catch (e) { toast('⚠️ Mã sao lưu không hợp lệ', 2500); }
    };
    $('#resetAll').onclick = () => {
      const signed = window.TrungHanSync && window.TrungHanSync.signedIn();
      if (!confirm('Xóa toàn bộ tiến độ (cả tiếng Trung và tiếng Hàn)? Không thể hoàn tác.' + (signed ? '\nTiến độ trên tài khoản (mọi máy) cũng sẽ bị xóa.' : ''))) return;
      S = fresh(); S.lang = L.id; S.epoch = Date.now(); save(); updateHeader(); $('#settings').close(); route();
    };
    $('#settings').addEventListener('click', e => { if (e.target.id === 'settings') $('#settings').close(); });
    $('#settings').addEventListener('close', () => { if (phonAtOpen !== S.settings.phon || themeChanged) route(); themeChanged = false; });
  }


  // ---------------- ☁️ Gộp tiến độ giữa các máy + cổng nối cho js/sync.js ----------------
  // Nguyên tắc: không bao giờ làm mất công học – lấy phần "nhiều hơn" của mỗi máy.
  function mergeDeep(x, y, newerIsY) {
    if (x === undefined) return y;
    if (y === undefined) return x;
    if (typeof x === 'boolean' || typeof y === 'boolean') return !!(x || y);
    if (typeof x === 'number' && typeof y === 'number') return Math.max(x, y);
    if (Array.isArray(x) || Array.isArray(y)) return [...new Set([...(x || []), ...(y || [])])];
    if (x && y && typeof x === 'object' && typeof y === 'object') {
      const o = {};
      new Set([...Object.keys(x), ...Object.keys(y)]).forEach(k => { o[k] = mergeDeep(x[k], y[k], newerIsY); });
      return o;
    }
    return newerIsY ? y : x;
  }
  function mergeStates(a, b) {
    if (!b) return a;
    if (!a) return b;
    // một máy vừa xóa tiến độ / khôi phục từ file → bản đó thắng
    if ((a.epoch || 0) !== (b.epoch || 0)) return normalizeState((a.epoch || 0) > (b.epoch || 0) ? a : b);
    const bNewer = (b.updatedAt || 0) > (a.updatedAt || 0), newer = bNewer ? b : a, older = bNewer ? a : b;
    const m = Object.assign({}, older, newer); // cài đặt, ngôn ngữ, mục tiêu… theo máy dùng gần nhất
    m.settings = Object.assign({}, older.settings, newer.settings);
    m.xp = Math.max(a.xp || 0, b.xp || 0);
    const la = a.lastStudy || '', lb = b.lastStudy || '';
    if (la === lb) m.streak = Math.max(a.streak || 0, b.streak || 0);
    else { const w = la > lb ? a : b; m.lastStudy = w.lastStudy; m.streak = w.streak || 0; }
    m.bestStreak = Math.max(a.bestStreak || 0, b.bestStreak || 0, m.streak || 0);
    const ta = a.today || {}, tb = b.today || {};
    m.today = ta.date === tb.date ? { date: ta.date || null, xp: Math.max(ta.xp || 0, tb.xp || 0) } : Object.assign({}, (ta.date || '') > (tb.date || '') ? ta : tb);
    const da = a.daily, db = b.daily;
    if (da && db) m.daily = da.date === db.date ? mergeDeep(da, db, bNewer) : ((da.date > db.date) ? da : db);
    // chủ đề, phần cơ bản: đã xong ở máy nào thì giữ
    m.topics = mergeDeep(a.topics || {}, b.topics || {}, bNewer);
    m.basics = mergeDeep(a.basics || {}, b.basics || {}, bNewer);
    m.days = {};
    [a.days || {}, b.days || {}].forEach(d => Object.keys(d).forEach(k => { m.days[k] = Math.max(m.days[k] || 0, d[k] || 0); }));
    m.known = {};
    [a.known || {}, b.known || {}].forEach(k => Object.keys(k).forEach(w => { if (k[w]) m.known[w] = true; }));
    m.half = {};
    [a.half || {}, b.half || {}].forEach(h => Object.keys(h).forEach(w => { if (h[w] && !m.known[w]) m.half[w] = true; }));
    // lịch ôn: mỗi từ lấy lần ôn gần nhất
    m.srs = {};
    const rank = r => [r.t || 0, r.step || 0, r.due || ''];
    const later = (r1, r2) => { const p = rank(r1), q = rank(r2); for (let i = 0; i < 3; i++) if (p[i] !== q[i]) return p[i] > q[i]; return false; };
    [a.srs || {}, b.srs || {}].forEach(r => Object.keys(r).forEach(w => { if (r[w] && (!m.srs[w] || later(r[w], m.srs[w]))) m.srs[w] = r[w]; }));
    // huy hiệu: giữ ngày nhận sớm nhất
    m.badges = {};
    [a.badges || {}, b.badges || {}].forEach(x => Object.keys(x).forEach(k => { if (x[k] && (!m.badges[k] || x[k] < m.badges[k])) m.badges[k] = x[k]; }));
    // lịch sử kiểm tra: gộp, bỏ trùng, giữ 30 bài gần nhất
    m.exams = {};
    new Set([...Object.keys(a.exams || {}), ...Object.keys(b.exams || {})]).forEach(lg => {
      const seen = new Set(), all = [];
      [...((a.exams || {})[lg] || []), ...((b.exams || {})[lg] || [])].forEach(h => { const k = JSON.stringify(h); if (!seen.has(k)) { seen.add(k); all.push(h); } });
      all.sort((p, q) => (p.date || '').localeCompare(q.date || '') || (p.t || 0) - (q.t || 0));
      m.exams[lg] = all.slice(-30);
    });
    // trò chơi: kỷ lục lấy thời gian nhanh nhất
    m.games = {};
    new Set([...Object.keys(a.games || {}), ...Object.keys(b.games || {})]).forEach(lg => {
      const x = (a.games || {})[lg] || {}, y = (b.games || {})[lg] || {};
      const bests = [x.matchBest, y.matchBest].filter(v => v > 0);
      m.games[lg] = { plays: Math.max(x.plays || 0, y.plays || 0) };
      if (bests.length) m.games[lg].matchBest = Math.min(...bests);
    });
    m.lastBackup = [a.lastBackup, b.lastBackup].filter(Boolean).sort().pop() || null;
    m.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return normalizeState(m);
  }
  window.TrungHanApp = {
    getState: () => JSON.parse(JSON.stringify(S)),
    // Thay tiến độ bằng bản đã gộp từ máy chủ, không làm gián đoạn bài đang làm
    replaceState(next) {
      const langBefore = L.id, voiceBefore = Object.assign({}, S.settings.voice);
      S = normalizeState(next);
      S.settings.voice = voiceBefore; // giọng đọc phụ thuộc từng máy
      S.lang = langBefore; // đang học tiếng nào thì giữ nguyên trên máy này
      quietSave = true; save(); quietSave = false;
      applyTheme(); updateHeader();
      const h = location.hash.replace(/^#\/?/, '').split('/');
      if (h.length <= 1 || ['stats', 'words', 'srs'].includes(h[1])) route();
    },
    onSave: f => saveHooks.push(f),
    merge: mergeStates,
    toast,
    openSettings: () => openSettings(),
    // js/sync.js báo khi đăng nhập / đăng xuất
    authChanged(on) {
      try { on ? localStorage.setItem(SKEY, '1') : localStorage.removeItem(SKEY); } catch (e) { /* ignore */ }
      backupUI();
      const h = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
      if (h.length <= 1 && !$('#settings').open) renderHome();
    }
  };

  // ---------------- ⌨️ Phím tắt (máy tính) ----------------
  // Space: lật thẻ / hiện nghĩa · 1 2 3: chấm thẻ · 1–4: chọn đáp án · Enter: câu tiếp
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.target.closest('input, textarea, select, [contenteditable]') || $('#settings').open || $('.big-view')) return;
    const click = el => { if (el && !el.disabled && el.offsetParent !== null) { e.preventDefault(); el.click(); return true; } return false; };
    const k = e.key;
    if (k === ' ' || k === 'Spacebar') { if (click($('#srsShow')) || click($('#card'))) return; }
    if (/^[1-4]$/.test(k)) {
      const n = +k;
      if ($('[data-g]') && n <= 3 && click($(`[data-g="${n - 1}"]`))) return;
      if ($('#card') && n <= 3 && click($(['#no', '#half', '#yes'][n - 1]))) return;
      const opts = $$('.opt');
      if (opts.length && !opts[0].disabled && click(opts[n - 1])) return;
    }
    if (k === 'Enter' && click($('#qNext:not(.hidden)'))) return;
  });
  const kbdTip = txt => matchMedia('(hover: hover) and (pointer: fine)').matches ? `<p class="muted small center kbd-tip">⌨️ ${txt}</p>` : '';

  // ---------------- Khởi động ----------------
  applyTheme();
  initSettings();
  updateHeader();
  route();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

  // ---------------- 🆕 Tự báo khi có bản cập nhật mới ----------------
  // Mỗi lần đăng web, GitHub ghi mã phiên bản vào version.json; web so với mã của mình.
  const APP_VER = (document.querySelector('meta[name="app-version"]') || {}).content || 'dev';
  let newVer = null, lastCheck = 0;
  if (/[?&]u=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
  function applyUpdate(hash) {
    try { sessionStorage.setItem('thdUpdTo', newVer || ''); } catch (e) { /* ignore */ }
    if (typeof hash !== 'string') hash = location.hash;
    location.replace(location.pathname + '?u=' + encodeURIComponent(newVer || Date.now()) + hash);
  }
  // Đang làm bài thì không tự tải lại, chỉ hiện thanh thông báo
  const busy = () => !(!location.hash || /^#\/?(zh|ko)?\/?$/.test(location.hash)) || $('#settings').open || $('.big-view');
  function showUpdateBar() {
    if ($('#updBar')) return;
    const bar = document.createElement('div');
    bar.id = 'updBar'; bar.className = 'upd-bar';
    bar.innerHTML = '<span>🆕 Đã có bản cập nhật mới</span><button class="btn small primary" id="updNow">Cập nhật</button><button class="upd-x" aria-label="Để sau">✕</button>';
    document.body.appendChild(bar);
    $('#updNow').onclick = () => applyUpdate();
    $('.upd-x', bar).onclick = () => bar.remove();
  }
  async function checkUpdate(force) {
    if (APP_VER === 'dev' || !navigator.onLine) return null;
    if (!force && Date.now() - lastCheck < 60000) return null;
    lastCheck = Date.now();
    try {
      const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return null;
      const v = (await r.json()).v;
      if (!v || v === APP_VER) return v;
      newVer = v;
      let tried = false; try { tried = sessionStorage.getItem('thdUpdTo') === v; } catch (e) { /* ignore */ }
      if (!busy() && !tried) applyUpdate(); else showUpdateBar();
      return v;
    } catch (e) { return null; }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate(); });
  window.addEventListener('pageshow', e => { if (e.persisted) checkUpdate(true); });
  window.addEventListener('online', () => checkUpdate(true));
  setTimeout(() => checkUpdate(true), 2500);
  setInterval(() => { if (document.visibilityState === 'visible') checkUpdate(); }, 30 * 60000);
  $('.brand').addEventListener('click', e => { if (newVer) { e.preventDefault(); applyUpdate('#/' + L.id); } });

  // ---------------- 📲 Cài lên màn hình chính ----------------
  let installEvt = null;
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function installInfo() {
    const box = $('#installInfo'), btn = $('#installBtn'); if (!box) return;
    let html;
    if (!('serviceWorker' in navigator)) html = 'Trình duyệt này chưa hỗ trợ dùng khi không có mạng.';
    else if (navigator.serviceWorker.controller) html = '✅ Web đã được lưu sẵn trên máy: mất mạng vẫn mở và học được.';
    else html = '⏳ Đang lưu web vào máy để dùng khi không có mạng (tải lại trang một lần là xong).';
    if (isStandalone()) html += '<br>📲 Bạn đang dùng bản đã cài trên màn hình chính.';
    else if (isIOS) html += '<br>📲 <b>Cài trên iPhone:</b> mở web bằng <b>Safari</b> → bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên ↑) → chọn <b>“Thêm vào MH chính”</b> → <b>Thêm</b>.';
    else if (!installEvt) html += '<br>📲 Để cài: mở menu trình duyệt (⋮) → <b>“Cài đặt ứng dụng”</b> hoặc <b>“Thêm vào màn hình chính”</b>.';
    box.innerHTML = html;
    btn.hidden = !installEvt || isStandalone();
    $('#verInfo').textContent = APP_VER === 'dev' ? 'Phiên bản thử nghiệm' : `Phiên bản: ${APP_VER}`;
  }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; installInfo(); });
  window.addEventListener('appinstalled', () => { installEvt = null; installInfo(); toast('📲 Đã cài Trung Hàn Daily lên máy!', 2600); });
  $('#installBtn').onclick = async () => {
    if (!installEvt) return;
    installEvt.prompt();
    try { await installEvt.userChoice; } catch (e) { /* ignore */ }
    installEvt = null; installInfo();
  };
  $('#checkUpd').onclick = async () => {
    const b = $('#checkUpd'); b.disabled = true; b.textContent = '⏳ Đang kiểm tra…';
    const v = await checkUpdate(true);
    b.disabled = false; b.textContent = '🔄 Kiểm tra cập nhật';
    if (!navigator.onLine) toast('📴 Đang không có mạng');
    else if (APP_VER === 'dev') toast('Đây là bản thử nghiệm trên máy', 2200);
    else if (v && v === APP_VER) toast('✅ Bạn đang dùng bản mới nhất', 2200);
    else if (!v) toast('Chưa kiểm tra được, thử lại sau nhé', 2200);
  };
  $('#openSettings').addEventListener('click', installInfo);
  window.addEventListener('offline', () => toast('📴 Mất mạng – bạn vẫn học tiếp được, tiến độ lưu trên máy.', 3200));
})();
