// [VERSION: corp_card.js v1.8 - 2026-12-08 달 보기: 요약 카드(총 사용액·건수·확인할 것)를 왼쪽, 분류별 금액 그래프를 오른쪽에 나란히 놓아 빈 자리를 줄임 / v1.7 - 2026-12-08 기간 고르기를 원재료 메뉴처럼(연도 + 연간전체·1~12월), 분류별 금액 가로 막대 그래프, 연간전체에서 월별 사용액 그래프·월별 합계 표 / v1.6 - 2026-12-08 분류별 요약: 7개 분류를 늘 모두 보여 줌(없으면 0), 목록에 없는 예전 값은 '분류 없음'에 합쳐 총 사용액과 합이 맞게, 건수 굵게, '확인할 것' 칸을 좁힘 / v1.5 - 2026-12-08 분류(사용 목적 7가지): 위 요약의 '카드별'을 '분류별'(건수·금액)로 바꿈, 내역 창에 분류 고르기, 표·내려받기·변경 기록에 분류 / v1.4 - 2026-12-08 표의 전표 칸: 개수 대신 체크 표시(있음) / 없음 / v1.3 - 2026-12-07 수량 칸(선택): 내역 창에서 사용내역 옆에 입력, 표·내려받기·변경 기록에 표시 / v1.2 - 2026-12-07 정렬: 그날 목록의 카드 번호·금액 칸 너비를 고정해 열을 맞춤, 달력 칸의 그날 합계와 내역 금액의 오른쪽 끝을 맞춤 / v1.1 - 2026-12-07 시트에서 빈 채로 가져온 줄 표시: 사용처 없음·금액 없음을 '확인할 것'과 표에 표시 / v1.0 - 2026-12-07 신규: 법인 카드 사용내역 — 운영팀 ERP(cards.js v1.6)와 같은 내용. 달력 한 화면, 위에 그 달 총 사용액·건수·카드별 합계, 날짜를 누르면 새 내역, 막대를 누르면 내용, 카드 전표(이미지·PDF) 올리기, 엑셀·전표 내려받기, 카드 목록 관리]
// ============================================================================
// 바로가 공장 통합 관리 시스템 - 법인 카드 사용내역 (corp_card.js)  · 사용자 요청 2026-12-07 "운영팀 ERP와 동일한 내용으로"
//  - 한 건 = 사용일자 · 카드 · 사용자 · 요청자 · 금액 · 사용처 · 사용내역 · 수량(선택, 원재료 발주 등) · 승인번호 · 카드 전표(이미지·PDF, 한 건에 5개)
//  - 달력(일~토) 칸에는 그날 합계와 내역 막대(사용처 · 금액)를 3개까지, 더 있으면 '+N건 더보기'를 눌러 그날 목록을 봄
//  - 기간: 연도 + [연간전체][1월]~[12월] (원재료 메뉴와 같은 방식). 달을 고르면 달력, 연간전체면 월별 사용액 그래프와 월별 합계 표
//  - 분류별 금액은 가로 막대 그래프(건수·금액·비중, 금액 큰 순)
//  - 분류(사용 목적): 원재료·식자재 / 소모품 / 수선·설비 / 식대·회식 / 출장·교통 / 사무·구독 / 기타. 고르지 않은 건은 '분류 없음'으로 '확인할 것'에 나옴
//  - 자동 저장 없음: 내역 창의 [저장]을 눌러야 저장됩니다. 저장하지 않고 닫으면 확인을 물음
//  - 금액은 원 단위, 입력 칸에도 천 단위 쉼표. 취소·환급은 음수(-)로 적음
//  - 권한(권한 관리의 '법인 카드'): 수정 = 입력·고치기 / 조회 = 보기·내려받기만(세무사용) / 숨김. 지우기는 쓴 사람과 관리자, 카드 목록은 관리자
//  - 내려받기(관리자·조회 계정): 미리보기 창에서 [엑셀] 또는 [엑셀 + 전표(zip)]. 파일은 화면에서 만듦(zipxlsx.js). 누가 언제 내려받았는지 서버에 남김
//  - DB: Cloudflare Worker(cloud/src/cards.js) — 글은 D1, 전표는 R2. 전체 카드 번호는 저장하지 않고 끝 4자리만
// ============================================================================
(function () {
  'use strict';
  const API_BASE = typeof window.BAROGA_CLOUD_API === 'string' ? window.BAROGA_CLOUD_API.replace(/\/+$/, '') : (/(^|\.)github\.io$/i.test(location.hostname) || location.protocol === 'file:' ? null : '');
  const FILE_MAX = 5, KEEP = 4 * 1024 * 1024, EDGE = 2600, PER_DAY = 3;
  const WD = ['일', '월', '화', '수', '목', '금', '토'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = (m, bad) => (typeof window.showToast === 'function' ? window.showToast(m, bad ? 'error' : 'success') : alert(m));
  const nowHm = () => (typeof window.barogaNowHm === 'function' ? window.barogaNowHm() : new Date().toTimeString().slice(0, 5));
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const dateOf = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = dateOf(s); d.setDate(d.getDate() + n); return ymd(d); };
  const today = () => ymd(new Date());
  const won = (v) => Math.round(Number(v) || 0).toLocaleString('ko-KR');
  const md = (d) => `${+d.slice(5, 7)}/${+d.slice(8, 10)}`;
  const mdw = (d) => `${md(d)}(${WD[dateOf(d).getDay()]})`;
  const uid = () => 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const who = (email) => { try { return window.Perms && window.Perms.nameOf ? window.Perms.nameOf(email) : email; } catch (e) { return email; } };
  const icons = () => { if (window.lucide) { try { lucide.createIcons(); } catch (e) {} } };
  // 금액 칸: 천 단위 쉼표를 넣어 보여 주고, 읽을 때는 쉼표를 뺌 (음수 허용)
  const mfmt = (s) => { const neg = /^\s*-/.test(s), d = String(s).replace(/[^\d]/g, ''); return d ? (neg ? '-' : '') + Number(d).toLocaleString('ko-KR') : (neg ? '-' : ''); };
  const qfmt = (v) => (v == null || v === '' ? '' : Number(v).toLocaleString('ko-KR', { maximumFractionDigits: 3 })); // 수량 표시
  const mval = (s) => String(s || '').replace(/[,\s]/g, '');

  const BTN = 'flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-bold bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 transition cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed';
  const BTN_DARK = 'flex items-center gap-1.5 px-3.5 h-9 rounded-xl text-xs font-extrabold bg-stone-900 hover:bg-stone-800 text-white transition cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed';
  const BTN_XLS = 'flex items-center gap-1.5 px-3.5 h-9 rounded-xl text-xs font-extrabold bg-emerald-700 hover:bg-emerald-800 text-white transition cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed';
  const INPUT = 'w-full border border-stone-300 rounded-lg px-3 h-10 text-sm focus:border-amber-500 focus:outline-none disabled:bg-stone-50 disabled:text-stone-600';
  const LABEL = 'block text-xs font-extrabold text-stone-600 mb-1';
  const CHIP = { ok: 'bg-emerald-50 text-emerald-800 border-emerald-200', warn: 'bg-amber-50 text-amber-900 border-amber-200', bad: 'bg-rose-50 text-rose-800 border-rose-200' };
  const chip = (kind, t) => `<span class="inline-flex items-center px-2 h-6 rounded-lg border text-xs font-bold whitespace-nowrap ${CHIP[kind]}">${t}</span>`;
  // 카드 표시: 번호 4자리를 테두리 있는 칸으로, 카드마다 색을 다르게(카드 목록 순서대로 6가지 색). 색만으로 구분하지 않게 번호를 항상 같이 적음
  const CARD_TONE = ['border-sky-400 text-sky-800 bg-sky-50', 'border-amber-400 text-amber-900 bg-amber-50', 'border-emerald-400 text-emerald-800 bg-emerald-50', 'border-violet-400 text-violet-800 bg-violet-50', 'border-rose-400 text-rose-800 bg-rose-50', 'border-stone-400 text-stone-700 bg-stone-50'];

  const K = { all: false, ym: '', data: null, loaded: false, loading: false, mounted: false, status: '불러오기 전', error: '' };
  let cur = null, newFiles = [], delFiles = [], busy = false, dirty = false, modalKind = '';
  const fileUrl = new Map(); // 전표 id → 화면에 쓸 주소(내려받은 것)

  const root = () => document.getElementById('corpCardRoot');
  const $id = (id) => document.getElementById(id);
  const cardOf = (id) => ((K.data && K.data.cards) || []).find((c) => c.id === id);
  const cardName = (id) => { const c = cardOf(id); return c ? `${c.name}${c.last4 ? ` (${c.last4})` : ''}` : ''; };
  const cardTag = (id) => { if (id == null || !cardOf(id)) return ''; const i = K.data.cards.findIndex((c) => c.id === id), c = cardOf(id); return `<span title="${esc(c.name)}" class="inline-flex items-center px-1.5 h-5 rounded border text-xs font-extrabold tabular-nums whitespace-nowrap ${CARD_TONE[i % 6]}">${esc(c.last4 || c.name)}</span>`; };
  const isView = () => !!K.data && K.data.level === 'view'; // 조회 계정(세무사용): 보기·내려받기만
  const isAdmin = () => !!K.data && !!K.data.admin;
  const canExport = () => isAdmin() || isView();
  // 전표 칸: 있으면 체크 표시(전표는 보통 한 건에 하나라 개수는 적지 않음. 여러 개면 마우스를 올렸을 때 개수), 없으면 '없음'
  const fileMark = (n) => (n ? `<span title="전표 ${n}개 첨부" aria-label="전표 있음" class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-extrabold">✓</span>` : chip('warn', '없음'));
  const CATS = () => (K.data && K.data.categories) || ['원재료·식자재', '소모품', '수선·설비', '식대·회식', '출장·교통', '사무·구독', '기타'];
  const CAT_TONE = { '원재료·식자재': 'border-amber-300 text-amber-900 bg-amber-50', '소모품': 'border-sky-300 text-sky-800 bg-sky-50', '수선·설비': 'border-violet-300 text-violet-800 bg-violet-50', '식대·회식': 'border-rose-300 text-rose-800 bg-rose-50', '출장·교통': 'border-emerald-300 text-emerald-800 bg-emerald-50', '사무·구독': 'border-indigo-300 text-indigo-800 bg-indigo-50', '기타': 'border-stone-300 text-stone-700 bg-stone-50' };
  const catTag = (c) => (c ? `<span class="inline-flex items-center px-1.5 h-5 rounded border text-xs font-bold whitespace-nowrap ${CAT_TONE[c] || CAT_TONE['기타']}">${esc(c)}</span>` : '');
  const catOf = (u) => (CATS().includes(u.category) ? u.category : ''); // 목록에 있는 분류만 인정
  const merOf = (u) => u.merchant || '(사용처 없음)'; // 시트에서 빈 채로 가져온 줄
  // 지금 보는 기간(달 또는 그 해 전체)의 내역. per() = 파일 이름·내려받기 기록에 쓰는 기간 글자('2026-12' 또는 '2026')
  const per = () => (K.all ? K.ym.slice(0, 4) : K.ym);
  const perLabel = () => (K.all ? `${+K.ym.slice(0, 4)}년 전체` : `${+K.ym.slice(0, 4)}년 ${+K.ym.slice(5, 7)}월`);
  const monthUses = () => (K.data ? K.data.uses.filter((u) => (K.all ? u.date.slice(0, 4) === K.ym.slice(0, 4) : u.date.slice(0, 7) === K.ym)) : []);

  // ---------- 서버 ----------
  async function api(method, path, opt) {
    opt = opt || {};
    if (API_BASE === null) throw new Error('법인 카드 사용내역은 새 주소에서만 쓸 수 있습니다');
    const headers = {}; let body;
    if (opt.blob) { body = opt.blob; headers['Content-Type'] = opt.type; }
    else if (opt.json !== undefined) { body = JSON.stringify(opt.json); headers['Content-Type'] = 'application/json'; }
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), opt.timeout || 30000);
    let res;
    try { res = await fetch(API_BASE + path, { method, headers, body, signal: ctl.signal, credentials: 'same-origin' }); }
    catch (e) { throw new Error(e.name === 'AbortError' ? '서버 응답이 너무 늦습니다' : '서버에 연결하지 못했습니다. 로그인이 끝났을 수 있으니 화면을 새로고침해 주세요'); }
    finally { clearTimeout(timer); }
    if (opt.asBlob && res.ok) return await res.blob();
    let j = null; try { j = await res.json(); } catch (e) {}
    if (res.status === 401 || (!j && res.ok)) throw new Error('로그인이 필요합니다. 화면을 새로고침해 다시 로그인해 주세요');
    if (!res.ok || !j || j.ok === false) { const e = new Error((j && j.error) || `서버 응답 오류 (HTTP ${res.status})`); e.status = res.status; throw e; }
    return j;
  }
  function range() { // 달: 달력에 보이는 첫 일요일 ~ 마지막 토요일. 연간전체: 그 해 1/1 ~ 12/31
    if (K.all) { const y = K.ym.slice(0, 4); return { from: `${y}-01-01`, to: `${y}-12-31`, weeks: [] }; }
    const first = dateOf(K.ym + '-01'), last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
    const from = addDays(ymd(first), -first.getDay()), to = addDays(ymd(last), 6 - last.getDay()), weeks = [];
    for (let d = from; d <= to; d = addDays(d, 7)) weeks.push(d);
    return { from, to, weeks };
  }
  function setStatus(t) { K.status = t; const el = $id('ccStatusText'); if (el) el.textContent = t; }
  async function pull(showMsg) {
    if (K.loading) return;
    if (!K.ym) K.ym = today().slice(0, 7);
    if (API_BASE === null) { K.loaded = false; K.error = ''; setStatus('새 주소에서 사용'); paint(); return; }
    K.loading = true; K.error = ''; setStatus('불러오는 중...');
    try {
      const r = range();
      K.data = await api('GET', `/api/carduse?from=${r.from}&to=${r.to}`); K.loaded = true;
      setStatus(`불러옴 ${nowHm()} · ${K.all ? '이 해' : '이 달'} ${monthUses().length}건`);
      if (showMsg) toast('법인 카드 사용내역을 불러왔습니다.');
    } catch (e) { K.loaded = false; K.error = e.message; setStatus('불러오기 실패'); toast('법인 카드 사용내역 불러오기 실패: ' + e.message, true); }
    finally { K.loading = false; paint(); }
  }

  // ======================= 달력 =======================
  function weekHtml(sun) {
    const t = today(), monthNo = +K.ym.slice(5, 7), ro = isView();
    const cells = [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const d = addDays(sun, i), list = K.data.uses.filter((u) => u.date === d), sum = list.reduce((s, u) => s + u.amount, 0), more = list.length - PER_DAY, out = +d.slice(5, 7) !== monthNo, isT = d === t;
      const col = i === 0 ? 'text-rose-600' : i === 6 ? 'text-blue-600' : 'text-stone-700';
      const bars = list.slice(0, PER_DAY).map((u) => `<button type="button" onclick="CorpCard.open(${u.id})" title="${esc(`${merOf(u)} · ${won(u.amount)}원${u.user ? ' · ' + u.user : ''}${u.detail ? ' · ' + u.detail : ''}`)}" class="w-full h-[22px] flex items-center gap-1.5 px-1.5 rounded-md bg-stone-100 hover:bg-amber-100 text-xs text-left cursor-pointer min-w-0"><span class="truncate font-bold ${u.merchant ? 'text-stone-800' : 'text-rose-700'}">${esc(merOf(u))}</span><span class="ml-auto shrink-0 tabular-nums font-extrabold ${u.amount < 0 ? 'text-rose-700' : 'text-stone-900'}">${won(u.amount)}</span></button>`).join('');
      const head = `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-extrabold ${isT ? 'bg-stone-900 text-white' : col} ${out && !isT ? 'opacity-40' : ''}">${+d.slice(8, 10)}</span>${list.length ? `<span class="ml-auto text-xs font-extrabold tabular-nums text-emerald-700">${won(sum)}</span>` : ''}`;
      // 내역이 없는 날은 칸 전체를, 있는 날은 날짜 줄을 누르면 그날 내역 추가 (조회 계정은 누를 수 없음)
      const dh = ro ? `<div class="flex items-center min-h-[26px] pr-1.5">${head}</div>` : `<button type="button" onclick="CorpCard.newAt('${d}')" aria-label="${esc(mdw(d))} 내역 쓰기" title="${esc(mdw(d))} 내역 추가" class="flex items-center w-full min-h-[26px] pr-1.5 rounded-md hover:bg-amber-50 cursor-pointer ${list.length ? '' : 'flex-1 items-start'}">${head}</button>`;
      return `<div class="flex flex-col gap-1 p-1.5 min-h-[112px] min-w-0 ${i < 6 ? 'border-r border-stone-100' : ''} ${out ? 'bg-stone-50/70' : 'bg-white'}">${dh}${bars}${more > 0 ? `<button type="button" onclick="CorpCard.dayList('${d}')" class="text-left px-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer">+${more}건 더보기</button>` : ''}</div>`;
    }).join('');
    return `<div class="grid grid-cols-7 border-b border-stone-200 last:border-b-0">${cells}</div>`;
  }
  const tile = (label, body, cls) => `<div class="rounded-2xl border border-stone-200 bg-white px-4 py-3 min-w-0 ${cls || ''}"><div class="text-xs font-extrabold text-stone-500 mb-1">${label}</div>${body}</div>`;
  const big = (v, unit, main) => `<div class="text-2xl font-extrabold tabular-nums ${main ? 'text-emerald-800' : 'text-stone-900'}">${v}<span class="ml-0.5 text-sm font-bold text-stone-500">${unit}</span></div>`;
  const CAT_BAR = { '원재료·식자재': 'bg-amber-400', '소모품': 'bg-sky-400', '수선·설비': 'bg-violet-400', '식대·회식': 'bg-rose-400', '출장·교통': 'bg-emerald-400', '사무·구독': 'bg-indigo-400', '기타': 'bg-stone-400', '': 'bg-stone-300' };
  function catSums(list) { // 분류별 건수·금액. 목록에 없는 값(시트에서 온 예전 카테고리)은 '분류 없음'('')으로 셈 → 합이 총 사용액과 같음
    const by = {}; list.forEach((u) => { const k = catOf(u); (by[k] || (by[k] = { n: 0, sum: 0 })).n++; by[k].sum += u.amount; });
    return by;
  }
  function summaryHtml(list, side) { // side: 달 보기 — 그래프 옆(왼쪽)에 세로로 쌓는 모양
    const total = list.reduce((s, u) => s + u.amount, 0), by = catSums(list), noCat = by[''] ? by[''].n : 0;
    const noFile = list.filter((u) => !(u.files || []).length).length, noUser = list.filter((u) => !u.user).length, noMer = list.filter((u) => !u.merchant).length, noAmt = list.filter((u) => !u.amount).length;
    return `<div class="grid grid-cols-2 ${side ? 'content-start' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)_minmax(0,1.6fr)]'} gap-3">
      ${tile('총 사용액', big(won(total), '원', true), `border-emerald-200 bg-emerald-50/50 ${side ? 'col-span-2' : ''}`)}
      ${tile('건수', big(list.length, '건'))}
      ${tile('확인할 것', `<div class="flex flex-wrap gap-1.5">${noFile || noUser || noMer || noAmt || noCat ? `${noFile ? chip('warn', `전표 없음 ${noFile}건`) : ''}${noUser ? chip('bad', `사용자 없음 ${noUser}건`) : ''}${noMer ? chip('bad', `사용처 없음 ${noMer}건`) : ''}${noAmt ? chip('bad', `금액 없음 ${noAmt}건`) : ''}${noCat ? chip('warn', `분류 없음 ${noCat}건`) : ''}` : chip('ok', '없음')}</div>`, side ? '' : 'col-span-2 lg:col-span-1')}
    </div>`;
  }
  // 분류별 금액: 가로 막대(금액 큰 순, 0건은 아래에 흐리게). 건수·금액·비중을 글자로도 적어 색만으로 구분하지 않음
  function catChartHtml(list) {
    const total = list.reduce((s, u) => s + u.amount, 0), by = catSums(list);
    const rows = CATS().map((k) => ({ k, n: by[k] ? by[k].n : 0, sum: by[k] ? by[k].sum : 0 })).sort((a, b) => b.sum - a.sum || b.n - a.n);
    if (by['']) rows.push({ k: '', n: by[''].n, sum: by[''].sum });
    const max = Math.max(1, ...rows.map((x) => Math.abs(x.sum)));
    return `<div class="rounded-2xl border border-stone-200 bg-white px-4 py-3 min-w-0"><div class="text-xs font-extrabold text-stone-500 mb-2">분류별 금액 <span class="font-semibold text-stone-400">금액 큰 순</span></div>
      <div class="flex flex-col gap-1.5">${rows.map((x) => `<div class="grid grid-cols-[92px_minmax(0,1fr)_44px_96px_40px] items-center gap-2 ${x.n ? '' : 'opacity-45'}">
        <span class="min-w-0">${x.k ? catTag(x.k) : '<span class="inline-flex items-center px-1.5 h-5 rounded border border-dashed border-stone-300 text-xs font-bold text-stone-500 whitespace-nowrap">분류 없음</span>'}</span>
        <span class="h-4 rounded bg-stone-100 overflow-hidden" title="${esc(x.k || '분류 없음')} ${won(x.sum)}원"><span class="block h-full rounded-r ${CAT_BAR[x.k]}" style="width:${Math.max(0, Math.round((x.sum / max) * 1000) / 10)}%"></span></span>
        <b class="text-right text-xs text-stone-700 tabular-nums">${x.n}건</b>
        <b class="text-right text-sm tabular-nums text-stone-900">${won(x.sum)}</b>
        <span class="text-right text-xs text-stone-500 tabular-nums">${total > 0 ? Math.round((x.sum / total) * 100) : 0}%</span>
      </div>`).join('')}</div></div>`;
  }
  // 연간전체: 월별 사용액(분류별로 쌓은 세로 막대). 막대를 누르면 그 달로
  function monthStats(list) {
    const out = []; for (let m = 1; m <= 12; m++) out.push({ m, n: 0, sum: 0, by: {} });
    list.forEach((u) => { const o = out[+u.date.slice(5, 7) - 1], k = catOf(u); o.n++; o.sum += u.amount; o.by[k] = (o.by[k] || 0) + u.amount; });
    return out;
  }
  function monthChartHtml(list) {
    const ms = monthStats(list), max = Math.max(1, ...ms.map((o) => o.sum)), keys = CATS().concat(['']);
    return `<div class="rounded-2xl border border-stone-200 bg-white px-4 py-3 min-w-0"><div class="text-xs font-extrabold text-stone-500 mb-2">월별 사용액 <span class="font-semibold text-stone-400">분류별로 쌓음 · 막대를 누르면 그 달로</span></div>
      <div class="flex items-end gap-1.5 h-[176px] border-b border-stone-300">${ms.map((o) => `<button type="button" onclick="CorpCard.setMonth(${o.m})" title="${o.m}월 ${won(o.sum)}원 · ${o.n}건" aria-label="${o.m}월 ${won(o.sum)}원 ${o.n}건" class="flex-1 h-full flex flex-col justify-end items-stretch cursor-pointer group min-w-0">
        <span class="text-center text-[11px] leading-4 font-bold text-stone-500 tabular-nums truncate">${o.sum ? (o.sum >= 10000 ? Math.round(o.sum / 10000).toLocaleString('ko-KR') : '1 미만') : ''}</span>
        <span class="flex flex-col-reverse gap-px group-hover:opacity-80" style="height:${o.sum > 0 ? Math.max(1, Math.round((o.sum / max) * 880) / 10) : 0}%">${keys.map((k) => (o.by[k] > 0 ? `<span class="${CAT_BAR[k]}" style="height:${Math.round((o.by[k] / o.sum) * 1000) / 10}%"></span>` : '')).join('')}</span>
      </button>`).join('')}</div>
      <div class="flex gap-1.5 mt-1">${ms.map((o) => `<span class="flex-1 text-center text-xs font-bold text-stone-500">${o.m}월</span>`).join('')}</div>
      <div class="mt-1 text-right text-[11px] text-stone-400">막대 위 숫자는 만 원</div></div>`;
  }
  // 연간전체: 월별 합계 표 (월 · 건수 · 금액 · 분류별 금액). 줄을 누르면 그 달로
  function monthTableHtml(list) {
    const ms = monthStats(list), keys = CATS(), hasNone = ms.some((o) => o.by['']), th = (t) => `<th class="py-2.5 px-2 text-center whitespace-nowrap">${t}</th>`;
    const cell = (v) => `<td class="py-2 px-2 text-right tabular-nums whitespace-nowrap ${v ? 'text-stone-800' : 'text-stone-300'}">${v ? won(v) : '-'}</td>`;
    const tot = { n: list.length, sum: list.reduce((s, u) => s + u.amount, 0), by: catSums(list) };
    return `<div class="overflow-x-auto border border-stone-200 rounded-2xl"><table class="w-full border-collapse text-xs"><thead><tr class="bg-stone-100 border-b border-stone-200 font-extrabold text-stone-600">${th('월')}${th('건수')}${th('금액')}${keys.map(th).join('')}${hasNone ? th('분류 없음') : ''}</tr></thead>
      <tbody>${ms.map((o) => `<tr onclick="CorpCard.setMonth(${o.m})" onkeydown="if(event.key==='Enter')CorpCard.setMonth(${o.m})" tabindex="0" class="border-b border-stone-100 hover:bg-amber-50/60 cursor-pointer"><td class="py-2 px-2 text-center font-extrabold text-stone-900">${o.m}월</td><td class="py-2 px-2 text-center tabular-nums">${o.n || '-'}</td><td class="py-2 px-2 text-right tabular-nums font-extrabold whitespace-nowrap ${o.sum ? 'text-stone-900' : 'text-stone-300'}">${o.sum ? won(o.sum) : '-'}</td>${keys.map((k) => cell(o.by[k] || 0)).join('')}${hasNone ? cell(o.by[''] || 0) : ''}</tr>`).join('')}</tbody>
      <tfoot><tr class="bg-stone-50 font-extrabold text-stone-900"><td class="py-2.5 px-2 text-center">합계</td><td class="py-2.5 px-2 text-center tabular-nums">${tot.n}</td><td class="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">${won(tot.sum)}</td>${keys.map((k) => `<td class="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">${won(tot.by[k] ? tot.by[k].sum : 0)}</td>`).join('')}${hasNone ? `<td class="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">${won(tot.by[''] ? tot.by[''].sum : 0)}</td>` : ''}</tr></tfoot></table></div>`;
  }
  function listHtml(list) {
    if (!list.length) return `<div class="py-10 text-center text-sm text-stone-400">${K.all ? '이 해에 적은 내역이 없습니다.' : `이 달에 적은 내역이 없습니다.${isView() ? '' : ' 달력의 날짜를 눌러 적어 주세요.'}`}</div>`;
    const rows = list.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));
    const th = (t, cls) => `<th class="py-2.5 px-2 text-center ${cls || ''}">${t}</th>`;
    return `<div class="overflow-x-auto border border-stone-200 rounded-2xl"><table class="w-full border-collapse text-xs"><thead><tr class="bg-stone-100 border-b border-stone-200 font-extrabold text-stone-600">${th('사용일자')}${th('분류')}${th('사용자')}${th('요청자')}${th('사용처')}${th('사용내역')}${th('수량')}${th('금액')}${th('카드')}${th('승인번호')}${th('전표')}</tr></thead>
      <tbody>${rows.map((u) => `<tr onclick="CorpCard.open(${u.id})" onkeydown="if(event.key==='Enter')CorpCard.open(${u.id})" tabindex="0" class="border-b border-stone-100 hover:bg-amber-50/60 cursor-pointer text-center"><td class="py-2 px-2 whitespace-nowrap tabular-nums">${esc(mdw(u.date))}</td><td class="py-2 px-2 whitespace-nowrap">${catTag(catOf(u))}</td><td class="py-2 px-2 whitespace-nowrap">${u.user ? esc(u.user) : chip('bad', '없음')}</td><td class="py-2 px-2 whitespace-nowrap">${esc(u.requester)}</td><td class="py-2 px-2 text-left font-extrabold text-stone-900">${u.merchant ? esc(u.merchant) : chip('bad', '없음')}</td><td class="py-2 px-2 text-left text-stone-600 max-w-[420px]">${esc(u.detail)}</td><td class="py-2 px-2 whitespace-nowrap tabular-nums">${qfmt(u.qty)}</td><td class="py-2 px-2 whitespace-nowrap tabular-nums font-extrabold ${u.amount < 0 ? 'text-rose-700' : 'text-stone-900'}">${u.amount ? won(u.amount) : chip('bad', '없음')}</td><td class="py-2 px-2 whitespace-nowrap">${cardTag(u.card_id)}</td><td class="py-2 px-2 whitespace-nowrap tabular-nums">${esc(u.approval)}</td><td class="py-2 px-2 whitespace-nowrap">${fileMark((u.files || []).length)}</td></tr>`).join('')}</tbody>
      <tfoot><tr class="bg-stone-50 font-extrabold text-stone-900"><td colspan="7" class="py-2.5 px-3 text-left">${rows.length}건</td><td class="py-2.5 px-2 text-center tabular-nums">${won(rows.reduce((s, u) => s + u.amount, 0))}</td><td colspan="3"></td></tr></tfoot></table></div>`;
  }
  // 연도 고르기: 2025년(시트에서 옮긴 첫 해)부터 올해까지, 보고 있는 해가 그 밖이면 그 해도
  function years() { const now = +today().slice(0, 4), cur = +K.ym.slice(0, 4), out = []; for (let yy = Math.min(2025, cur); yy <= Math.max(now, cur); yy++) out.push(yy); return out.reverse(); }
  function paint() {
    const el = root(); if (!el) return;
    if (!$id('ccMain')) el.innerHTML = '<div id="ccMain"></div><div id="ccModal"></div><div id="ccViewer"></div>';
    if (!K.ym) K.ym = today().slice(0, 7);
    const y = +K.ym.slice(0, 4), m = +K.ym.slice(5, 7), ok = K.loaded && !K.error, list = monthUses(), ro = isView();
    const badge = K.loading || API_BASE === null ? 'bg-amber-50 text-amber-900 border-amber-200' : ok ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-rose-50 text-rose-800 border-rose-200';
    const guide = API_BASE === null ? '<div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"><b>법인 카드 사용내역은 새 주소에서만 쓸 수 있습니다.</b></div>'
      : !K.loading && K.error ? `<div class="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"><b>법인 카드 사용내역을 불러오지 못했습니다.</b> ${esc(K.error)}</div>` : '';
    $id('ccMain').innerHTML = `
      <div class="bg-stone-100/90 border-b border-stone-200"><div class="max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-baseline gap-x-2"><h2 class="text-base font-extrabold text-stone-900">법인 카드 사용내역</h2><span class="text-xs text-stone-500">${ro ? '조회 전용 — 내용과 카드 전표를 보고 내려받을 수 있습니다' : '내역마다 [저장]을 눌러야 저장됩니다'}</span></div>
        <div class="flex items-center gap-2">
          <span title="법인 카드 DB: Cloudflare (글 D1 · 전표 R2)" class="flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-semibold border whitespace-nowrap ${badge}"><span class="w-1.5 h-1.5 rounded-full ${K.loading || API_BASE === null ? 'bg-amber-500' : ok ? 'bg-emerald-500' : 'bg-rose-500'}"></span><span id="ccStatusText">${esc(K.status)}</span></span>
          ${isAdmin() ? `<button type="button" onclick="CorpCard.cardsAdmin()" class="${BTN}"><i data-lucide="credit-card" class="w-3.5 h-3.5"></i>카드 목록</button>` : ''}
          <button type="button" onclick="CorpCard.pull(true)" title="새로 불러오기" class="flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 cursor-pointer"><i data-lucide="refresh-cw" class="w-4 h-4"></i></button>
        </div>
      </div></div>
      <div class="max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-4 flex flex-col gap-3">
        ${guide}
        ${K.loaded ? `<div class="bg-white rounded-2xl border border-stone-200 shadow-xs p-4 flex flex-col gap-3">
          <div class="flex flex-wrap items-center gap-1.5">
            <div class="flex items-center gap-1 bg-stone-100 border border-stone-200 rounded-xl px-2.5 py-1"><i data-lucide="calendar" class="w-3.5 h-3.5 text-amber-700"></i><select onchange="CorpCard.setYear(this.value)" aria-label="연도" class="text-xs font-extrabold text-stone-900 bg-transparent focus:outline-none cursor-pointer pr-1">${years().map((yy) => `<option value="${yy}"${yy === y ? ' selected' : ''}>${yy}년</option>`).join('')}</select></div>
            <div class="flex flex-wrap items-center gap-1">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((mm) => `<button type="button" onclick="${mm ? `CorpCard.setMonth(${mm})` : 'CorpCard.setAll()'}" class="px-2.5 py-1 rounded-xl text-xs transition cursor-pointer ${(mm ? !K.all && mm === m : K.all) ? 'bg-amber-600 text-white font-extrabold shadow-xs' : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200 font-bold'}">${mm ? `${mm}월` : '연간전체'}</button>`).join('')}</div>
            <button type="button" onclick="CorpCard.goToday()" class="px-2.5 py-1 rounded-xl text-xs font-bold bg-white text-stone-600 hover:bg-stone-100 border border-stone-200 cursor-pointer">이번 달</button>
            <span class="ml-auto"></span>
            ${canExport() ? `<button type="button" onclick="CorpCard.exportPreview()" class="${BTN_XLS}"><i data-lucide="file-spreadsheet" class="w-3.5 h-3.5"></i>엑셀 내려받기</button>` : ''}
            ${ro ? '' : `<button type="button" onclick="CorpCard.newAt()" class="${BTN_DARK}"><i data-lucide="plus" class="w-3.5 h-3.5"></i>새 내역 작성</button>`}
          </div>
          ${K.all ? `${summaryHtml(list)}<div class="grid grid-cols-1 xl:grid-cols-2 gap-3">${catChartHtml(list)}${monthChartHtml(list)}</div>${monthTableHtml(list)}<div class="text-xs text-stone-500">월별 막대나 표의 줄을 누르면 그 달의 달력으로 갑니다.</div>`
            : `<div class="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-3">${summaryHtml(list, true)}${catChartHtml(list)}</div>
          <div class="overflow-x-auto"><div class="min-w-[760px] rounded-2xl border border-stone-200 overflow-hidden bg-white"><div class="grid grid-cols-7 bg-stone-100 border-b border-stone-200">${WD.map((w, i) => `<div class="py-2 text-center text-xs font-extrabold ${i === 0 ? 'text-rose-600' : i === 6 ? 'text-blue-600' : 'text-stone-600'}">${w}</div>`).join('')}</div>${range().weeks.map(weekHtml).join('')}</div></div>
          <div class="text-xs text-stone-500">${ro ? '막대나 아래 표의 줄을 누르면 내용과 카드 전표를 봅니다.' : '날짜를 누르면 그날 카드 사용 내역을 추가할 수 있습니다.'}</div>`}
        </div>
        <div class="bg-white rounded-2xl border border-stone-200 shadow-xs p-4"><h3 class="text-base font-extrabold text-stone-900 mb-2.5">${K.all ? `${y}년` : `${m}월`} 사용내역 <span class="text-xs font-bold text-stone-500">${list.length}건 · 최근 날짜부터</span></h3>${listHtml(list)}</div>` : K.loading ? '<div class="py-16 text-center text-sm text-stone-400">불러오는 중입니다.</div>' : ''}
      </div>`;
    icons();
  }

  // ======================= 창(모달) =======================
  function openModal(kind, html, wide) {
    modalKind = kind; dirty = false;
    $id('ccModal').innerHTML = `<div class="fixed inset-0 bg-stone-950/60 backdrop-blur-xs z-50 flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto" onmousedown="if(event.target===this)CorpCard.close()">
      <div id="ccBox" class="bg-white rounded-2xl shadow-2xl w-full ${wide || 'max-w-[760px]'} flex flex-col max-h-[calc(100vh-16px)] sm:max-h-[calc(100vh-32px)]">${html}</div></div>`;
    icons();
    return $id('ccBox');
  }
  const head = (title, sub) => `<div class="px-5 py-3 border-b border-stone-200 flex items-center justify-between gap-2"><div class="min-w-0"><h3 class="text-base font-extrabold text-stone-900">${title}</h3>${sub ? `<div class="text-xs text-stone-500 mt-0.5">${sub}</div>` : ''}</div><button type="button" onclick="CorpCard.close()" title="닫기" class="w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 cursor-pointer text-lg">×</button></div>`;
  function close(force) {
    if (busy) return false;
    if (!force && dirty && !confirm('저장하지 않은 내용이 있습니다. 닫을까요?')) return false;
    newFiles.forEach((p) => { try { URL.revokeObjectURL(p.url); } catch (e) {} });
    newFiles = []; delFiles = []; cur = null; dirty = false; modalKind = '';
    const h = $id('ccModal'); if (h) h.innerHTML = '';
    return true;
  }

  // 그날 목록: 하루에 4건 이상일 때 '+N건 더보기'를 누르면
  function dayList(d) {
    const list = K.data.uses.filter((u) => u.date === d);
    openModal('day', `${head(esc(mdw(d)), `${list.length}건 · ${won(list.reduce((s, u) => s + u.amount, 0))}원`)}
      <div class="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-1.5">${list.map((u) => `<button type="button" onclick="CorpCard.open(${u.id})" class="w-full flex items-center gap-3 text-left rounded-xl border border-stone-200 hover:bg-amber-50 px-3 py-2 cursor-pointer"><span class="min-w-0 flex-1"><span class="block text-sm font-extrabold text-stone-900 truncate">${esc(merOf(u))}</span><span class="block text-xs text-stone-500 truncate">${esc([u.user, u.detail].filter(Boolean).join(' · '))}</span></span><span class="shrink-0 w-14 flex justify-center">${cardTag(u.card_id)}</span><b class="shrink-0 w-24 text-right text-sm tabular-nums ${u.amount < 0 ? 'text-rose-700' : 'text-stone-900'}">${won(u.amount)}</b></button>`).join('')}</div>
      <div class="px-5 py-3 border-t border-stone-200 flex items-center gap-2">${isView() ? '' : `<button type="button" onclick="CorpCard.newAt('${d}')" class="${BTN_DARK}">사용 내역 추가</button>`}<span class="ml-auto"></span><button type="button" onclick="CorpCard.close()" class="${BTN}">닫기</button></div>`, 'max-w-[560px]');
  }

  // ======================= 내역 창 =======================
  // 사용자·요청자 고르는 칸: 누르면 이름 목록이 펼쳐짐. 목록 = 권한 관리에 적은 계정 이름 + 최근 1년에 적힌 이름, 가나다순.
  //  목록에 없는 이름은 맨 아래 '직접 입력'을 고르면 옆에 글자 칸이 나옴. 실제 값은 글자 칸(#ccUser, #ccReq)에 들어감
  function nameList() {
    const out = [];
    try { const ns = window.Perms && window.Perms.names ? window.Perms.names() : []; ns.forEach((n) => { if (n && !out.includes(n)) out.push(n); }); } catch (e) {}
    ((K.data && K.data.names) || []).forEach((n) => { if (n && !out.includes(n)) out.push(n); });
    return out.sort((a, b) => a.localeCompare(b, 'ko'));
  }
  function nameField(id, label, value, names, dis) {
    const etc = !!value && !names.includes(value);
    return `<div><label class="${LABEL}" for="${id}Sel">${label}</label><div class="flex gap-1.5"><select id="${id}Sel" onchange="CorpCard.pickName('${id}', this.value)" class="${INPUT} cursor-pointer"${dis}><option value="">선택</option>${names.map((n) => `<option value="${esc(n)}"${n === value ? ' selected' : ''}>${esc(n)}</option>`).join('')}<option value="__etc"${etc ? ' selected' : ''}>직접 입력</option></select><input type="text" id="${id}" maxlength="30" value="${esc(value)}" placeholder="이름" aria-label="${label} 직접 입력" class="${INPUT} ${etc ? '' : 'hidden'}"${dis}></div></div>`;
  }
  function pickName(id, v) { const inp = $id(id); if (!inp) return; if (v === '__etc') { inp.classList.remove('hidden'); inp.value = ''; inp.focus(); } else { inp.classList.add('hidden'); inp.value = v; } }
  function open(id) { const u = K.data.uses.find((x) => x.id === id); if (!u) return; if (modalKind && !close()) return; edit(u); }
  function newAt(day) {
    if (isView()) return;
    if (modalKind && !close()) return;
    const t = today(), d = day || (K.all ? (t.slice(0, 4) === K.ym.slice(0, 4) ? t : K.ym.slice(0, 4) + '-01-01') : t.slice(0, 7) === K.ym ? t : K.ym + '-01');
    const act = (K.data.cards || []).filter((c) => c.active), mine = who(K.data.email || '');
    edit({ date: d, card_id: act.length === 1 ? act[0].id : null, user: mine && !/@/.test(mine) ? mine : '' });
  }
  function edit(u) {
    newFiles = []; delFiles = []; busy = false;
    cur = { id: u.id || 0, rev: u.rev || 0, date: u.date, card_id: u.card_id == null ? '' : u.card_id, user: u.user || '', requester: u.requester || '', amount: u.amount == null || u.amount === 0 ? '' : String(u.amount), merchant: u.merchant || '', detail: u.detail || '', category: u.id || u.category ? catOf(u) : '', qty: u.qty == null ? '' : u.qty, approval: u.approval || '', memo: u.memo || '', files: (u.files || []).slice(), by: u.id ? u : null };
    const ro = isView(), dis = ro ? ' disabled' : '';
    const isNew = !cur.id, by = cur.by, canDel = !ro && !isNew && (isAdmin() || (by && by.created_by === K.data.email));
    const names = nameList(), cards = (K.data.cards || []).filter((c) => c.active || c.id === cur.card_id);
    const sub = by ? `${String(by.created_by || '').startsWith('import:') ? '시트에서 가져옴' : by.created_by ? `작성 ${esc(who(by.created_by))}` : '작성'} · ${esc(String(by.created_at || '').slice(0, 16))}${by.updated_at && by.updated_at !== by.created_at ? ` · 고침 ${by.updated_by ? esc(who(by.updated_by)) + ' ' : ''}${esc(String(by.updated_at).slice(0, 16))}` : ''}` : '';
    const box = openModal('edit', `${head(isNew ? '새 카드 사용내역' : '카드 사용내역', sub)}
      <div class="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div><label class="${LABEL}" for="ccDate">사용일자 <span class="text-rose-600">*</span></label><input type="date" id="ccDate" value="${esc(cur.date)}" class="${INPUT}"${dis}></div>
          <div><label class="${LABEL}" for="ccAmt">금액 (원) <span class="text-rose-600">*</span> <span class="font-semibold text-stone-400">취소·환급은 앞에 -</span></label><input type="text" inputmode="numeric" autocomplete="off" id="ccAmt" value="${esc(mfmt(cur.amount))}" placeholder="0" oninput="this.value=CorpCard._mfmt(this.value)" class="${INPUT} text-right font-extrabold tabular-nums"${dis}></div>
          ${nameField('ccUser', '사용자', cur.user, names, dis)}
          ${nameField('ccReq', '요청자', cur.requester, names, dis)}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div><label class="${LABEL}" for="ccMer">사용처 <span class="text-rose-600">*</span></label><input type="text" id="ccMer" maxlength="80" value="${esc(cur.merchant)}" placeholder="상호 (예: 쿠팡)" class="${INPUT} font-bold"${dis}></div>
          <div><label class="${LABEL}" for="ccCat">분류</label><select id="ccCat" class="${INPUT} cursor-pointer"${dis}><option value="">분류 없음</option>${CATS().map((k) => `<option value="${esc(k)}"${k === cur.category ? ' selected' : ''}>${esc(k)}</option>`).join('')}</select></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div><label class="${LABEL}" for="ccCard">카드</label><select id="ccCard" class="${INPUT} cursor-pointer"${dis}><option value="">${cards.length ? '선택' : '등록된 카드 없음'}</option>${cards.map((c) => `<option value="${c.id}"${c.id === cur.card_id ? ' selected' : ''}>${esc(cardName(c.id))}</option>`).join('')}</select></div>
          <div><label class="${LABEL}" for="ccApp">카드 승인번호</label><input type="text" id="ccApp" inputmode="numeric" maxlength="40" value="${esc(cur.approval)}" placeholder="전표의 승인번호" class="${INPUT} tabular-nums"${dis}></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_150px] gap-3">
          <div><label class="${LABEL}" for="ccDet">사용내역</label><textarea id="ccDet" rows="3" maxlength="2000" class="${INPUT} !h-auto py-2 resize-y leading-relaxed"${dis}>${esc(cur.detail)}</textarea></div>
          <div><label class="${LABEL}" for="ccQty">수량 <span class="font-semibold text-stone-400">선택</span></label><input type="text" inputmode="decimal" autocomplete="off" id="ccQty" maxlength="14" value="${esc(qfmt(cur.qty))}" placeholder="예: 120" class="${INPUT} text-right tabular-nums"${dis}></div>
        </div>
        <div><span class="${LABEL}">카드전표 이미지 or PDF 첨부</span><div id="ccFiles"></div></div>
        ${cur.memo ? `<div class="text-xs text-stone-500">확인 메모(시트에서 가져옴): ${esc(cur.memo)}</div>` : ''}
      </div>
      <div class="px-5 py-3 border-t border-stone-200 flex flex-wrap items-center gap-2">
        ${canDel ? '<button type="button" onclick="CorpCard.remove()" class="flex items-center gap-1.5 px-3 h-10 rounded-xl text-xs font-bold bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 cursor-pointer"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i>삭제</button>' : ''}
        ${isNew || ro ? '' : `<button type="button" onclick="CorpCard.audit()" class="${BTN} !h-10">변경 기록</button>`}
        <span class="ml-auto"></span>
        <button type="button" onclick="CorpCard.close()" class="flex items-center justify-center px-4 h-10 rounded-xl text-sm font-bold bg-white border border-stone-300 text-stone-700 hover:bg-stone-50 cursor-pointer">닫기</button>
        ${ro ? '' : '<button type="button" id="ccSave" onclick="CorpCard.save()" class="flex items-center justify-center px-5 h-10 rounded-xl text-sm font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer disabled:bg-stone-400 disabled:cursor-wait">저장</button>'}
      </div>`);
    if (!ro) {
      const mark = () => { dirty = true; };
      box.addEventListener('input', mark); box.addEventListener('change', mark);
      box.addEventListener('paste', (e) => { const fs = Array.from((e.clipboardData && e.clipboardData.files) || []).filter((x) => /^image\//.test(x.type) || x.type === 'application/pdf'); if (!fs.length || !K.data.files) return; e.preventDefault(); addFiles(fs); });
    }
    paintFiles();
    if (isNew && !ro) setTimeout(() => { const t = $id('ccAmt'); if (t) t.focus(); }, 30);
  }

  // ---------- 전표 파일 ----------
  function paintFiles() {
    const el = $id('ccFiles'); if (!el || !cur) return;
    if (!K.data.files) { el.innerHTML = `<div class="text-xs text-stone-500">파일 저장소(R2)가 아직 연결되지 않아 전표를 넣을 수 없습니다. 글은 저장됩니다.</div>`; return; }
    const ro = isView(), kept = cur.files.filter((f) => !delFiles.includes(f.id)), count = kept.length + newFiles.length;
    const one = (f, src, id, tmp) => { const pdf = f.type === 'application/pdf'; return `<div class="relative w-24 h-24 rounded-xl overflow-hidden border border-stone-200 bg-stone-100"><button type="button" onclick="CorpCard.viewFile('${esc(id)}','${esc(tmp)}',${pdf ? 1 : 0})" title="${esc(f.name || '')} · ${pdf ? '새 창에서 열기' : '크게 보기'}" class="block w-full h-full cursor-pointer">${pdf ? `<span class="flex flex-col w-full h-full items-center justify-center gap-1 px-1 text-xs text-stone-600"><b class="px-1.5 py-0.5 rounded bg-rose-600 text-white">PDF</b><span class="w-full truncate text-center">${esc(String(f.name || '').slice(0, 18))}</span></span>` : src ? `<img src="${esc(src)}" alt="${esc(f.name || '카드 전표')}" class="w-full h-full object-cover">` : `<span data-cc-wait="${esc(id)}" class="flex w-full h-full items-center justify-center text-xs text-stone-400">불러오는 중</span>`}</button>${ro ? '' : `<button type="button" onclick="CorpCard.dropFile('${esc(id)}','${esc(tmp)}')" aria-label="전표 빼기" title="전표 빼기" class="absolute top-1 right-1 w-6 h-6 inline-flex items-center justify-center rounded-full bg-stone-900/70 text-white text-sm hover:bg-rose-600 cursor-pointer">×</button>`}${tmp ? '<span class="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-amber-500 text-white text-xs font-bold">새 파일</span>' : ''}</div>`; };
    el.innerHTML = `<div class="flex flex-wrap gap-2">${kept.map((f) => one(f, fileUrl.get(f.id) || '', f.id, '')).join('')}${newFiles.map((f) => one(f, f.url, '', f.tmp)).join('')}
        ${!ro && count < FILE_MAX ? '<label class="w-24 h-24 rounded-xl border-2 border-dashed border-stone-300 hover:border-amber-500 hover:bg-amber-50 flex flex-col items-center justify-center gap-1 text-xs font-bold text-stone-500 cursor-pointer"><i data-lucide="paperclip" class="w-5 h-5"></i>전표 추가<input type="file" accept="image/*,application/pdf" multiple class="hidden" onchange="CorpCard.pickFiles(this)"></label>' : ''}</div>
      <div class="mt-1 text-xs text-stone-500">${ro ? (count ? `${count}개 · 누르면 크게 봅니다` : '첨부한 전표가 없습니다') : `${count}/${FILE_MAX}개 · 이미지는 이 창에서 붙여넣기(Ctrl+V)로도 넣습니다 · 한 개 10MB까지`}${delFiles.length ? ` · <b class="text-rose-700">${delFiles.length}개는 [저장]을 누르면 지워집니다</b>` : ''}</div>`;
    icons();
    kept.filter((f) => f.type !== 'application/pdf').forEach((f) => {
      if (fileUrl.has(f.id)) return; fileUrl.set(f.id, '');
      blobOf(f.id).then((b) => { fileUrl.set(f.id, URL.createObjectURL(b)); if (cur) paintFiles(); }).catch(() => { fileUrl.delete(f.id); document.querySelectorAll(`[data-cc-wait="${f.id}"]`).forEach((e) => { e.textContent = '불러오기 실패'; }); });
    });
  }
  const blobOf = (id) => api('GET', '/api/carduse/files/' + id, { asBlob: true, timeout: 60000 });
  // 이미지: 4MB 이하 JPG·PNG·WEBP 는 그대로(전표 글자가 뭉개지지 않게), 더 크거나 다른 형식이면 긴 변 2600px JPG로 줄임. PDF 는 그대로
  async function fit(file) {
    if (file.type === 'application/pdf') { if (file.size > 10 * 1024 * 1024) throw new Error('10MB를 넘습니다'); return file; }
    if (['image/jpeg', 'image/png', 'image/webp'].includes(file.type) && file.size <= KEEP) return file;
    const src = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const k = Math.min(1, EDGE / Math.max(src.width, src.height)), cv = document.createElement('canvas'); cv.width = Math.round(src.width * k); cv.height = Math.round(src.height * k);
    const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(src, 0, 0, cv.width, cv.height); try { src.close(); } catch (e) {}
    const blob = await new Promise((res) => cv.toBlob(res, 'image/jpeg', 0.9));
    if (!blob) throw new Error('이미지를 줄이지 못했습니다');
    return blob;
  }
  async function addFiles(files) {
    if (!cur) return;
    let room = FILE_MAX - (cur.files.filter((f) => !delFiles.includes(f.id)).length + newFiles.length), failed = 0, skipped = 0;
    for (const f of files) {
      if (!/^image\//.test(f.type || '') && f.type !== 'application/pdf') { failed++; continue; }
      if (room <= 0) { skipped++; continue; }
      try { const blob = await fit(f), type = blob.type || 'image/jpeg', ext = type === 'application/pdf' ? 'pdf' : type.split('/')[1].replace('jpeg', 'jpg'); newFiles.push({ tmp: uid(), blob, type, url: URL.createObjectURL(blob), name: f.name && f.name !== 'image.png' ? (blob === f ? f.name : f.name.replace(/\.[^.]+$/, '') + '.jpg') : `전표_${cur.date}.${ext}` }); room--; } catch (e) { failed++; }
    }
    if (failed) toast(`${failed}개는 이미지·PDF가 아니거나 열 수 없어 넣지 못했습니다`, true);
    if (skipped) toast(`전표는 한 건에 ${FILE_MAX}개까지입니다. ${skipped}개는 넣지 않았습니다`, true);
    dirty = true; paintFiles();
  }
  function pickFiles(input) { const fs = Array.from(input.files || []); input.value = ''; addFiles(fs); }
  function dropFile(id, tmp) {
    if (!cur) return;
    if (tmp) { const p = newFiles.find((x) => x.tmp === tmp); if (p) { try { URL.revokeObjectURL(p.url); } catch (e) {} } newFiles = newFiles.filter((x) => x.tmp !== tmp); }
    else if (id && !delFiles.includes(id)) delFiles.push(id);
    dirty = true; paintFiles();
  }
  async function viewFile(id, tmp, pdf) {
    let src = tmp ? (newFiles.find((p) => p.tmp === tmp) || {}).url : fileUrl.get(id);
    if (pdf) { // PDF 는 새 창(탭)에서 엶. 창은 누르는 순간 먼저 열어 둬야 브라우저가 막지 않음
      const w = window.open('', '_blank');
      try { if (!src) { src = URL.createObjectURL(await blobOf(id)); fileUrl.set(id, src); } if (w) w.location = src; else toast('새 창이 막혀 있습니다. 브라우저의 팝업 차단을 풀어 주세요', true); }
      catch (e) { if (w) w.close(); toast('전표를 불러오지 못했습니다', true); }
      return;
    }
    if (!src) return;
    const v = $id('ccViewer'); if (!v) return;
    v.innerHTML = `<div class="fixed inset-0 bg-stone-950/85 z-[70] flex items-center justify-center p-4 cursor-zoom-out" onclick="document.getElementById('ccViewer').innerHTML=''"><img src="${esc(src)}" alt="카드 전표 크게 보기" class="max-w-full max-h-full rounded-lg shadow-2xl"><button type="button" aria-label="닫기" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white text-2xl hover:bg-white/30 cursor-pointer">×</button></div>`;
  }

  // ---------- 저장·삭제·변경 기록 ----------
  async function save() {
    if (!cur || busy) return;
    const btn = $id('ccSave');
    const body = { id: cur.id || undefined, rev: cur.rev, date: $id('ccDate').value, card_id: $id('ccCard').value, user: $id('ccUser').value, requester: $id('ccReq').value, amount: mval($id('ccAmt').value), merchant: $id('ccMer').value.trim(), detail: $id('ccDet').value, category: $id('ccCat').value, qty: mval($id('ccQty').value), approval: $id('ccApp').value };
    if (!body.date) { toast('사용일자를 넣어 주세요', true); $id('ccDate').focus(); return; }
    if (!/^-?\d+$/.test(body.amount) || Number(body.amount) === 0) { toast('금액을 숫자로 넣어 주세요', true); $id('ccAmt').focus(); return; }
    if (!body.merchant) { toast('사용처를 적어 주세요', true); $id('ccMer').focus(); return; }
    if (body.qty !== '' && !/^\d+(\.\d{1,3})?$/.test(body.qty)) { toast('수량을 숫자로 넣어 주세요', true); $id('ccQty').focus(); return; }
    busy = true; btn.disabled = true; btn.textContent = '저장 중';
    const fails = [];
    try {
      const j = await api('PUT', '/api/carduse', { json: body });
      const U = j.use; cur.id = U.id; cur.rev = U.rev; cur.by = U; cur.date = U.date;
      for (const id of delFiles.slice()) {
        try { await api('DELETE', '/api/carduse/files/' + id); } catch (e) { if (e.status !== 404) { fails.push('전표 삭제: ' + e.message); continue; } }
        delFiles = delFiles.filter((x) => x !== id); cur.files = cur.files.filter((f) => f.id !== id);
      }
      for (const p of newFiles.slice()) {
        try { const r = await api('POST', `/api/carduse/${cur.id}/files?name=${encodeURIComponent(p.name)}`, { blob: p.blob, type: p.type, timeout: 90000 }); fileUrl.set(r.file.id, p.url); cur.files.push(r.file); newFiles = newFiles.filter((x) => x.tmp !== p.tmp); }
        catch (e) { fails.push('전표 올리기: ' + e.message); }
      }
    } catch (e) { busy = false; btn.disabled = false; btn.textContent = '저장'; toast(e.message, true); return; }
    busy = false;
    const savedDate = cur.date;
    if (fails.length) { btn.disabled = false; btn.textContent = '저장'; toast(`글은 저장했지만 전표 ${fails.length}건이 실패했습니다. [저장]을 다시 눌러 주세요 (${fails[0]})`, true); paintFiles(); pull(false); return; }
    toast('카드 사용내역을 저장했습니다');
    newFiles = []; // 올린 파일의 화면 주소는 fileUrl 이 계속 씀 (close 가 풀지 않게)
    close(true);
    { const r = range(); if (savedDate < r.from || savedDate > r.to) K.ym = savedDate.slice(0, 7); } // 보던 기간 밖의 날짜로 저장했으면 그 달(연간전체면 그 해)로 옮김
    pull(false);
  }
  async function remove() {
    if (!cur || !cur.id || busy) return;
    const n = cur.files.length;
    if (!confirm(`'${cur.merchant || '(사용처 없음)'} ${won(cur.amount)}원' 내역을 지울까요?${n ? `\n카드 전표 ${n}개도 함께 지워집니다.` : ''}\n지우면 되돌릴 수 없습니다. (변경 기록에는 글이 남습니다)`)) return;
    busy = true;
    try { await api('DELETE', '/api/carduse/' + cur.id); busy = false; toast('내역을 지웠습니다'); close(true); pull(false); }
    catch (e) { busy = false; toast(e.message, true); }
  }
  const ACT = { 'carduse.create': '새로 적음', 'carduse.update': '고침', 'carduse.file.add': '전표 올림', 'carduse.file.delete': '전표 지움', 'carduse.delete': '지움' };
  const FIELD = { date: '사용일자', card_id: '카드', user: '사용자', requester: '요청자', amount: '금액', merchant: '사용처', detail: '사용내역', category: '분류', qty: '수량', approval: '승인번호' };
  async function audit() {
    if (!cur || !cur.id) return;
    if (dirty && !confirm('저장하지 않은 내용이 있습니다. 변경 기록을 보면 사라집니다. 볼까요?')) return;
    const id = cur.id; let rows;
    try { rows = (await api('GET', `/api/carduse/${id}/audit`)).rows; } catch (e) { toast(e.message, true); return; }
    close(true);
    const val = (k, v) => (k === 'card_id' ? (v == null || v === '' ? '없음' : cardName(Number(v)) || `#${v}`) : k === 'amount' ? won(v) : k === 'qty' ? (qfmt(v) || '빈칸') : String(v == null ? '' : v) || '빈칸');
    const line = (a) => {
      let b = null, f = null; try { b = a.before ? JSON.parse(a.before) : null; f = a.after ? JSON.parse(a.after) : null; } catch (e) {}
      let what = '';
      if (a.action === 'carduse.update' && b && f) { const old = { date: b.use_date, card_id: b.card_id, user: b.user_name || '', requester: b.requester || '', amount: b.amount, merchant: b.merchant || '', detail: b.detail || '', category: b.category || '', qty: b.qty == null ? '' : b.qty, approval: b.approval || '' }; what = Object.keys(FIELD).filter((k) => String(old[k] ?? '') !== String(f[k] ?? '')).map((k) => `${FIELD[k]}: ${esc(val(k, old[k]))} → <b>${esc(val(k, f[k]))}</b>`).join(' · ') || '바뀐 칸 없음'; }
      else if (/file/.test(a.action)) what = esc(((f || b) || {}).name || '');
      return `<div class="py-2 border-b border-stone-100 text-xs"><div class="flex flex-wrap items-center gap-x-2"><b class="text-stone-900">${esc(ACT[a.action] || a.action)}</b><span class="text-stone-500 tabular-nums">${esc(String(a.at).slice(0, 16))}</span><span class="text-stone-600">${esc(String(a.actor).startsWith('import:') ? '시트에서 가져옴' : who(a.actor))}</span></div>${what ? `<div class="mt-0.5 text-stone-700">${what}</div>` : ''}</div>`;
    };
    openModal('audit', `${head('변경 기록', '누가 언제 무엇을 바꿨는지 · 최근 것부터')}<div class="flex-1 overflow-y-auto px-5 py-3">${rows.length ? rows.map(line).join('') : '<div class="py-8 text-center text-sm text-stone-400">기록이 없습니다. (시트에서 가져온 뒤 고친 적이 없는 줄)</div>'}</div><div class="px-5 py-3 border-t border-stone-200 flex"><span class="ml-auto"></span><button type="button" onclick="CorpCard.close()" class="${BTN}">닫기</button></div>`, 'max-w-[640px]');
  }

  // ======================= 엑셀·전표 내려받기 (관리자·조회 계정) =======================
  //  미리보기 창에서 엑셀에 들어갈 표를 그대로 보여 주고, [엑셀] 또는 [엑셀 + 전표(zip)]로 내려받음
  //  전표 파일 이름 = 순번_날짜_사용처_금액 → 엑셀의 순번과 맞춰 찾을 수 있음
  const safe = (t) => String(t || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40) || '이름없음';
  const extOf = (f) => (f.type === 'application/pdf' ? 'pdf' : f.type === 'image/png' ? 'png' : f.type === 'image/webp' ? 'webp' : 'jpg');
  function exportRows() {
    const list = monthUses().slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id));
    return list.map((u, i) => { const no = i + 1, c = u.card_id == null ? null : cardOf(u.card_id);
      const files = (u.files || []).map((f, k) => ({ id: f.id, name: `${String(no).padStart(3, '0')}_${u.date}_${safe(u.merchant)}_${u.amount}${u.files.length > 1 ? `_${k + 1}` : ''}.${extOf(f)}` }));
      return { no, u, card: c ? c.name : '', last4: c ? c.last4 || '' : '', files }; });
  }
  function exportBook(rows) {
    const H = ['순번', '사용일자', '분류', '카드', '카드번호', '사용자', '요청자', '사용처', '사용내역', '수량', '금액', '승인번호', '전표 수', '전표 파일', '확인 메모'].map((v) => ({ v, s: 'h' }));
    const body = rows.map((r) => [r.no, r.u.date, catOf(r.u), r.card, r.last4, r.u.user, r.u.requester, r.u.merchant, r.u.detail, r.u.qty == null ? '' : r.u.qty, { v: r.u.amount, s: 'n' }, r.u.approval, r.files.length, r.files.map((f) => f.name).join(', '), r.u.memo]);
    const total = rows.reduce((s, r) => s + r.u.amount, 0);
    const by = {}; rows.forEach((r) => { const k = r.last4 + '|' + r.card; (by[k] || (by[k] = { card: r.card || '카드 미지정', last4: r.last4, n: 0, sum: 0 })).n++; by[k].sum += r.u.amount; });
    const cards = Object.values(by).sort((a, b) => b.sum - a.sum);
    const byCat = {}; rows.forEach((r) => { const k = catOf(r.u) || '분류 없음'; (byCat[k] || (byCat[k] = { n: 0, sum: 0 })).n++; byCat[k].sum += r.u.amount; });
    const catRows = CATS().concat(['분류 없음']).filter((k) => byCat[k]).map((k) => [k, byCat[k].n, { v: byCat[k].sum, s: 'n' }]);
    return [
      { name: `${per()} 사용내역`, cols: [6, 12, 14, 18, 9, 10, 10, 26, 40, 8, 13, 14, 7, 44, 44], rows: [H].concat(body, [['', '', '', '', '', '', '', { v: '합계', s: 'b' }, { v: `${rows.length}건`, s: 'b' }, '', { v: total, s: 'nb' }]]) },
      { name: '분류별 합계', cols: [18, 8, 14], rows: [['분류', '건수', '금액'].map((v) => ({ v, s: 'h' }))].concat(catRows, [[{ v: '합계', s: 'b' }, { v: rows.length, s: 'b' }, { v: total, s: 'nb' }]]) },
      { name: '카드별 합계', cols: [22, 10, 8, 14], rows: [['카드', '카드번호', '건수', '금액'].map((v) => ({ v, s: 'h' }))].concat(cards.map((c) => [c.card, c.last4, c.n, { v: c.sum, s: 'n' }]), [[{ v: '합계', s: 'b' }, '', { v: rows.length, s: 'b' }, { v: total, s: 'nb' }]]) },
    ];
  }
  function saveFile(u8, name, type) {
    const url = URL.createObjectURL(new Blob([u8], { type })), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  let expRows = null;
  function exportPreview() {
    if (!canExport()) return;
    if (!window.ZipX) { toast('내려받기 도구를 불러오지 못했습니다. 새로고침 후 다시 시도하세요', true); return; }
    const rows = expRows = exportRows(), total = rows.reduce((s, r) => s + r.u.amount, 0), nFiles = rows.reduce((s, r) => s + r.files.length, 0);
    const noFile = rows.filter((r) => !r.files.length).length, noUser = rows.filter((r) => !r.u.user).length, noApp = rows.filter((r) => !r.u.approval).length;
    const th = (t) => `<th class="py-2 px-2 text-center">${t}</th>`;
    openModal('export', `${head(`${perLabel()} 법인 카드 사용내역 내려받기`, '미리보기 · 엑셀에 이 표가 그대로 들어갑니다')}
      <div class="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">${tile('총 사용액', big(won(total), '원', true), 'border-emerald-200 bg-emerald-50/50')}${tile('건수', big(rows.length, '건'))}${tile('첨부한 전표', big(nFiles, '개'))}${tile('확인할 것', `<div class="flex flex-wrap gap-1.5">${noFile || noUser || noApp ? `${noFile ? chip('warn', `전표 없음 ${noFile}건`) : ''}${noUser ? chip('bad', `사용자 없음 ${noUser}건`) : ''}${noApp ? chip('warn', `승인번호 없음 ${noApp}건`) : ''}` : chip('ok', '없음')}</div>`)}</div>
        ${rows.length ? `<div class="overflow-auto border border-stone-200 rounded-2xl max-h-[46vh]"><table class="w-full border-collapse text-xs"><thead class="sticky top-0"><tr class="bg-stone-100 border-b border-stone-200 font-extrabold text-stone-600">${['순번', '사용일자', '분류', '카드', '사용자', '요청자', '사용처', '사용내역', '수량', '금액', '승인번호', '전표'].map(th).join('')}</tr></thead>
          <tbody>${rows.map((r) => `<tr class="border-b border-stone-100 text-center"><td class="py-1.5 px-2 tabular-nums">${r.no}</td><td class="py-1.5 px-2 whitespace-nowrap tabular-nums">${esc(r.u.date)}</td><td class="py-1.5 px-2 whitespace-nowrap">${catTag(catOf(r.u))}</td><td class="py-1.5 px-2 whitespace-nowrap">${cardTag(r.u.card_id)}</td><td class="py-1.5 px-2 whitespace-nowrap">${esc(r.u.user)}</td><td class="py-1.5 px-2 whitespace-nowrap">${esc(r.u.requester)}</td><td class="py-1.5 px-2 text-left font-extrabold text-stone-900">${esc(r.u.merchant)}</td><td class="py-1.5 px-2 text-left text-stone-600">${esc(r.u.detail)}</td><td class="py-1.5 px-2 whitespace-nowrap tabular-nums">${qfmt(r.u.qty)}</td><td class="py-1.5 px-2 whitespace-nowrap tabular-nums font-bold">${won(r.u.amount)}</td><td class="py-1.5 px-2 whitespace-nowrap tabular-nums">${esc(r.u.approval)}</td><td class="py-1.5 px-2 whitespace-nowrap">${fileMark(r.files.length)}</td></tr>`).join('')}</tbody>
          <tfoot><tr class="bg-stone-50 font-extrabold"><td colspan="9" class="py-2 px-3 text-left">합계 ${rows.length}건</td><td class="py-2 px-2 text-center tabular-nums">${won(total)}</td><td colspan="2"></td></tr></tfoot></table></div>` : `<div class="py-10 text-center text-sm text-stone-400">${K.all ? '이 해' : '이 달'}에 적은 내역이 없습니다.</div>`}
        <div class="text-xs text-stone-500" id="ccExpMsg">엑셀에는 '분류별 합계', '카드별 합계' 시트가 더 들어갑니다. 전표 파일 이름은 '순번_날짜_사용처_금액'이라 엑셀의 순번으로 찾을 수 있습니다. 내려받은 기록(누가, 언제, 어느 달)은 서버에 남습니다.</div>
      </div>
      <div class="px-5 py-3 border-t border-stone-200 flex flex-wrap items-center gap-2"><span class="ml-auto"></span><button type="button" onclick="CorpCard.close()" class="${BTN}">닫기</button><button type="button" id="ccExpX" onclick="CorpCard.exportRun(false)" class="${BTN_XLS}"${rows.length ? '' : ' disabled'}>엑셀 내려받기</button><button type="button" id="ccExpZ" onclick="CorpCard.exportRun(true)" class="${BTN_DARK}"${rows.length && nFiles ? '' : ' disabled'}>엑셀 + 전표 ${nFiles}개 내려받기 (zip)</button></div>`, 'max-w-[1180px]');
  }
  async function exportRun(withFiles) {
    const rows = expRows; if (!rows || busy) return;
    const nFiles = rows.reduce((s, r) => s + r.files.length, 0), bx = $id('ccExpX'), bz = $id('ccExpZ');
    const msg = (t, bad) => { const e = $id('ccExpMsg'); if (e) { e.textContent = t; e.className = `text-xs ${bad ? 'text-rose-700 font-bold' : 'text-stone-500'}`; } };
    busy = true; bx.disabled = true; bz.disabled = true;
    try {
      const book = window.ZipX.xlsx(exportBook(rows)), xname = `법인카드 사용내역_${per()}.xlsx`;
      if (!withFiles) saveFile(book, xname, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      else {
        const out = [{ name: xname, data: book }]; let done = 0;
        for (const r of rows) for (const f of r.files) {
          msg(`전표를 받는 중입니다 ${++done}/${nFiles} · 창을 닫지 말아 주세요`);
          let buf; try { buf = new Uint8Array(await (await blobOf(f.id)).arrayBuffer()); } catch (e) { throw new Error(`${r.no}번(${r.u.date} ${r.u.merchant}) 전표를 받지 못했습니다. 다시 눌러 주세요`); }
          out.push({ name: `전표/${f.name}`, data: buf });
        }
        msg('압축 파일을 만드는 중입니다');
        saveFile(window.ZipX.zip(out), `법인카드_${per()}.zip`, 'application/zip');
      }
      await api('POST', '/api/carduse/export', { json: { ym: per(), kind: withFiles ? 'zip' : 'xlsx', rows: rows.length, files: withFiles ? nFiles : 0 } }).catch(() => {});
      msg(withFiles ? `내려받았습니다: 법인카드_${per()}.zip (엑셀 1개 + 전표 ${nFiles}개)` : `내려받았습니다: ${xname}`);
      toast('내려받았습니다');
    } catch (e) { msg(e.message, true); toast(e.message, true); }
    busy = false; if (bx) bx.disabled = !rows.length; if (bz) bz.disabled = !(rows.length && nFiles);
  }

  // ======================= 관리자: 카드 목록 =======================
  const cardRow = (c) => `<tr class="ccc border-b border-stone-100" data-id="${c.id || ''}"><td class="py-1.5 pr-2"><input class="cn ${INPUT} !h-9" type="text" maxlength="40" value="${esc(c.name || '')}" placeholder="카드 이름 (예: 하나 법인 카드)" aria-label="카드 이름"></td><td class="py-1.5 pr-2 w-28"><input class="c4 ${INPUT} !h-9 tabular-nums" type="text" inputmode="numeric" maxlength="4" value="${esc(c.last4 || '')}" placeholder="끝 4자리" aria-label="카드 끝 4자리"></td><td class="py-1.5 pr-2 whitespace-nowrap"><label class="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 cursor-pointer"><input type="checkbox" class="ca w-4 h-4 accent-emerald-600"${c.active === 0 ? '' : ' checked'}>사용 중</label></td><td class="py-1.5 w-9"><button type="button" onclick="this.closest('tr').remove()" aria-label="이 카드 빼기" title="이 카드 빼기" class="w-8 h-8 inline-flex items-center justify-center rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer">×</button></td></tr>`;
  function cardsAdmin() {
    if (!isAdmin()) return;
    const box = openModal('cards', `${head('법인 카드 목록', '사용내역에서 고르는 카드입니다. 전체 카드 번호는 적지 않고 끝 4자리만 적습니다.')}
      <div class="flex-1 overflow-y-auto px-5 py-4"><table class="w-full text-left" id="ccCards"><thead><tr class="text-xs font-extrabold text-stone-600"><th class="pb-1.5">카드 이름</th><th class="pb-1.5">끝 4자리</th><th class="pb-1.5">상태</th><th></th></tr></thead><tbody>${(K.data.cards || []).map(cardRow).join('')}</tbody></table>
        <div class="mt-2 text-xs text-stone-500">이미 쓴 내역이 있는 카드는 빼도 지워지지 않고 '사용 중'만 꺼집니다.</div></div>
      <div class="px-5 py-3 border-t border-stone-200 flex items-center gap-2"><button type="button" onclick="CorpCard._addCard()" class="${BTN}">카드 추가</button><span class="ml-auto"></span><button type="button" onclick="CorpCard.close()" class="${BTN}">닫기</button><button type="button" onclick="CorpCard._saveCards()" class="${BTN_DARK}">카드 목록 저장</button></div>`, 'max-w-[640px]');
    const mark = () => { dirty = true; }; box.addEventListener('input', mark); box.addEventListener('change', mark);
  }
  function addCard() { const t = $id('ccCards'); if (!t) return; t.tBodies[0].insertAdjacentHTML('beforeend', cardRow({})); dirty = true; const all = t.querySelectorAll('.cn'), n = all[all.length - 1]; if (n) n.focus(); }
  async function saveCards() {
    const t = $id('ccCards'); if (!t || busy) return;
    const cards = [...t.querySelectorAll('tr.ccc')].map((tr) => ({ id: tr.dataset.id ? Number(tr.dataset.id) : undefined, name: tr.querySelector('.cn').value.trim(), last4: tr.querySelector('.c4').value.trim(), active: tr.querySelector('.ca').checked })).filter((c) => c.name || c.last4);
    busy = true;
    try { const r = await api('PUT', '/api/cards', { json: { cards } }); busy = false; K.data.cards = r.cards; toast('카드 목록을 저장했습니다'); close(true); paint(); }
    catch (e) { busy = false; toast(e.message, true); }
  }

  function setMonth(m) { K.all = false; K.ym = `${K.ym.slice(0, 4)}-${pad(m)}`; pull(false); }
  function setAll() { K.all = true; pull(false); }
  function setYear(y) { if (!/^\d{4}$/.test(String(y))) return; K.ym = `${y}-${K.ym.slice(5, 7)}`; pull(false); }
  function mount() { paint(); if (!K.mounted) { K.mounted = true; pull(false); } }
  window.mountCorpCardApp = mount;
  window.CorpCard = {
    mount, pull, setMonth, setAll, setYear, goToday: () => { K.all = false; K.ym = today().slice(0, 7); pull(false); }, newAt, open, close, save, remove, audit, dayList,
    pickName, pickFiles, dropFile, viewFile, exportPreview, exportRun, cardsAdmin, _addCard: addCard, _saveCards: saveCards, _mfmt: mfmt,
    isDirty: () => dirty && (modalKind === 'edit' || modalKind === 'cards'),
    _debug: () => ({ all: K.all, ym: K.ym, loaded: K.loaded, error: K.error, data: K.data, cur, modalKind, dirty }),
  };
  window.addEventListener('beforeunload', (e) => { if (window.CorpCard.isDirty()) { e.preventDefault(); e.returnValue = ''; } });
})();
