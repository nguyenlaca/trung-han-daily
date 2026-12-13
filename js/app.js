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

  // Đổi số (0–9999) sang chữ Hán để so sánh khi máy nhận giọng nói trả về chữ số
  function numZh(n) {
    const d = '零一二三四五六七八九';
    if (n < 10) return d[n];
    if (n < 20) return '十' + (n % 10 ? d[n % 10] : '');
    if (n < 100) return d[Math.floor(n / 10)] + '十' + (n % 10 ? d[n % 10] : '');
    if (n < 1000) { const r = n % 100; return d[Math.floor(n / 100)] + '百' + (r ? (r < 10 ? '零' : '') + (r < 20 && r >= 10 ? '一' + numZh(r) : numZh(r)) : ''); }
    if (n < 10000) { const r = n % 1000; return d[Math.floor(n / 1000)] + '千' + (r ? (r < 100 ? '零' : '') + numZh(r) : ''); }
    return String(n);
  }

  // ---------------- Lưu tiến độ ----------------
  const KEY = 'trungHanDaily.v1';
  const fresh = () => ({ xp: 0, streak: 0, lastStudy: null, today: { date: null, xp: 0 }, goal: 50, lang: 'zh', topics: {}, known: {}, half: {}, basics: {}, settings: { rate: 0.85, voice: {}, phon: true } });
  function normalizeState(d) {
    const out = Object.assign(fresh(), d || {});
    out.settings = Object.assign(fresh().settings, (d && d.settings) || {});
    out.settings.voice = Object.assign({}, out.settings.voice);
    out.today = Object.assign({ date: null, xp: 0 }, out.today || {});
    ['topics', 'known', 'half', 'basics'].forEach(k => { if (!out[k] || typeof out[k] !== 'object') out[k] = {}; });
    if (!LANGS[out.lang]) out.lang = CODES[0];
    return out;
  }
  let S = (() => { try { return normalizeState(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return fresh(); } })();
  const save = () => { S.updatedAt = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };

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
    S.xp += n; S.today.xp += n; save(); updateHeader();
    if (before < S.goal && S.today.xp >= S.goal) toast('🎯 Hoàn thành mục tiêu hôm nay! Giỏi lắm!', 3000);
    else toast(msg ? `${msg} +${n} XP` : `+${n} XP`);
  }
  const skillDone = (id, sk) => !!(S.topics[tkey(id)] && S.topics[tkey(id)][sk + 'Done']);
  const topicPct = id => SKILLS.filter(s => skillDone(id, s.id)).length / SKILLS.length;
  function markDone(t, sk) {
    const p = tp(t.id);
    if (!p[sk + 'Done']) { p[sk + 'Done'] = true; save(); addXP(20, '✅ Hoàn thành kỹ năng!'); refreshTabs(t); }
  }

  function updateHeader() {
    $('#streak').textContent = shownStreak();
    $('#xp').textContent = S.xp;
    const lb = $('#langBtn'); if (lb) { lb.textContent = L.flag; lb.title = 'Đang học ' + L.name + ' – bấm để đổi'; }
    document.body.dataset.lang = L.id;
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
  function renderHome() {
    const next = L.topics.find(t => topicPct(t.id) < 1) || L.topics[0];
    const startBasics = !bp().visited;
    const tip = dailyPhrase();
    const goalPct = Math.min(100, todayXP() / S.goal * 100);
    const learned = L.topics.flatMap(t => t.vocab).filter(isKnown).length;
    const doneTopics = L.topics.filter(t => topicPct(t.id) === 1).length;
    app.innerHTML = `
    <div class="lang-switch">${CODES.map(c => `<a class="lang-opt ${c === L.id ? 'on' : ''}" href="#/${c}"><span class="flag">${LANGS[c].flag}</span><span><b>${LANGS[c].name}</b><small class="cjk">${LANGS[c].native}</small></span></a>`).join('')}</div>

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
        <a class="btn" href="${href('review')}">⚡ Ôn tập nhanh</a>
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

    ${needBackup() ? `<section class="card backup-reminder">
      <div><b>💾 Đã lâu bạn chưa sao lưu tiến độ</b>
      <div class="muted small">Sao lưu để không mất dữ liệu khi đổi máy hoặc xóa lịch sử trình duyệt.</div></div>
      <div class="row" style="margin:0"><button class="btn small primary" id="bkNow">⬇️ Sao lưu ngay</button><button class="btn small" id="bkLater">Để sau</button></div>
    </section>` : ''}

    <h2 class="section-title">🌱 Bắt đầu từ con số 0</h2>
    <div class="grid">${basicsCard()}${L.topics.slice(0, 3).map(topicCard).join('')}</div>

    <h2 class="section-title">📚 Chủ đề giao tiếp <span class="pill">Sơ cấp</span></h2>
    <div class="grid">${L.topics.slice(3).filter(t => !t.group).map(topicCard).join('')}</div>

    <h2 class="section-title">✈️ Du lịch & đi lại <span class="pill">Mới</span></h2>
    <div class="grid">${tripTopics().map(topicCard).join('')}</div>

    <h2 class="section-title">🧳 Cuộc sống hằng ngày</h2>
    <div class="grid">${L.topics.filter(t => t.group === 'more').map(topicCard).join('')}</div>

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
      <p class="muted small">💡 Mẹo: bấm 🐢 để nghe chậm. Lúc đầu cứ để hiện ${L.id === 'zh' ? 'pinyin' : 'phiên âm'}; khi đã quen thì tắt đi trong ⚙️ để luyện đọc chữ thật.</p>
      <p class="muted small">🔄 Đổi giữa tiếng Trung và tiếng Hàn bằng nút cờ ở trên cùng. Tiến độ hai thứ tiếng được lưu riêng.</p>
    </section>`;
    const bn = $('#bkNow');
    if (bn) {
      bn.onclick = () => { exportFile(); renderHome(); };
      $('#bkLater').onclick = () => { S.backupSnooze = new Date().toISOString(); save(); renderHome(); };
    }
  }
  function needBackup() {
    if (S.xp < 50) return false;
    const days = iso => iso ? (Date.now() - new Date(iso).getTime()) / 86400000 : Infinity;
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
    const nt = L.topics[L.topics.indexOf(t) + 1];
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
        </div>${list()}`;
      $('#card').onclick = () => { flipped = !flipped; $('#card').classList.toggle('flipped', flipped); };
      $('#no').onclick = () => { S.known[wkey(w)] = false; delete S.half[wkey(w)]; save(); i++; flipped = false; draw(); };
      $('#half').onclick = () => {
        S.known[wkey(w)] = false; S.half[wkey(w)] = true; save();
        if (!again.has(w.w)) { again.add(w.w); words = words.concat([w]); toast('🤔 Thẻ này sẽ hiện lại một lần cuối lượt', 1800); }
        i++; flipped = false; draw();
      };
      $('#yes').onclick = () => {
        delete S.half[wkey(w)];
        if (!isKnown(w)) { S.known[wkey(w)] = true; addXP(1); } else save();
        i++; flipped = false; draw();
      };
      speak(w.w);
    }
    draw();
  }

  // ----- Bộ chạy bài tập dùng chung -----
  // build() trả về danh sách câu hỏi: {type:'mcq'|'type'|'order', prompt, audio?, text?, ...}
  function runQuiz(box, build, onDone, title) {
    let qs = build(), i = 0, score = 0;
    function finish() {
      const pct = score / qs.length;
      box.innerHTML = `<div class="center">
        <div class="emoji">${pct >= 0.8 ? '🏆' : pct >= 0.6 ? '👍' : '💪'}</div>
        <h3>Kết quả: ${score}/${qs.length}</h3>
        <p class="muted">${pct >= 0.8 ? 'Tuyệt vời!' : pct >= 0.6 ? 'Khá tốt! Tiếp tục nhé.' : 'Không sao, làm lại lần nữa sẽ tốt hơn!'}</p>
        <div class="row center"><button class="btn" id="qAgain">🔁 Làm lại</button><span id="qAfter"></span></div></div>`;
      $('#qAgain', box).onclick = () => { qs = build(); i = 0; score = 0; draw(); };
      if (onDone) onDone(pct, $('#qAfter', box));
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
        if (ok) { score++; addXP(2); }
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
          const tail = `<div>Đáp án: <b class="cjk">${esc(disp(q.answer))}</b> <button class="mini" data-say="${esc(q.answer)}">🔊</button></div><div class="small">${esc(q.phon)}</div>`;
          if (s === 1) { lock(); answered(true, '🎉 Chính xác! ' + tail); speak(q.answer); }
          else if (s >= 0.85) { lock(); answered(true, '👌 Gần đúng – chú ý chính tả nhé. ' + tail, 'near'); }
          else if (tries === 0) { tries++; fb.className = 'feedback bad'; fb.innerHTML = '❌ Chưa đúng, thử lại một lần nữa (có thể bấm 💡 Gợi ý).'; inp.select(); }
          else { lock(); answered(false, '❌ Chưa đúng. ' + tail); }
        };
        const lock = () => { inp.disabled = true; $('#chk', body).disabled = true; $('#hintB', body).disabled = true; };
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
      <div class="seg"><button class="seg-btn active" data-m="order">🧩 Sắp xếp câu</button><button class="seg-btn" data-m="type">⌨️ Gõ câu</button><button class="seg-btn" data-m="hand">🖌️ Tập viết chữ</button></div>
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
          return window.HanziWriter.create(el, ch, { width: size, height: size, padding: 6, showOutline: true, showCharacter: false, strokeAnimationSpeed: 1, delayBetweenStrokes: 250, strokeColor: '#3b2a1e', outlineColor: '#e3d3bb', drawingColor: '#8b5a2b', highlightColor: '#c8792f', charDataLoader: (c, ok, err) => hwData(c).then(ok, err) });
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
    ctx.scale(2, 2); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#8b5a2b';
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
    }), (pct) => { if (pct >= 0.8) addXP(5, '⚡ Ôn tập giỏi!'); }, '⚡ Ôn tập nhanh');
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
    $('#rate').value = S.settings.rate; $('#rateVal').textContent = S.settings.rate;
    $('#goalSel').value = S.goal;
    $('#phonChk').checked = !!S.settings.phon;
    $('#backupInfo').textContent = S.lastBackup ? 'Lần sao lưu gần nhất: ' + new Date(S.lastBackup).toLocaleString('vi-VN') : 'Bạn chưa sao lưu lần nào.';
    phonAtOpen = S.settings.phon;
    $('#settings').showModal();
  }
  let phonAtOpen = null;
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
      S = normalizeState(d); L = LANGS[S.lang]; save(); updateHeader();
      $('#settings').close(); toast('✅ Đã khôi phục tiến độ', 2200); route();
    } catch (e) { toast('⚠️ File/mã sao lưu không hợp lệ', 2500); }
  }
  function initSettings() {
    $('#openSettings').onclick = openSettings;
    $('#langBtn').onclick = () => { const nx = CODES[(CODES.indexOf(L.id) + 1) % CODES.length]; location.hash = '#/' + nx; };
    CODES.forEach(c => {
      const sel = $('#voice_' + c);
      sel.onchange = () => { S.settings.voice[c] = sel.value; save(); };
      $('#test_' + c).onclick = () => speak(c === 'zh' ? '你好！我是你的汉语老师。' : '안녕하세요! 저는 한국어 선생님이에요.', { lang: c });
    });
    $('#rate').oninput = e => { S.settings.rate = +e.target.value; $('#rateVal').textContent = S.settings.rate; save(); };
    $('#goalSel').onchange = e => { S.goal = +e.target.value; save(); };
    $('#phonChk').onchange = e => { S.settings.phon = e.target.checked; save(); };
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
      if (!confirm('Xóa toàn bộ tiến độ (cả tiếng Trung và tiếng Hàn)? Không thể hoàn tác.')) return;
      S = fresh(); S.lang = L.id; save(); updateHeader(); $('#settings').close(); route();
    };
    $('#settings').addEventListener('click', e => { if (e.target.id === 'settings') $('#settings').close(); });
    $('#settings').addEventListener('close', () => { if (phonAtOpen !== S.settings.phon) route(); });
  }

  // ---------------- Khởi động ----------------
  initSettings();
  updateHeader();
  route();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
