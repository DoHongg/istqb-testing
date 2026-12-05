/* ISTQB CTFL v4.0 bilingual study & exam app — vanilla JS, works from file:// */
(function () {
  'use strict';

  // ---------- Data files (loaded as classic scripts; missing files are tolerated) ----------
  const DATA_FILES = [
    'data/syllabus-ch0.js', 'data/syllabus-ch1.js', 'data/syllabus-ch2.js', 'data/syllabus-ch3.js',
    'data/syllabus-ch4.js', 'data/syllabus-ch5.js', 'data/syllabus-ch6.js', 'data/syllabus-ch8.js',
    'data/exam-A.js', 'data/exam-A-extra.js', 'data/exam-B.js', 'data/exam-C.js', 'data/exam-D.js'
  ];

  // Official CTFL v4.0 exam structure: 40 questions, pass 26 (65%), 60 min (+25% non-native).
  const EXAM_Q = 40, PASS_MARK = 26, BASE_MIN = 60;
  const DIST = { 1: 8, 2: 6, 3: 4, 4: 11, 5: 9, 6: 2 };
  const CHAPTERS = {
    0: { en: 'Introduction', vi: 'Giới thiệu' },
    1: { en: 'Fundamentals of Testing', vi: 'Nền tảng của kiểm thử' },
    2: { en: 'Testing Throughout the SDLC', vi: 'Kiểm thử trong suốt vòng đời phát triển phần mềm' },
    3: { en: 'Static Testing', vi: 'Kiểm thử tĩnh' },
    4: { en: 'Test Analysis and Design', vi: 'Phân tích và thiết kế kiểm thử' },
    5: { en: 'Managing the Test Activities', vi: 'Quản lý các hoạt động kiểm thử' },
    6: { en: 'Test Tools', vi: 'Công cụ kiểm thử' },
    8: { en: 'Appendix A – K-levels', vi: 'Phụ lục A – Cấp độ nhận thức' }
  };

  // Senior tester advice per chapter (used in evaluation)
  const ADVICE = {
    1: 'Ôn lại 7 nguyên tắc kiểm thử, phân biệt rõ error → defect → failure → root cause, kiểm thử vs debug, các hoạt động kiểm thử (planning → completion), testware tương ứng, vai trò test management vs testing, whole-team approach và tính độc lập của kiểm thử. Đề hay bẫy bằng các từ "luôn", "đảm bảo", "chứng minh không có lỗi".',
    2: 'Nắm chắc mối liên hệ SDLC – kiểm thử (sequential, iterative, Agile), TDD/ATDD/BDD, DevOps & shift-left, retrospective. Phân biệt test level (component, integration, system, acceptance) với test type (functional, non-functional, black-box, white-box), confirmation vs regression testing, và trigger của maintenance testing.',
    3: 'Hiểu giá trị của kiểm thử tĩnh (phát hiện sớm, lỗi không thể tìm bằng dynamic testing), quy trình review 5 bước, vai trò (manager, author, moderator, scribe, reviewer, review leader) và 4 loại review: informal, walkthrough, technical review, inspection — inspection là formal nhất và có thu thập metrics.',
    4: 'Đây là chương K3 nặng điểm nhất. Luyện tay: phân vùng tương đương (EP), giá trị biên 2-value/3-value (BVA), bảng quyết định, chuyển trạng thái (all states / valid transitions / all transitions), statement & branch coverage. Ngoài ra: error guessing, exploratory, checklist-based và collaboration-based (user story 3C, INVEST, acceptance criteria, ATDD). Mỗi bài tính toán hãy vẽ ra giấy trước khi chọn đáp án.',
    5: 'Ôn test plan, entry/exit criteria (DoR/DoD), kỹ thuật ước lượng (ratio, extrapolation, Wideband Delphi, three-point: E=(a+4m+b)/6, SD=(b−a)/6), ưu tiên test case theo risk/coverage/requirements, test pyramid, testing quadrants, risk = likelihood × impact, product vs project risk, metrics, test report, configuration management và nội dung defect report.',
    6: 'Nhớ các nhóm công cụ (management, static, design & implementation, execution & coverage, non-functional, DevOps, collaboration, scalability/standardization) cùng lợi ích và rủi ro của tự động hóa (kỳ vọng phi thực tế, đánh giá thấp chi phí bảo trì, phụ thuộc vendor…).'
  };

  // ---------- State ----------
  const LS = {
    get(k, d) { try { const v = localStorage.getItem('ctfl.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('ctfl.' + k, JSON.stringify(v)); } catch { /* quota */ } }
  };
  let lang = LS.get('lang', 'both');
  const Q = new Map();          // qid -> question (+ setId)
  let SETS = [];                // official sets
  let COMPOSED = [];            // generated full exams
  let timerId = null;

  // ---------- Helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const strip = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const fmtTime = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), r = s % 60; return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`; };
  const fmtDate = t => new Date(t).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const chName = (n, l = 'vi') => (CHAPTERS[n] || {})[l] || ('Chương ' + n);
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); }

  // Bilingual render. obj = {en, vi}
  function bi(obj, tag = 'p', cls = '') {
    if (!obj) return '';
    const en = obj.en ?? '', vi = obj.vi ?? '';
    return `<div class="bi ${cls}"><${tag} class="en"><span class="tag-lang">EN</span>${en}</${tag}>` +
      (vi ? `<${tag} class="vi"><span class="tag-lang">VI</span>${vi}</${tag}>` : '') + `</div>`;
  }
  // Inline bilingual (title-like), no tags
  const biInline = (o, sep = '') => o ? `<span class="en">${o.en ?? ''}</span>${sep}<span class="vi">${o.vi ?? ''}</span>` : '';
  const T = o => o ? (lang === 'en' ? o.en : (o.vi || o.en)) : '';

  // Seeded RNG for reproducible composed exams
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(arr, r = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function loadScript(src) {
    return new Promise(res => { const s = document.createElement('script'); s.src = src; s.onload = () => res(true); s.onerror = () => res(false); document.head.appendChild(s); });
  }

  // ---------- Data prep ----------
  function prepData() {
    const chs = (window.SYLLABUS_CHAPTERS || []).sort((a, b) => a.id - b.id);
    chs.forEach(c => { if (c.title) CHAPTERS[c.id] = c.title; });
    SETS = (window.EXAM_SETS || []).slice().sort((a, b) => (a.id.includes('extra') - b.id.includes('extra')) || a.id.localeCompare(b.id));
    SETS.forEach(set => set.questions.forEach(q => {
      q.setId = set.id;
      q.ch = q.ch || parseInt(String(q.lo || '').replace(/^FL-/, ''), 10) || 0;
      q.pick = q.pick || (q.answer || []).length || 1;
      Q.set(q.id, q);
    }));
    buildComposed();
  }

  // Build full-length composed exams from the whole pool following the official chapter distribution,
  // with as little overlap between them as the pool allows.
  function buildComposed() {
    const pool = {}; for (const c in DIST) pool[c] = [];
    Q.forEach(q => { if (pool[q.ch]) pool[q.ch].push(q.id); });
    const r = rng(2026);
    for (const c in pool) pool[c] = shuffle(pool[c], r);
    const enough = Object.keys(DIST).every(c => pool[c].length >= DIST[c]);
    if (!enough) { COMPOSED = []; return; }
    const n = Math.max(1, Math.min(6, Math.floor(Math.min(...Object.keys(DIST).map(c => pool[c].length / DIST[c])))));
    COMPOSED = [];
    for (let i = 0; i < Math.max(n, 4); i++) {
      const ids = [];
      for (const c in DIST) for (let k = 0; k < DIST[c]; k++) ids.push(pool[c][(i * DIST[c] + k) % pool[c].length]);
      COMPOSED.push({ id: 'M' + (i + 1), title: { en: `Mock Exam ${i + 1}`, vi: `Đề tổng hợp ${i + 1}` }, qids: ids, composed: true });
    }
  }

  function examById(id) {
    if (id === 'random') {
      const ids = [];
      for (const c in DIST) { const p = [...Q.values()].filter(q => q.ch == c).map(q => q.id); ids.push(...shuffle(p).slice(0, DIST[c])); }
      return { id: 'random', title: { en: 'Random Exam', vi: 'Đề ngẫu nhiên' }, qids: ids, composed: true };
    }
    if (id.startsWith('ch')) {
      const c = +id.slice(2);
      return { id, title: { en: `Practice – Chapter ${c}`, vi: `Luyện tập – Chương ${c}: ${chName(c)}` }, qids: [...Q.values()].filter(q => q.ch === c).map(q => q.id), practiceOnly: true };
    }
    if (id === 'wrong') {
      const ids = [...new Set(LS.get('wrongBank', []))].filter(x => Q.has(x));
      return { id, title: { en: 'Review my mistakes', vi: 'Ôn lại các câu đã làm sai' }, qids: ids, practiceOnly: true };
    }
    const c = COMPOSED.find(e => e.id === id); if (c) return c;
    const s = SETS.find(e => e.id === id);
    if (s) return { id: s.id, title: s.title, version: s.version, qids: s.questions.map(q => q.id), official: true, extra: s.id.includes('extra') };
    return null;
  }

  // ---------- Router ----------
  const routes = [
    [/^#?\/?$/, viewHome],
    [/^#\/syllabus\/(\d+)$/, viewSyllabus],
    [/^#\/exams$/, viewExams],
    [/^#\/exam\/([\w-]+)$/, viewExamStart],
    [/^#\/run$/, viewRun],
    [/^#\/result\/([\w]+)$/, viewResult],
    [/^#\/history$/, viewHistory],
    [/^#\/search$/, viewSearch]
  ];
  function route() {
    clearInterval(timerId);
    const h = location.hash.split('?')[0] || '#/';
    const main = $('#main');
    const go = () => {
      for (const [re, fn] of routes) { const m = h.match(re); if (m) { fn(main, ...m.slice(1)); break; } }
      $$('.mainnav a').forEach(a => a.classList.toggle('active', h.startsWith('#/' + a.dataset.nav) || (a.dataset.nav === 'home' && (h === '#/' || h === ''))));
      applyLang();
    };
    if (document.startViewTransition && !h.startsWith('#/run')) document.startViewTransition(go); else go();
    if (!h.startsWith('#/syllabus')) window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function applyLang() {
    document.body.classList.remove('lang-en', 'lang-vi', 'lang-both');
    document.body.classList.add('lang-' + lang);
    $$('.seg [data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  }

  // ---------- Views: Home ----------
  function viewHome(main) {
    const chs = window.SYLLABUS_CHAPTERS || [];
    const hist = LS.get('history', []);
    const read = LS.get('read', {});
    const best = hist.filter(h => h.full).reduce((m, h) => Math.max(m, h.score), 0);
    const secsTotal = chs.reduce((n, c) => n + (c.sections || []).length, 0);
    const secsRead = Object.keys(read).length;
    main.innerHTML = `
      <section class="hero">
        <div class="eyebrow">ISTQB® Certified Tester Foundation Level · Syllabus v4.0.1</div>
        <h1>Học giáo trình & luyện đề <span>CTFL v4.0</span> song ngữ</h1>
        <p>Toàn bộ giáo trình được chia theo chương, mục — mỗi đoạn tiếng Anh có bản dịch tiếng Việt ngay bên dưới. Bộ đề mẫu chính thức A–D và các đề tổng hợp theo đúng cấu trúc thi thật, chấm điểm và nhận xét dưới góc nhìn một Senior Tester.</p>
        <div class="row">
          <a class="btn primary" href="#/syllabus/1">Bắt đầu học</a>
          <a class="btn" href="#/exams">Vào phòng thi</a>
        </div>
        <div class="stats">
          <div class="stat"><b>${chs.filter(c => c.id >= 1 && c.id <= 6).length}/6</b><span>chương giáo trình</span></div>
          <div class="stat"><b>${secsRead}/${secsTotal}</b><span>mục đã học</span></div>
          <div class="stat"><b>${Q.size}</b><span>câu hỏi chính thức</span></div>
          <div class="stat"><b>${SETS.length + COMPOSED.length}</b><span>đề thi</span></div>
          <div class="stat"><b>${best ? best + '/40' : '—'}</b><span>điểm cao nhất</span></div>
        </div>
      </section>
      <h2 class="section-title">Giáo trình theo chương</h2>
      <div class="grid g-auto">
        ${chs.map(c => {
          const n = (c.sections || []).length, d = (c.sections || []).filter(s => read[c.id + ':' + s.id]).length;
          return `<a class="card ch-card" href="#/syllabus/${c.id}">
            <span class="ch-num">${c.id === 0 ? 'INTRO' : c.id === 8 ? 'APPENDIX A' : 'CHƯƠNG ' + c.id}${c.minutes ? ' · ' + c.minutes + ' phút' : ''}</span>
            <h3>${esc(c.title.en)}</h3><div class="vi-t">${esc(c.title.vi)}</div>
            <div class="bar"><i style="width:${pct(d, n)}%"></i></div>
            <small class="muted">${d}/${n} mục · ${(c.objectives || []).length} mục tiêu học tập${DIST[c.id] ? ' · ' + DIST[c.id] + ' câu/đề' : ''}</small>
          </a>`;
        }).join('') || '<div class="empty">Chưa có dữ liệu giáo trình.</div>'}
      </div>
      <h2 class="section-title">Cấu trúc đề thi CTFL v4.0</h2>
      <div class="card">
        <div class="row" style="gap:28px">
          <div><b style="font-size:1.4rem">40</b> <span class="muted">câu trắc nghiệm</span></div>
          <div><b style="font-size:1.4rem">60′</b> <span class="muted">(+25% = 75′ nếu không thi bằng tiếng mẹ đẻ)</span></div>
          <div><b style="font-size:1.4rem">26/40</b> <span class="muted">điểm đạt (65%)</span></div>
        </div>
        <div style="margin-top:14px">${distBar(DIST)}</div>
      </div>`;
  }
  function distBar(d) {
    const total = Object.values(d).reduce((a, b) => a + b, 0);
    return `<div class="dist">${Object.entries(d).map(([c, n]) => `<i class="c${c}" style="width:${n / total * 100}%" title="Chương ${c}: ${n} câu"></i>`).join('')}</div>
      <div class="legend" style="margin-top:8px">${Object.entries(d).map(([c, n]) => `<span style="--c:var(--c${c})" class="lg${c}">Ch.${c}: ${n}</span>`).join('')}</div>`;
  }

  // ---------- Views: Syllabus ----------
  function renderBlock(b) {
    switch (b.t) {
      case 'ul': case 'ol':
        return `<${b.t} class="bi-list">${(b.items || []).map(i => `<li>${bi(i, 'div')}</li>`).join('')}</${b.t}>`;
      case 'table':
        return `<div class="tbl-wrap"><table><thead><tr>${(b.head || []).map(h => `<th>${biInline(h)}</th>`).join('')}</tr></thead><tbody>${(b.rows || []).map(r => `<tr>${r.map(c => `<td>${biInline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'note':
        return `<div class="note">${bi(b, 'div')}</div>`;
      case 'h3': case 'h4':
        return `<${b.t}>${biInline(b, '<br>')}</${b.t}>`;
      default:
        return bi(b, 'p');
    }
  }
  function viewSyllabus(main, id) {
    id = +id;
    const chs = (window.SYLLABUS_CHAPTERS || []);
    const ch = chs.find(c => c.id === id);
    if (!ch) { main.innerHTML = `<div class="empty">Không tìm thấy chương ${id}. <a href="#/">Về trang chủ</a></div>`; return; }
    const read = LS.get('read', {});
    const idx = chs.indexOf(ch), prev = chs[idx - 1], next = chs[idx + 1];
    const qCount = [...Q.values()].filter(q => q.ch === id).length;
    main.innerHTML = `
      <div class="syl">
        <aside class="card toc" aria-label="Mục lục">
          <input type="search" id="tocFilter" placeholder="Tìm trong giáo trình… (Enter)" aria-label="Tìm trong giáo trình">
          ${chs.map(c => `
            <a class="chap ${c.id === id ? 'active' : ''}" href="#/syllabus/${c.id}">${c.id >= 1 && c.id <= 6 ? c.id + '. ' : ''}${esc(T(c.title))}</a>
            ${c.id === id ? `<div class="secs">${(c.sections || []).map(s => `<a data-go="sec-${esc(s.id)}" class="l${s.level} ${read[c.id + ':' + s.id] ? 'done' : ''}">${esc(s.id)} ${esc(T(s.title))}</a>`).join('')}</div>` : ''}
          `).join('')}
        </aside>
        <article class="card article">
          <div class="eyebrow">${id === 0 ? 'Introduction' : id === 8 ? 'Appendix' : 'Chapter ' + id}${ch.minutes ? ' · ' + ch.minutes + ' minutes' : ''}</div>
          <h1>${esc(ch.title.en)}<span class="vi">${esc(ch.title.vi)}</span></h1>
          ${qCount ? `<div class="row" style="margin:6px 0 10px"><a class="btn sm primary" href="#/exam/ch${id}">Luyện ${qCount} câu hỏi của chương này</a></div>` : ''}
          ${(ch.keywords || []).length ? `<h3>Keywords · Thuật ngữ</h3><div class="kw">${ch.keywords.map(k => `<span class="chip">${esc(k.en)}<span class="vi"> · <i>${esc(k.vi)}</i></span></span>`).join('')}</div>` : ''}
          ${(ch.objectives || []).length ? `<h3>Learning Objectives · Mục tiêu học tập</h3><ul class="objs">${ch.objectives.map(o => `<li><div><code>${esc(o.code)}</code><br><span class="chip ${String(o.k).toLowerCase()}">${esc(o.k)}</span></div>${bi(o, 'div')}</li>`).join('')}</ul>` : ''}
          ${(ch.sections || []).map(s => `
            <section id="sec-${esc(s.id)}" data-sec="${esc(s.id)}">
              <${s.level === 3 ? 'h3' : 'h2'}><span class="sec-id">${esc(s.id)}</span>${esc(s.title.en)}<span class="vi">${esc(s.title.vi)}</span></${s.level === 3 ? 'h3' : 'h2'}>
              ${(s.blocks || []).map(renderBlock).join('')}
              <button class="btn sm ghost mark-read" data-read="${id}:${esc(s.id)}">${read[id + ':' + s.id] ? '✓ Đã học' : 'Đánh dấu đã học'}</button>
            </section>`).join('')}
          <div class="pager">
            ${prev ? `<a class="btn" href="#/syllabus/${prev.id}">← ${esc(T(prev.title))}</a>` : '<span></span>'}
            ${next ? `<a class="btn primary" href="#/syllabus/${next.id}">${esc(T(next.title))} →</a>` : `<a class="btn primary" href="#/exams">Vào phòng thi →</a>`}
          </div>
        </article>
      </div>`;
    $$('[data-go]', main).forEach(a => a.addEventListener('click', () => document.getElementById(a.dataset.go)?.scrollIntoView({ behavior: 'smooth' })));
    $$('[data-read]', main).forEach(b => b.addEventListener('click', () => {
      const r = LS.get('read', {}); const k = b.dataset.read;
      if (r[k]) delete r[k]; else r[k] = Date.now();
      LS.set('read', r); b.textContent = r[k] ? '✓ Đã học' : 'Đánh dấu đã học';
      $(`[data-go="sec-${CSS.escape(k.split(':')[1])}"]`, main)?.classList.toggle('done', !!r[k]);
    }));
    $('#tocFilter', main).addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) location.hash = '#/search?q=' + encodeURIComponent(e.target.value.trim()); });
    // Highlight current section in TOC
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { $$('.secs a', main).forEach(a => a.classList.toggle('cur', a.dataset.go === en.target.id)); }
    }), { rootMargin: '-20% 0px -70% 0px' });
    $$('section[data-sec]', main).forEach(s => io.observe(s));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ---------- Views: Search ----------
  function viewSearch(main) {
    const q = decodeURIComponent((location.hash.split('?q=')[1] || '')).trim();
    const needle = q.toLowerCase();
    const res = [];
    if (needle.length >= 2) {
      (window.SYLLABUS_CHAPTERS || []).forEach(c => (c.sections || []).forEach(s => {
        const txt = [s.title.en, s.title.vi, ...(s.blocks || []).flatMap(b => b.items ? b.items.flatMap(i => [i.en, i.vi]) : [b.en, b.vi])].map(strip).join(' ');
        const i = txt.toLowerCase().indexOf(needle);
        if (i >= 0) res.push({ kind: 'Giáo trình', href: `#/syllabus/${c.id}`, sec: s.id, title: `${s.id} ${T(s.title)}`, snip: txt.slice(Math.max(0, i - 80), i + 140) });
      }));
      Q.forEach(x => {
        const txt = strip([x.q.en, x.q.vi, ...x.options.flatMap(o => [o.en, o.vi])].join(' '));
        const i = txt.toLowerCase().indexOf(needle);
        if (i >= 0) res.push({ kind: 'Câu hỏi', href: `#/exam/${x.setId}`, title: `Đề ${x.setId} · Câu ${x.num} · ${x.lo}`, snip: txt.slice(Math.max(0, i - 80), i + 140) });
      });
    }
    const hl = s => esc(s).replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`);
    main.innerHTML = `<div class="page-head"><div><div class="eyebrow">Tìm kiếm</div><h1>“${esc(q)}”</h1></div>
      <form id="sf" class="row"><input id="sq" class="btn" style="cursor:text;min-width:260px" value="${esc(q)}" placeholder="Từ khóa EN hoặc VI"><button class="btn primary">Tìm</button></form></div>
      <p class="muted">${res.length} kết quả</p>
      <div class="search-res">${res.slice(0, 120).map(r => `<a class="card" href="${r.href}" ${r.sec ? `data-sec="${esc(r.sec)}"` : ''}><span class="chip">${r.kind}</span> <b>${esc(r.title)}</b><div class="muted">…${hl(r.snip)}…</div></a>`).join('')}</div>`;
    $('#sf', main).addEventListener('submit', e => { e.preventDefault(); location.hash = '#/search?q=' + encodeURIComponent($('#sq').value.trim()); });
    $$('a[data-sec]', main).forEach(a => a.addEventListener('click', () => { const sec = a.dataset.sec; setTimeout(() => document.getElementById('sec-' + sec)?.scrollIntoView(), 250); }));
  }

  // ---------- Views: Exams list ----------
  function examDist(qids) { const d = {}; qids.forEach(id => { const c = Q.get(id)?.ch; if (c) d[c] = (d[c] || 0) + 1; }); return d; }
  function bestFor(id) { return LS.get('history', []).filter(h => h.examId === id).reduce((m, h) => Math.max(m, h.pct), -1); }
  function examCard(e, desc) {
    const best = bestFor(e.id);
    const active = LS.get('active', null);
    return `<div class="card exam-card">
      <div class="meta">${e.official ? '<span class="chip k1">Chính thức ISTQB</span>' : e.composed ? '<span class="chip k2">Tổng hợp</span>' : '<span class="chip">Luyện tập</span>'}
        <span class="chip">${e.qids.length} câu</span>${e.version ? `<span class="chip">v${esc(e.version)}</span>` : ''}
        ${best >= 0 ? `<span class="chip ${best >= 65 ? 'ok' : 'bad'}">Tốt nhất ${best}%</span>` : ''}</div>
      <h3>${esc(e.title.vi)}</h3><div class="muted" style="margin-top:-8px">${esc(e.title.en)}</div>
      ${desc ? `<p class="muted" style="margin:0">${desc}</p>` : ''}
      ${distBar(examDist(e.qids))}
      <div class="actions"><a class="btn primary sm" href="#/exam/${e.id}">${active && active.examId === e.id ? 'Tiếp tục' : 'Bắt đầu'}</a></div>
    </div>`;
  }
  function viewExams(main) {
    const off = SETS.map(s => examById(s.id));
    const wrong = examById('wrong');
    main.innerHTML = `
      <div class="page-head"><div><div class="eyebrow">Phòng thi</div><h1>Bộ đề CTFL v4.0</h1>
        <p class="muted" style="margin:6px 0 0">Đề chính thức lấy từ istqb.org (Sample Exam A–D). Đề tổng hợp được ghép từ toàn bộ ngân hàng câu hỏi theo đúng phân bố chương của đề thật.</p></div>
        <a class="btn" href="#/exam/random">🎲 Tạo đề ngẫu nhiên</a></div>
      ${LS.get('active', null) ? `<div class="card row" style="margin-bottom:18px;justify-content:space-between"><span>Bạn có một bài thi đang làm dở: <b>${esc(LS.get('active').title.vi)}</b></span><a class="btn primary sm" href="#/run">Tiếp tục làm bài</a></div>` : ''}
      <h2 class="section-title">Đề mẫu chính thức ISTQB</h2>
      <div class="grid g-auto">${off.map(e => examCard(e, e.extra ? 'Bộ câu hỏi bổ sung (không đủ cấu trúc đề) – phù hợp để luyện tập thêm.' : '')).join('') || '<div class="empty">Chưa có dữ liệu đề.</div>'}</div>
      <h2 class="section-title">Đề thi tổng hợp (40 câu, cấu trúc chuẩn)</h2>
      <div class="grid g-auto">${COMPOSED.map(e => examCard(e, 'Trộn từ đề A, B, C, D và câu bổ sung, ít trùng lặp giữa các đề.')).join('') || '<div class="empty">Cần đủ dữ liệu đề để tạo đề tổng hợp.</div>'}</div>
      <h2 class="section-title">Luyện theo chương</h2>
      <div class="grid g-auto">${[1, 2, 3, 4, 5, 6].map(c => {
        const n = [...Q.values()].filter(q => q.ch === c).length;
        return `<a class="card ch-card" href="#/exam/ch${c}"><span class="ch-num">CHƯƠNG ${c}</span><h3>${esc(chName(c, 'vi'))}</h3><small class="muted">${n} câu · có giải thích ngay sau mỗi câu</small></a>`;
      }).join('')}
      ${wrong.qids.length ? `<a class="card ch-card" href="#/exam/wrong"><span class="ch-num">SỔ LỖI SAI</span><h3>Ôn lại ${wrong.qids.length} câu đã làm sai</h3><small class="muted">Câu trả lời đúng sẽ được gỡ khỏi sổ</small></a>` : ''}</div>`;
  }

  // ---------- Views: Exam start ----------
  function viewExamStart(main, id) {
    const e = examById(id);
    if (!e || !e.qids.length) { main.innerHTML = `<div class="empty">Không tìm thấy đề hoặc đề chưa có câu hỏi. <a href="#/exams">Quay lại</a></div>`; return; }
    const active = LS.get('active', null);
    const practiceOnly = e.practiceOnly;
    main.innerHTML = `
      <div class="start">
        <div class="card">
          <div class="eyebrow">${e.official ? 'Đề chính thức ISTQB' : e.composed ? 'Đề tổng hợp' : 'Luyện tập'}</div>
          <h1 style="margin:4px 0 0">${esc(e.title.vi)}</h1><div class="muted">${esc(e.title.en)}</div>
          <div class="facts">
            <div class="stat"><b>${e.qids.length}</b><span>câu hỏi</span></div>
            <div class="stat"><b>${Math.ceil(e.qids.length * 0.65)}</b><span>câu đúng để đạt (65%)</span></div>
            <div class="stat"><b>${Math.round(BASE_MIN * e.qids.length / EXAM_Q)}′</b><span>thời gian chuẩn</span></div>
          </div>
          ${distBar(examDist(e.qids))}
          <form id="startForm">
            <h3 style="margin-top:22px">Chế độ</h3>
            <div class="opt-group">
              ${practiceOnly ? '' : `<label class="radio-card"><input type="radio" name="mode" value="exam" checked><span><b>Thi thật</b><small>Tính giờ, không xem đáp án cho tới khi nộp bài. Có nhận xét chi tiết của Senior Tester.</small></span></label>`}
              <label class="radio-card"><input type="radio" name="mode" value="practice" ${practiceOnly ? 'checked' : ''}><span><b>Luyện tập</b><small>Không giới hạn thời gian, chấm và giải thích ngay sau từng câu.</small></span></label>
            </div>
            <div id="timeOpts" ${practiceOnly ? 'hidden' : ''}>
              <h3>Thời gian</h3>
              <div class="opt-group">
                <label class="radio-card"><input type="radio" name="time" value="1.25" checked><span><b>${Math.round(BASE_MIN * 1.25 * e.qids.length / EXAM_Q)} phút</b><small>Thi bằng ngôn ngữ không phải tiếng mẹ đẻ (+25%) — áp dụng cho thí sinh Việt Nam thi đề tiếng Anh.</small></span></label>
                <label class="radio-card"><input type="radio" name="time" value="1"><span><b>${Math.round(BASE_MIN * e.qids.length / EXAM_Q)} phút</b><small>Thời gian chuẩn.</small></span></label>
              </div>
            </div>
            <label class="row" style="margin:8px 0 18px"><input type="checkbox" name="shuffle"> Xáo trộn thứ tự câu hỏi</label>
            <div class="row">
              <button class="btn primary">Bắt đầu làm bài</button>
              ${active && active.examId === e.id ? `<a class="btn" href="#/run">Tiếp tục bài đang làm</a>` : ''}
              <a class="btn ghost" href="#/exams">Quay lại</a>
            </div>
          </form>
        </div>
      </div>`;
    const f = $('#startForm', main);
    f.addEventListener('change', () => { $('#timeOpts', main).hidden = f.mode.value === 'practice'; });
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const cur = LS.get('active', null);
      if (cur && cur.examId !== e.id && !confirm('Bài thi đang làm dở sẽ bị hủy. Tiếp tục?')) return;
      const mode = f.mode.value;
      const qids = f.shuffle.checked ? shuffle(e.qids) : e.qids.slice();
      const run = {
        id: uid(), examId: e.id, title: e.title, mode, qids, answers: {}, checked: {}, flags: {}, times: {},
        cur: 0, start: Date.now(), limit: mode === 'exam' ? Math.round(BASE_MIN * +f.time.value * qids.length / EXAM_Q) * 60 : 0,
        full: !!(e.official && !e.extra || e.composed) && qids.length === EXAM_Q
      };
      LS.set('active', run);
      location.hash = '#/run';
    });
  }

  // ---------- Views: Runner ----------
  function viewRun(main) {
    let run = LS.get('active', null);
    if (!run) { main.innerHTML = `<div class="empty">Không có bài thi nào đang làm. <a href="#/exams">Chọn đề</a></div>`; return; }
    let shownAt = Date.now();
    const save = () => LS.set('active', run);
    const elapsed = () => (Date.now() - run.start) / 1000;
    const isCorrect = (q, sel) => sel && sel.length === q.answer.length && q.answer.every(a => sel.includes(a));

    function trackTime() { const id = run.qids[run.cur]; run.times[id] = (run.times[id] || 0) + (Date.now() - shownAt) / 1000; shownAt = Date.now(); }

    function render() {
      const id = run.qids[run.cur], q = Q.get(id);
      const sel = run.answers[id] || [];
      const checked = run.mode === 'practice' && run.checked[id];
      const answered = Object.keys(run.answers).filter(k => (run.answers[k] || []).length).length;
      main.innerHTML = `
        <div class="card run-head">
          <h2>${esc(run.title.vi)}</h2>
          <span class="chip">${run.mode === 'exam' ? 'Thi thật' : 'Luyện tập'}</span>
          <div class="bar" title="Đã trả lời ${answered}/${run.qids.length}"><i style="width:${pct(answered, run.qids.length)}%"></i></div>
          <span class="muted">${answered}/${run.qids.length}</span>
          ${run.limit ? `<span class="timer" id="timer">${fmtTime(run.limit - elapsed())}</span>` : `<span class="timer" id="timer">${fmtTime(elapsed())}</span>`}
          <button class="btn sm primary" id="submitBtn">Nộp bài</button>
        </div>
        <div class="runner">
          <div class="card qcard">
            <div class="qmeta">
              <span class="qnum">Câu ${run.cur + 1}/${run.qids.length}</span>
              <span class="chip">Đề ${esc(q.setId)} · #${esc(q.num)}</span>
              ${run.mode === 'practice' || checked ? `<span class="chip">${esc(q.lo)}</span>` : ''}
              <span class="chip ${String(q.k).toLowerCase()}">${esc(q.k)}</span>
              <span class="chip">Ch.${q.ch}</span>
              <button class="btn sm ghost" id="flagBtn" style="margin-left:auto">${run.flags[id] ? '🚩 Bỏ đánh dấu' : '⚑ Đánh dấu xem lại'}</button>
            </div>
            <div class="qtext">${bi(q.q, 'div')}</div>
            ${q.figure ? `<div class="figure">${bi(q.figure, 'div')}</div>` : ''}
            <span class="pick-hint">${q.pick > 1 ? `Chọn ${q.pick} đáp án · Select TWO options` : 'Chọn 1 đáp án · Select ONE option'}</span>
            <div class="options">
              ${q.options.map(o => {
                let cls = sel.includes(o.key) ? 'sel' : '';
                if (checked) { if (q.answer.includes(o.key)) cls = 'correct'; else if (sel.includes(o.key)) cls = 'wrong'; }
                return `<button class="option ${cls}" data-key="${o.key}" ${checked ? 'disabled' : ''}><span class="key">${o.key}</span>${bi(o, 'div')}</button>`;
              }).join('')}
            </div>
            ${checked ? `<div class="verdict-line ${isCorrect(q, sel) ? 'ok' : 'bad'}">${isCorrect(q, sel) ? '✓ Chính xác!' : '✗ Chưa đúng — đáp án: ' + q.answer.join(', ').toUpperCase()}</div>
              <div class="explain"><h4>Giải thích · Explanation</h4>${bi(q.explain, 'div')}</div>${q.tip ? `<div class="tip"><div><b>Góc nhìn Senior Tester:</b> ${q.tip}</div></div>` : ''}` : ''}
            <div class="qnav">
              <button class="btn" id="prevBtn" ${run.cur === 0 ? 'disabled' : ''}>← Câu trước</button>
              ${run.mode === 'practice' && !checked ? `<button class="btn primary" id="checkBtn" ${sel.length !== q.pick ? 'disabled' : ''}>Kiểm tra đáp án</button>` : ''}
              ${run.cur < run.qids.length - 1 ? `<button class="btn ${run.mode === 'exam' || checked ? 'primary' : ''}" id="nextBtn">Câu tiếp →</button>` : `<button class="btn primary" id="endBtn">Hoàn thành</button>`}
            </div>
          </div>
          <aside class="card side">
            <b>Bảng câu hỏi</b>
            <div class="palette">${run.qids.map((qid, i) => {
              const a = (run.answers[qid] || []).length; let c = a ? 'ans' : '';
              if (run.mode === 'practice' && run.checked[qid]) c = isCorrect(Q.get(qid), run.answers[qid]) ? 'right' : 'wrong';
              return `<button data-i="${i}" class="${c} ${i === run.cur ? 'cur' : ''} ${run.flags[qid] ? 'flag' : ''}" aria-label="Câu ${i + 1}">${i + 1}</button>`;
            }).join('')}</div>
            <div class="legend"><span style="--c:var(--accent-soft)">Đã trả lời</span><span style="--c:var(--warn)">Đánh dấu</span></div>
            <p class="muted" style="font-size:.8rem;margin-top:14px">Phím tắt: <span class="kbd">A</span>–<span class="kbd">E</span> chọn · <span class="kbd">←</span><span class="kbd">→</span> chuyển câu · <span class="kbd">F</span> đánh dấu${run.mode === 'practice' ? ' · <span class="kbd">Enter</span> kiểm tra' : ''}</p>
            <button class="btn sm ghost danger" id="quitBtn" style="margin-top:8px">Hủy bài thi</button>
          </aside>
        </div>`;
      applyLang();
      bind(q);
    }

    function go(i) { if (i < 0 || i >= run.qids.length) return; trackTime(); run.cur = i; save(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    function choose(q, key) {
      const id = q.id; if (run.mode === 'practice' && run.checked[id]) return;
      let sel = (run.answers[id] || []).slice();
      if (q.pick === 1) sel = [key];
      else if (sel.includes(key)) sel = sel.filter(k => k !== key);
      else { sel.push(key); if (sel.length > q.pick) sel.shift(); }
      run.answers[id] = sel; save(); render();
    }
    function check(q) {
      const sel = run.answers[q.id] || [];
      if (sel.length !== q.pick) return;
      run.checked[q.id] = true;
      const bank = new Set(LS.get('wrongBank', []));
      if (isCorrect(q, sel)) bank.delete(q.id); else bank.add(q.id);
      LS.set('wrongBank', [...bank]); save(); render();
    }
    function bind(q) {
      $$('.option', main).forEach(b => b.addEventListener('click', () => choose(q, b.dataset.key)));
      $$('.palette button', main).forEach(b => b.addEventListener('click', () => go(+b.dataset.i)));
      $('#prevBtn', main)?.addEventListener('click', () => go(run.cur - 1));
      $('#nextBtn', main)?.addEventListener('click', () => go(run.cur + 1));
      $('#checkBtn', main)?.addEventListener('click', () => check(q));
      $('#flagBtn', main).addEventListener('click', () => { run.flags[q.id] = !run.flags[q.id]; save(); render(); });
      $('#submitBtn', main).addEventListener('click', () => submit(false));
      $('#endBtn', main)?.addEventListener('click', () => submit(false));
      $('#quitBtn', main).addEventListener('click', () => { if (confirm('Hủy bài thi này? Câu trả lời sẽ không được lưu.')) { LS.set('active', null); location.hash = '#/exams'; } });
    }
    function submit(auto) {
      const unanswered = run.qids.filter(id => !(run.answers[id] || []).length).length;
      const flagged = run.qids.filter(id => run.flags[id]).length;
      if (!auto && !confirm(`Nộp bài?${unanswered ? `\n• Còn ${unanswered} câu chưa trả lời.` : ''}${flagged ? `\n• ${flagged} câu đang được đánh dấu xem lại.` : ''}`)) return;
      trackTime();
      const result = grade(run, auto);
      const hist = LS.get('history', []); hist.unshift(result); LS.set('history', hist.slice(0, 100));
      // update wrong bank
      const bank = new Set(LS.get('wrongBank', []));
      result.items.forEach(it => { if (it.ok) bank.delete(it.id); else bank.add(it.id); });
      LS.set('wrongBank', [...bank]);
      LS.set('active', null);
      location.hash = '#/result/' + result.id;
    }

    document.onkeydown = e => {
      if (!location.hash.startsWith('#/run') || e.target.matches('input, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
      const q = Q.get(run.qids[run.cur]);
      const k = e.key.toLowerCase();
      if ('abcde'.includes(k) && k.length === 1 && q.options.some(o => o.key === k)) { e.preventDefault(); choose(q, k); }
      else if (e.key === 'ArrowRight') go(run.cur + 1);
      else if (e.key === 'ArrowLeft') go(run.cur - 1);
      else if (k === 'f') { run.flags[q.id] = !run.flags[q.id]; save(); render(); }
      else if (e.key === 'Enter' && run.mode === 'practice') { if (run.checked[q.id]) go(run.cur + 1); else check(q); }
    };

    render();
    timerId = setInterval(() => {
      const t = $('#timer'); if (!t) return;
      if (run.limit) {
        const left = run.limit - elapsed();
        t.textContent = fmtTime(left); t.classList.toggle('low', left < 300);
        if (left <= 0) { clearInterval(timerId); toast('Hết giờ! Bài thi đã được nộp tự động.'); submit(true); }
      } else t.textContent = fmtTime(elapsed());
    }, 1000);
  }

  // ---------- Grading & Senior evaluation ----------
  function grade(run, auto) {
    const items = run.qids.map(id => {
      const q = Q.get(id), sel = run.answers[id] || [];
      const ok = sel.length === q.answer.length && q.answer.every(a => sel.includes(a));
      return { id, sel, ok, t: Math.round(run.times[id] || 0), flag: !!run.flags[id] };
    });
    const score = items.filter(i => i.ok).length;
    const used = Math.round((Date.now() - run.start) / 1000);
    return {
      id: run.id, examId: run.examId, title: run.title, mode: run.mode, date: Date.now(),
      score, total: items.length, pct: pct(score, items.length), pass: score >= Math.ceil(items.length * 0.65),
      used, limit: run.limit, auto: !!auto, full: run.full, items
    };
  }

  function levelOf(p) {
    if (p >= 85) return ['lv-strong', 'Vững'];
    if (p >= 65) return ['lv-ok', 'Đạt'];
    if (p >= 50) return ['lv-weak', 'Cần củng cố'];
    return ['lv-bad', 'Yếu'];
  }

  function seniorReview(r) {
    const by = (keyFn) => { const m = {}; r.items.forEach(it => { const q = Q.get(it.id); if (!q) return; const k = keyFn(q); (m[k] ||= { n: 0, ok: 0 }); m[k].n++; if (it.ok) m[k].ok++; }); return m; };
    const ch = by(q => q.ch), kl = by(q => String(q.k).toUpperCase());
    const p = r.pct;
    const out = { verdict: '', rating: '', bullets: [], plan: [] };
    const passMark = Math.ceil(r.total * 0.65);
    const margin = r.score - passMark;

    if (p >= 85) { out.rating = 'Sẵn sàng thi'; out.verdict = `Kết quả ${r.score}/${r.total} (${p}%) cho thấy bạn nắm vững kiến thức nền tảng và có khả năng áp dụng tốt. Ở góc độ một Senior Tester, mức này đủ tự tin đăng ký thi chính thức — hãy duy trì phong độ bằng 1–2 đề tổng hợp nữa trước ngày thi.`; }
    else if (p >= 75) { out.rating = 'Đạt vững'; out.verdict = `Bạn đạt ${r.score}/${r.total} (${p}%), cao hơn ngưỡng đạt ${margin} câu. Nền tảng tốt, nhưng vẫn còn vài vùng kiến thức chưa chắc — xử lý chúng sẽ giúp bạn có “vùng đệm an toàn” khi đề thật khó hơn đề mẫu.`; }
    else if (p >= 65) { out.rating = 'Đạt sát ngưỡng'; out.verdict = `Bạn đạt ${r.score}/${r.total} (${p}%) — vừa qua ngưỡng ${passMark} câu (dư ${margin}). Kinh nghiệm thực tế: điểm sát ngưỡng trên đề mẫu thường rủi ro ở đề thật. Nên đặt mục tiêu ≥ 30/40 ổn định trước khi đăng ký thi.`; }
    else if (p >= 50) { out.rating = 'Chưa đạt – gần ngưỡng'; out.verdict = `Bạn đạt ${r.score}/${r.total} (${p}%), còn thiếu ${-margin} câu để đạt. Kiến thức đã có khung nhưng chưa chắc ở một số chương trọng điểm; cần ôn có mục tiêu thay vì làm đề tràn lan.`; }
    else { out.rating = 'Cần học lại nền tảng'; out.verdict = `Bạn đạt ${r.score}/${r.total} (${p}%). Ở mức này, làm thêm đề chưa phải ưu tiên — hãy quay lại đọc giáo trình theo từng chương (song ngữ), nắm định nghĩa & thuật ngữ, rồi luyện câu hỏi theo chương trước khi thi thử lại.`; }

    // Chapter analysis
    const chRows = Object.entries(ch).sort((a, b) => a[0] - b[0]);
    const weak = chRows.filter(([, v]) => pct(v.ok, v.n) < 65).sort((a, b) => pct(a[1].ok, a[1].n) - pct(b[1].ok, b[1].n));
    const strong = chRows.filter(([, v]) => pct(v.ok, v.n) >= 85);
    if (strong.length) out.bullets.push(`<b>Điểm mạnh:</b> ${strong.map(([c, v]) => `Chương ${c} – ${chName(+c)} (${v.ok}/${v.n})`).join('; ')}.`);
    if (weak.length) out.bullets.push(`<b>Lỗ hổng cần xử lý:</b> ${weak.map(([c, v]) => `Chương ${c} – ${chName(+c)} (${v.ok}/${v.n})`).join('; ')}.`);
    // Weighted loss: which chapters cost the most points
    const lost = chRows.map(([c, v]) => [c, v.n - v.ok]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
    if (lost.length && r.score < r.total) out.bullets.push(`<b>Điểm bị mất nhiều nhất</b> ở chương ${lost[0][0]} (${lost[0][1]} câu)${lost[1] ? ` và chương ${lost[1][0]} (${lost[1][1]} câu)` : ''} — đây là nơi đầu tư thời gian ôn tập mang lại hiệu quả cao nhất.`);

    // K-level
    const kTxt = Object.entries(kl).sort().map(([k, v]) => `${k}: ${v.ok}/${v.n}`).join(' · ');
    out.bullets.push(`<b>Theo cấp độ nhận thức:</b> ${kTxt}.`);
    const k3 = kl.K3, k1 = kl.K1, k2 = kl.K2;
    if (k3 && pct(k3.ok, k3.n) < 65) out.bullets.push('Câu <b>K3 (áp dụng)</b> còn yếu: đây là các bài kỹ thuật thiết kế test (EP, BVA, decision table, state transition, coverage) và ước lượng. Một tester có kinh nghiệm luôn vẽ partition/biên/bảng ra giấy, đếm cẩn thận rồi mới chọn — đừng làm nhẩm.');
    else if (k3) out.bullets.push('Câu <b>K3</b> làm tốt — kỹ năng áp dụng kỹ thuật thiết kế test là thứ đánh giá đúng năng lực thực chiến của một tester.');
    if (k1 && pct(k1.ok, k1.n) < 70) out.bullets.push('Câu <b>K1 (ghi nhớ)</b> bị mất điểm: đây là phần “điểm dễ” — chỉ cần học kỹ định nghĩa thuật ngữ trong Keywords của từng chương (glossary ISTQB).');
    if (k2 && pct(k2.ok, k2.n) < 65) out.bullets.push('Câu <b>K2 (hiểu)</b> chưa ổn: hãy học theo kiểu “so sánh – phân biệt” (vd. verification vs validation, confirmation vs regression, product risk vs project risk) và tự giải thích bằng lời của mình.');

    // Multi-select
    const multi = r.items.filter(it => Q.get(it.id)?.pick > 1);
    const multiWrong = multi.filter(it => !it.ok).length;
    if (multi.length && multiWrong) out.bullets.push(`Câu chọn nhiều đáp án: sai ${multiWrong}/${multi.length}. Ở đề ISTQB phải đúng <b>tất cả</b> lựa chọn mới được điểm — loại trừ từng phương án thay vì chọn theo cảm tính.`);

    // Time management
    if (r.mode === 'exam' && r.limit) {
      const avg = r.used / r.total;
      if (r.auto) out.bullets.push(`<b>Quản lý thời gian:</b> bài bị nộp tự động do hết giờ. Trong thi thật, hãy đi 1 vòng nhanh làm câu chắc chắn, đánh dấu câu khó và quay lại sau.`);
      else out.bullets.push(`<b>Quản lý thời gian:</b> dùng ${fmtTime(r.used)} / ${fmtTime(r.limit)} (trung bình ${Math.round(avg)} giây/câu). ${r.used < r.limit * 0.4 ? 'Bạn làm khá nhanh — nếu còn câu sai do đọc sót từ khóa (NOT, MOST, BEST), hãy tận dụng thời gian còn lại để soát lại.' : r.used > r.limit * 0.9 ? 'Bạn dùng gần hết thời gian — luyện thêm để tăng tốc với câu K1/K2, dành thời gian cho câu K3.' : 'Phân bổ thời gian hợp lý.'}`);
      const rushed = r.items.filter(it => !it.ok && it.t > 0 && it.t < 20).length;
      if (rushed >= 2) out.bullets.push(`Có ${rushed} câu sai với thời gian dưới 20 giây — dấu hiệu đọc vội. Senior tester đọc kỹ yêu cầu trước khi “test” — đề thi cũng vậy.`);
    }
    const unanswered = r.items.filter(it => !it.sel.length).length;
    if (unanswered) out.bullets.push(`Bỏ trống ${unanswered} câu. ISTQB không trừ điểm câu sai — <b>không bao giờ bỏ trống</b>.`);

    // Study plan
    (weak.length ? weak : lost.slice(0, 2).map(([c]) => [c])).slice(0, 3).forEach(([c]) => { if (ADVICE[c]) out.plan.push(`<b>Chương ${c} – ${chName(+c)}:</b> ${ADVICE[c]} <a href="#/syllabus/${c}">Đọc lại chương</a> · <a href="#/exam/ch${c}">Luyện câu hỏi</a>`); });
    if (r.score < r.total) out.plan.push('Làm lại các câu sai trong <a href="#/exam/wrong">Sổ lỗi sai</a> cho tới khi đúng hết, sau đó thi thử một <a href="#/exams">đề tổng hợp</a> mới để đo lại.');
    return { out, ch: chRows, kl };
  }

  function ring(p, pass) {
    const R = 92, C = 2 * Math.PI * R;
    return `<div class="ring"><svg width="220" height="220" viewBox="0 0 220 220"><circle cx="110" cy="110" r="${R}" fill="none" stroke="var(--bg-2)" stroke-width="16"/>
      <circle cx="110" cy="110" r="${R}" fill="none" stroke="${pass ? 'var(--ok)' : 'var(--bad)'}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p / 100)}" style="transition:stroke-dashoffset 1s"/>
      <circle cx="110" cy="110" r="${R}" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="2 ${C}" stroke-dashoffset="${-C * 0.65}" opacity=".5"/></svg>
      <div class="lbl"><div><b>${p}%</b><br><small>ngưỡng đạt 65%</small></div></div></div>`;
  }

  function viewResult(main, rid) {
    const r = LS.get('history', []).find(h => h.id === rid);
    if (!r) { main.innerHTML = `<div class="empty">Không tìm thấy kết quả. <a href="#/history">Xem lịch sử</a></div>`; return; }
    const { out, ch, kl } = seniorReview(r);
    main.innerHTML = `
      <div class="page-head"><div><div class="eyebrow">Kết quả · ${fmtDate(r.date)} · ${r.mode === 'exam' ? 'Thi thật' : 'Luyện tập'}</div><h1>${esc(r.title.vi)}</h1></div>
        <div class="row"><a class="btn" href="#/exam/${esc(r.examId)}">Làm lại</a><button class="btn ghost" onclick="print()">In / PDF</button></div></div>
      <div class="card res-top">
        ${ring(r.pct, r.pass)}
        <div>
          <span class="badge ${r.pass ? 'pass' : 'fail'}">${r.pass ? 'ĐẠT · PASS' : 'CHƯA ĐẠT · FAIL'}</span>
          <h2 style="margin:12px 0 4px">${r.score}/${r.total} câu đúng</h2>
          <div class="muted">${out.rating}</div>
          <div class="kpis">
            <div class="stat"><b>${r.total - r.score}</b><span>câu sai / bỏ trống</span></div>
            <div class="stat"><b>${fmtTime(r.used)}</b><span>thời gian làm${r.limit ? ' / ' + fmtTime(r.limit) : ''}</span></div>
            <div class="stat"><b>${r.items.filter(i => i.flag).length}</b><span>câu đánh dấu</span></div>
            ${Object.entries(kl).sort().map(([k, v]) => `<div class="stat"><b>${v.ok}/${v.n}</b><span>${k}</span></div>`).join('')}
          </div>
        </div>
      </div>
      <h2 class="section-title">Nhận xét của Senior Tester</h2>
      <div class="card senior">
        <div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div class="avatar">🧑‍💻</div>
          <div><h3>Đánh giá tổng quan: ${out.rating}</h3><p style="margin:.4em 0">${out.verdict}</p></div></div>
        <ul>${out.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
        ${out.plan.length ? `<h3 style="margin-top:14px">Kế hoạch ôn tập đề xuất</h3><ol>${out.plan.map(b => `<li>${b}</li>`).join('')}</ol>` : ''}
      </div>
      <h2 class="section-title">Phân tích theo chương</h2>
      <div class="card ch-rows">${ch.map(([c, v]) => { const p = pct(v.ok, v.n), [cls, lb] = levelOf(p); return `
        <div class="ch-row"><div><b>Chương ${c}</b><br><small>${esc(chName(+c))}</small></div>
          <div class="bar ${p >= 65 ? 'ok' : p >= 50 ? 'warn' : 'bad'}"><i style="width:${p}%"></i></div>
          <b>${v.ok}/${v.n}</b><span class="level-pill ${cls}">${lb}</span></div>`; }).join('')}</div>
      <h2 class="section-title">Xem lại bài làm</h2>
      <div class="filters">
        <button class="btn sm on" data-f="all">Tất cả (${r.total})</button>
        <button class="btn sm" data-f="wrong">Sai / bỏ trống (${r.total - r.score})</button>
        <button class="btn sm" data-f="right">Đúng (${r.score})</button>
        <button class="btn sm" data-f="flag">Đã đánh dấu (${r.items.filter(i => i.flag).length})</button>
        <button class="btn sm ghost" id="expandAll">Mở tất cả</button>
      </div>
      <div id="review">${r.items.map((it, i) => {
        const q = Q.get(it.id); if (!q) return '';
        return `<details class="card review-item" data-ok="${it.ok}" data-flag="${it.flag}">
          <summary><span class="chip ${it.ok ? 'ok' : 'bad'}">${it.ok ? '✓' : '✗'} Câu ${i + 1}</span><span class="chip">${esc(q.lo)} · ${esc(q.k)}</span>
            <span class="q-short">${esc(strip(T(q.q)))}</span>
            <span class="muted" style="font-size:.85rem">Bạn: <b>${it.sel.length ? it.sel.join(', ').toUpperCase() : '—'}</b> · Đúng: <b>${q.answer.join(', ').toUpperCase()}</b></span></summary>
          <div style="margin-top:14px">
            <div class="qtext">${bi(q.q, 'div')}</div>
            ${q.figure ? `<div class="figure">${bi(q.figure, 'div')}</div>` : ''}
            <div class="options">${q.options.map(o => `<div class="option ${q.answer.includes(o.key) ? 'correct' : it.sel.includes(o.key) ? 'wrong' : ''}"><span class="key">${o.key}</span>${bi(o, 'div')}</div>`).join('')}</div>
            <div class="explain"><h4>Giải thích · Explanation</h4>${bi(q.explain, 'div')}</div>
            ${q.tip ? `<div class="tip"><div><b>Góc nhìn Senior Tester:</b> ${q.tip}</div></div>` : ''}
          </div></details>`;
      }).join('')}</div>`;
    $$('.filters [data-f]', main).forEach(b => b.addEventListener('click', () => {
      $$('.filters [data-f]', main).forEach(x => x.classList.toggle('on', x === b));
      const f = b.dataset.f;
      $$('#review details', main).forEach(d => {
        const show = f === 'all' || (f === 'wrong' && d.dataset.ok === 'false') || (f === 'right' && d.dataset.ok === 'true') || (f === 'flag' && d.dataset.flag === 'true');
        d.hidden = !show;
      });
    }));
    $('#expandAll', main).addEventListener('click', e => { const open = e.target.textContent.startsWith('Mở'); $$('#review details', main).forEach(d => d.open = open); e.target.textContent = open ? 'Thu gọn' : 'Mở tất cả'; });
  }

  // ---------- Views: History ----------
  function viewHistory(main) {
    const hist = LS.get('history', []);
    const fullRuns = hist.filter(h => h.full && h.mode === 'exam').slice(0, 12).reverse();
    main.innerHTML = `
      <div class="page-head"><div><div class="eyebrow">Tiến độ</div><h1>Lịch sử làm bài</h1></div>
        ${hist.length ? '<button class="btn ghost danger" id="clearH">Xóa lịch sử</button>' : ''}</div>
      ${fullRuns.length >= 2 ? `<div class="card" style="margin-bottom:18px"><b>Xu hướng điểm (đề 40 câu, chế độ thi thật)</b>${trend(fullRuns)}</div>` : ''}
      ${hist.length ? `<div class="card" style="padding:0;overflow-x:auto"><table class="hist"><thead><tr><th>Thời gian</th><th>Đề</th><th>Chế độ</th><th>Điểm</th><th>Kết quả</th><th></th></tr></thead><tbody>
        ${hist.map(h => `<tr><td>${fmtDate(h.date)}</td><td>${esc(h.title.vi)}</td><td>${h.mode === 'exam' ? 'Thi thật' : 'Luyện tập'}</td><td><b>${h.score}/${h.total}</b> (${h.pct}%)</td>
          <td><span class="chip ${h.pass ? 'ok' : 'bad'}">${h.pass ? 'Đạt' : 'Chưa đạt'}</span></td><td><a href="#/result/${h.id}">Xem chi tiết</a></td></tr>`).join('')}
      </tbody></table></div>` : `<div class="empty card">Chưa có bài làm nào. <a href="#/exams">Làm đề đầu tiên</a></div>`}`;
    $('#clearH', main)?.addEventListener('click', () => { if (confirm('Xóa toàn bộ lịch sử làm bài và sổ lỗi sai?')) { LS.set('history', []); LS.set('wrongBank', []); route(); } });
  }
  function trend(runs) {
    const W = 640, H = 180, P = 28, n = runs.length;
    const x = i => P + i * (W - 2 * P) / Math.max(1, n - 1), y = p => H - P - p / 100 * (H - 2 * P);
    const pts = runs.map((r, i) => `${x(i)},${y(r.pct)}`).join(' ');
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;margin-top:8px" role="img" aria-label="Biểu đồ điểm">
      <line x1="${P}" x2="${W - P}" y1="${y(65)}" y2="${y(65)}" stroke="var(--ok)" stroke-dasharray="5 5"/><text x="${W - P}" y="${y(65) - 6}" text-anchor="end" font-size="11" fill="var(--ok)">65% đạt</text>
      <polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round"/>
      ${runs.map((r, i) => `<circle cx="${x(i)}" cy="${y(r.pct)}" r="5" fill="${r.pass ? 'var(--ok)' : 'var(--bad)'}"><title>${esc(r.title.vi)}: ${r.pct}%</title></circle><text x="${x(i)}" y="${y(r.pct) - 10}" text-anchor="middle" font-size="11" fill="var(--muted)">${r.score}</text>`).join('')}
    </svg>`;
  }

  // ---------- Boot ----------
  function bindChrome() {
    $$('.seg [data-lang]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; LS.set('lang', lang); applyLang(); }));
    $('#themeBtn').addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const nx = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nx; localStorage.setItem('ctfl.theme', nx);
    });
    if (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark';
    window.addEventListener('hashchange', () => { document.onkeydown = null; route(); });
  }

  Promise.all(DATA_FILES.map(loadScript)).then(() => {
    prepData(); bindChrome(); applyLang(); route();
  });
})();
