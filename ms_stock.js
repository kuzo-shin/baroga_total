// [VERSION: ms_stock.js v1.25 - 2026-12-16 엠즈 재고 1. 대시보드 · 2. 발주 우선순위 · 3. 유통기한 임박 · 6. 제품 판매 현황도 위젯형 양식으로(계산은 그대로, 모양만) / ms_stock.js v1.24 - 2026-12-16 [시험] 위젯형 화면의 둥근 정도를 줄임(카드 24px → 12px, 알약 → 살짝 둥근 네모), 4. 반품 현황도 같은 양식으로(대시보드의 반품 표는 그대로) / ms_stock.js v1.23 - 2026-12-16 [시험] 운영 보고서 위쪽 요약 카드를 내용에 맞게 낮춤(숫자와 이름을 한 줄에) / ms_stock.js v1.22 - 2026-12-16 [시험] 5. 운영 보고서만 위젯형(A안 · 라이트 벤토) 화면으로 — 계산은 그대로, 모양만 바꿈. 되돌리기: 이 커밋 되돌리기 또는 backup/ms-report-before-bento 가지 / ms_stock.js v1.21 - 2026-12-10 품목 연결: 엠즈 매입가가 아직 없는 제품단가 품목(레시피에 새로 등록한 품목)도 고를 수 있게, '매입가 없음' 따로 표시 / ms_stock.js v1.20 - 2026-12-10 제품 판매 현황: [품목 연결] 창(엠즈 판매 상품 ↔ 제품단가 품목, cfg.sal 저장) · 연결된 상품은 단가가 달라도 지금 매입가로 납품 금액 계산(단가 다른 줄 비중 표시) / ms_stock.js v1.19 - 2026-12-10 제품 판매 현황: 요약을 같은 크기 여섯 칸으로 정렬, 항목 설명 기본 접힘, '추정' 표시 없앰(모두 바로가 품목), 납품 금액 연결을 수불부·출고 기록 상품까지 넓히고 1원 차이는 같은 단가로 봄 / ms_stock.js v1.18 - 2026-12-10 제품 판매 현황: 엠즈 마진·바로가 이윤(추정) 요약 추가, 항목 설명(①~⑥) 추가 / ms_stock.js v1.17 - 2026-12-10 6. 제품 판매 현황 신설(엠즈에서 매장으로 나간 바로가 품목의 출고·반품·순 판매 금액을 월별·품목별·매장별로, 바로가 납품 금액 나란히, 공장 매장은 따로) / ms_stock.js v1.16 - 2026-11-29 발주 우선순위 회전일을 색 원형 테두리로(30일까지 빨강·60일까지 주황·90일까지 노랑·91일 이상 초록) / ms_stock.js v1.15 - 2026-11-27 새 주소에서는 DB 연결 버튼이 Cloudflare 저장 상태 안내 / ms_stock.js v1.14 - 2026-11-27 DB 요청을 CloudStore 경유로(전환되면 Cloudflare, 그 전에는 구글 DB 그대로) / v1.13 - 2026-11-26 생산일지 입력 창용 참고 자료 내보내기(planHints: 생산 추천·생산 금지 권장 상위) / v1.12 - 2026-11-26 대시보드·유통기한 임박에 '생산 금지 권장' 표(유통기한 안에 못 파는 수량 많은 순) / v1.11 - 2026-11-26 UI 통일: 최소 글자 12px · 버튼 색 · 팝업 배경 / v1.10 - 2026-11-24 운영 보고서: 표마다 상위 10줄 + [펼치기] · 칸 줄바꿈 없게 열 폭 조정 · 3(반품·폐기)과 4(요일 패턴) 순서 바꿈 / v1.9 - 2026-11-24 운영 보고서를 공장 관점으로(금액 대신 순출고 수량 · 생산 필요량 · 품목별 출고 추이와 수량 등급 · 요일 패턴 · 매입처 반품 · 폐기 위험), 가맹점 분석은 뺌 / v1.8 - 2026-11-24 5. 운영 보고서 신설(주간·월간: 생산 필요량 · 요일별 패턴 · 품목 등급 · 가맹점 이상 신호 · 폐기·반품 손실), 월별 발주 이력(hist) 누적 저장 · 5. 발주 추이와 6. 그래프 삭제 / v1.7 - 2026-11-24 그래프를 점선에서 실선(점을 선으로 이음)으로 / v1.6 - 2026-11-24 6. 그래프 탭 신설(품목 발주금액 TOP10의 일자별 발주 수량 · 가맹점 발주 총액의 일자별 변화) · 발주 추이 표 숫자 줄 맞춤 / v1.5 - 2026-11-24 [전체 품목 보기] 버튼에 색 · 발주 추이 위 합계에 (n품목)/(n점) 표기, 표 첫 줄은 '주차별 합계' · 가맹점 단위 곳→점 / v1.4 - 2026-11-24 발주 추이: 추이 그래프·칸 아래 막대 삭제(숫자 + ▲▼만) / v1.3 - 2026-11-24 발주 추이: 품목별·가맹점별 좌우 카드 · 맨 위 합계 줄 · N주차(실제 날짜 범위, 7일 미만 주 표시) · 줄마다 막대 그래프와 칸 아래 막대 / v1.2 - 2026-11-24 화면을 다른 메뉴와 같은 모양으로(상단 탭 바 + 오른쪽 DB 상태·새로고침, 버튼 모양 통일) · 기준 안내를 한 줄 요약 + [계산 기준] 펼침으로 묶음 · 구역 제목 키우고 설명은 괄호로 / v1.1 - 2026-11-24 바로가 품목만 보기([바로가 품목 설정]에서 고른 상품, 정하지 않은 상품은 추정 · 전체 보기 전환 가능) / v1.0 - 2026-11-24 신규: 엠즈 재고 대시보드(발주 우선순위 · 유통기한 임박 · 반품 현황 · 발주 추이). 자료는 엠즈 e플랫폼에서 읽어 전용 DB(구글 시트)에 저장한 것을 불러옴]
// ============================================================================
// 바로가 공장 통합 관리 시스템 - 엠즈 재고 (ms_stock.js)
//  - 엠즈 e플랫폼(재고관리·주문관리) 화면에서 읽은 자료를 통째로 DB에 넣고, 여기서 계산해 보여 줌
//  - 자료 형식(payload):
//      asOf 'YYYY-MM-DD HH:mm' · period { from, to }
//      names  { 상품코드: [상품명, 규격, 단위] }
//      stock  [[상품코드, 상품명, 규격, 단위, 현재고, 용인, 성은, 파주, 부산, 기타]]          ← 현재고 조회 (위탁·정상창고)
//      expiry [[상품코드, 유통기한 'YYYY-MM-DD', 수량]]                                        ← 현재고 조회(유통기한별)
//      ledger { 'YYYY-MM': [[상품코드, 기초재고, 구매입고, 기말재고]] }                         ← 위탁상품 수불부 (순출고 = 기초 + 구매입고 − 기말)
//      daily  [[상품코드, 일자, 기초, 당일증감, 기말]]                                          ← 일자별 수불현황 (전체 센터)
//      orders [[매장코드, 매장명, 일자, 매출구분, 상품코드, 상품명, 규격, 입고수량, 공급가, 합계, 비고]] ← 주문대비 입고현황 (판매처)
//      hist   { 'YYYY-MM': 한 달 치 주문대비 입고현황(판매처) 압축본 }                          ← 월별 발주 이력 (갱신해도 유지, 읽은 달만 교체). 형식은 '5. 운영 보고서' 주석 참고
//      cfg    { own: { 상품코드: true|false }, sal: { 판매 상품 이름(정리한 것): 제품단가 품목코드 } }                                                  ← 화면에서 정한 '바로가 품목' (갱신해도 유지)
//  - '바로가 품목만' 보기: [바로가 품목 설정]에서 고른 상품만. 정하지 않은 상품은 '엠즈 입고에 연결돼 있거나 이름에 생지가 있으면 바로가 품목'으로 추정
//    재고·유통기한은 상품코드로, 주문·반품은 상품명에서 맨 앞 S/M과 괄호 안 글자를 뗀 이름이 바로가 품목 이름과 같은 것으로 거름
//    (엠즈의 매입처코드는 봉투·원두·케이크까지 같은 코드라 구분에 쓸 수 없음)
//  - 수량 단위는 엠즈 화면 그대로(PK·EA·BOX). 단위가 EA이고 규격에 'N ea'가 있으면 화면에는 PK로 환산해 보여 줌
// ============================================================================
(function () {
  'use strict';
  const DEFAULT_URL = 'https://script.google.com/macros/s/AKfycbwspl12U2V776l9lT2gDbvdb84FndSETHy20MR5-1vNsq6_Tvgd725xx3FSMWvFf6h_jQ/exec'; // 엠즈 재고 DB (다른 DB를 쓸 때만 [DB 연결]에서 바꿈)
  const URL_KEY = 'baroga_ms_stock_gas_url';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = (m, t) => (typeof window.showToast === 'function' ? window.showToast(m, t) : alert(m));
  const nowHm = () => (typeof window.barogaNowHm === 'function' ? window.barogaNowHm() : new Date().toTimeString().slice(0, 5));
  const num = (v, d) => (v === null || v === undefined || !isFinite(v) ? '-' : Number(v).toLocaleString('ko-KR', { maximumFractionDigits: d === undefined ? 1 : d }));
  const won = (v) => (isFinite(v) ? Math.round(Number(v)).toLocaleString('ko-KR') + '원' : '-');
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const dayMs = 86400000;
  const dateOf = (s) => new Date(String(s).slice(0, 10) + 'T00:00:00');
  const th = 'py-2 px-2 text-xs font-extrabold text-stone-600 bg-stone-100 whitespace-nowrap';
  const td = 'py-1.5 px-2 border-b border-stone-100';
  const tdr = td + ' text-right tabular-nums';
  const card = 'bg-white rounded-2xl border border-stone-200/90 shadow-xs p-4';

  let data = null, dbRevision = null, loaded = false, loading = false, saving = false, statusText = 'DB 미연결', view = 'DASH', previewOnly = false, ownOnly = true;
  const root = () => document.getElementById('msStockRoot');
  function getUrl() { let v = ''; try { v = localStorage.getItem(URL_KEY) || ''; } catch (e) {} return v || DEFAULT_URL; }
  function setStatus(t) { statusText = String(t).replace(/ · 엠즈 기준 .*$/, ''); const el = document.getElementById('mssStatusText'); if (el) el.textContent = statusText; } // 엠즈 기준 시각은 본문 '자료 기준'에 따로 표시
  async function api(body, ms) {
    if (typeof window.barogaApi !== 'function') throw new Error('접속 도구를 찾을 수 없습니다');
    const viaGas = (b, m) => window.barogaApi(getUrl(), b, m || 60000);
    return window.CloudStore && typeof window.CloudStore.gas === 'function' ? window.CloudStore.gas('ms_stock', viaGas)(body, ms || 60000) : viaGas(body, ms || 60000); // 전환되면 Cloudflare, 그 전에는 구글 DB
  }
  function normalize(p) {
    const arr = (v) => (Array.isArray(v) ? v : []);
    return { v: p.v || 1, asOf: String(p.asOf || ''), period: p.period || {}, names: p.names || {}, stock: arr(p.stock), expiry: arr(p.expiry), ledger: p.ledger && typeof p.ledger === 'object' ? p.ledger : {}, daily: arr(p.daily), orders: arr(p.orders), cfg: p.cfg && typeof p.cfg === 'object' ? { own: p.cfg.own && typeof p.cfg.own === 'object' ? p.cfg.own : {}, sal: p.cfg.sal && typeof p.cfg.sal === 'object' ? p.cfg.sal : {} } : { own: {}, sal: {} }, hist: p.hist && typeof p.hist === 'object' ? p.hist : {}, importedAt: p.importedAt || '' };
  }
  async function pull(showMsg) {
    if (!getUrl()) { setStatus('DB 미연결'); render(); return; }
    if (loading || saving) return;
    loading = true; setStatus('불러오는 중...');
    try {
      const json = await api({ action: 'getAll' });
      if (!json || json.ok === false) throw new Error((json && (json.message || json.error)) || '불러오기 실패');
      dbRevision = Number(json.revision) || 0; loaded = true;
      if (json.status === 'empty') { data = null; setStatus('DB 연동됨 · ' + nowHm() + ' 불러옴' + ' · 저장된 자료 없음'); }
      else { data = normalize(json.payload); previewOnly = false; setStatus('DB 연동됨 · ' + nowHm() + ' 불러옴' + ' · 엠즈 기준 ' + data.asOf); if (showMsg) toast('엠즈 재고 자료를 불러왔습니다.', 'success'); }
    } catch (e) {
      loaded = false; setStatus('불러오기 실패');
      if (showMsg || !e.unauthorized) toast('엠즈 재고 DB 불러오기 실패: ' + e.message, 'error');
    } finally { loading = false; render(); }
  }
  // 엠즈에서 읽은 자료를 DB에 저장 (자동 갱신 작업 또는 JSON 파일 가져오기에서 호출). 결과를 돌려줌
  async function importSnapshot(p) {
    if (!getUrl()) return { ok: false, message: 'DB 미연결' };
    if (saving) return { ok: false, message: '저장 중' };
    const d = normalize(p || {});
    if (!d.asOf || !d.stock.length) return { ok: false, message: 'asOf와 stock이 필요합니다' };
    if (!loaded) { await pull(false); if (!loaded) return { ok: false, message: 'DB를 불러오지 못했습니다' }; }
    if (data && data.cfg && Object.keys(data.cfg.own || {}).length && !Object.keys(d.cfg.own).length) d.cfg = Object.assign({}, d.cfg, { own: data.cfg.own });
    if (data && data.cfg && Object.keys(data.cfg.sal || {}).length && !Object.keys(d.cfg.sal || {}).length) d.cfg = Object.assign({}, d.cfg, { sal: data.cfg.sal }); // 제품 판매 현황의 품목 연결도 유지 // 화면에서 정한 바로가 품목 설정은 갱신해도 유지
    // 월별 발주 이력은 갱신해도 유지하고, 이번에 읽은 달(주문 조회 기간의 달)만 새 자료로 바꿈
    d.hist = Object.assign({}, (data && data.hist) || {});
    const hym = String((d.period || {}).from || '').slice(0, 7);
    if (/^\d{4}-\d{2}$/.test(hym) && d.orders.length && d.orders.every((r) => String(r[2]).slice(0, 7) === hym)) d.hist[hym] = packMonth(d.orders, d.period.from, d.period.to);
    d.importedAt = new Date().toISOString();
    saving = true; setStatus('저장 중...');
    try {
      const json = await api({ action: 'replaceAll', baseRevision: dbRevision, payload: d }, 180000);
      if (!json || json.ok === false) throw new Error((json && json.conflict ? '다른 기기에서 먼저 저장했습니다. 불러온 뒤 다시 시도해 주세요.' : (json && (json.message || json.error))) || '저장 실패');
      dbRevision = Number(json.revision) || dbRevision; data = d; previewOnly = false;
      setStatus('DB 연동됨 · ' + nowHm() + ' 저장' + ' · 엠즈 기준 ' + d.asOf);
      toast('엠즈 재고 자료를 DB에 저장했습니다.', 'success');
      return { ok: true, revision: dbRevision, counts: { stock: d.stock.length, expiry: d.expiry.length, ledger: Object.keys(d.ledger), daily: d.daily.length, orders: d.orders.length }, warning: json.warning || '' };
    } catch (e) {
      setStatus('저장 실패'); toast('엠즈 재고 저장 실패: ' + e.message, 'error');
      return { ok: false, message: e.message };
    } finally { saving = false; render(); }
  }
  // 저장하지 않고 화면만 미리 보기 (자료를 읽은 직후 확인용). DB에는 아무것도 쓰지 않음
  function preview(p) { const d = normalize(p || {}); if (!d.asOf || !d.stock.length) return { ok: false, message: 'asOf와 stock이 필요합니다' }; data = d; previewOnly = true; setStatus('미리보기 · 저장 안 됨 · 엠즈 기준 ' + d.asOf); render(); return { ok: true }; }
  function pickFile() {
    if (!getUrl()) { toast('먼저 [DB 연결]에서 엠즈 재고 DB 주소를 넣어 주세요.', 'error'); openDbModal(); return; }
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = async () => { try { const p = JSON.parse(String(rd.result || '')); if (!confirm(`엠즈 기준 ${p.asOf || '?'} 자료로 DB 전체를 바꿉니다. 계속할까요?`)) return; await importSnapshot(p); } catch (e) { toast('파일을 읽지 못했습니다: ' + e.message, 'error'); } }; rd.readAsText(f, 'utf-8'); };
    inp.click();
  }
  function openDbModal() {
    if (window.CloudStore && window.CloudStore.dbInfo && window.CloudStore.dbInfo('ms_stock')) return; // 새 주소: Cloudflare 저장 상태 안내
    modal(`<div class="px-5 py-3 border-b border-stone-200"><h3 class="text-base font-extrabold text-stone-900">엠즈 재고 구글 스프레드시트 DB 설정</h3><div class="text-xs text-stone-500 mt-0.5">기본 주소(바로가 엠즈 재고 DB)가 들어 있습니다. 다른 DB를 쓸 때만 바꾸세요. 접속 코드는 다른 DB와 같습니다.</div></div>
      <div class="p-4"><label class="text-xs font-bold text-stone-700 block mb-1">Google Apps Script 웹 앱 URL</label><input id="mssUrlInput" type="url" value="${esc(getUrl())}" placeholder="https://script.google.com/macros/s/.../exec" class="w-full border border-stone-300 focus:border-emerald-600 focus:outline-none rounded-xl px-3 py-2 text-xs font-mono bg-stone-50 focus:bg-white text-stone-900"></div>
      <div class="px-5 py-3 border-t border-stone-200 flex justify-end gap-2"><button type="button" onclick="MsStock.closeModal()" class="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold cursor-pointer">취소</button><button type="button" onclick="MsStock.saveDbUrl()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">URL 저장 및 불러오기</button></div>`);
  }
  function saveDbUrl() {
    const v = (document.getElementById('mssUrlInput').value || '').trim();
    if (v && !/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(v)) { toast('주소 형식이 맞지 않습니다 (https://script.google.com/macros/s/.../exec).', 'error'); return; }
    try { if (v && v !== DEFAULT_URL) localStorage.setItem(URL_KEY, v); else localStorage.removeItem(URL_KEY); } catch (e) {}
    loaded = false; dbRevision = null; data = null; closeModal(); render(); pull(true);
  }
  function modal(html) { const h = document.getElementById('mssModal'); if (h) h.innerHTML = `<div class="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto" onclick="if(event.target===this)MsStock.closeModal()"><div class="bg-white rounded-2xl shadow-xl w-full max-w-[640px]">${html}</div></div>`; }
  function closeModal() { const h = document.getElementById('mssModal'); if (h) h.innerHTML = ''; }

  // ---------- 계산 ----------
  // 단위가 EA이고 규격에 'N ea'가 있으면 1PK = N개로 보고 PK로 환산해 보여 줌 (엠즈 화면 수량은 그대로 보관)
  function unitInfo(spec, unit) {
    const m = String(spec || '').toLowerCase().match(/(\d+)\s*ea/);
    const per = String(unit || '').toUpperCase() === 'EA' && m && Number(m[1]) > 1 ? Number(m[1]) : 1;
    return { per, label: per > 1 ? 'PK' : String(unit || '') };
  }
  // 공장 재고(PK): ERP 생산 재고의 현재고. 엠즈 입고의 '레시피 품목코드' 연결로 찾음. 재고 실사가 없으면 반영하지 않음
  function factoryStockMap() {
    const out = { ready: false, why: '', map: {} };
    try {
      if (!window.Prod || typeof window.Prod.stockForMs !== 'function') { out.why = '생산 재고를 불러오지 못했습니다'; return out; }
      const s = window.Prod.stockForMs();
      if (!s.loaded) { out.why = '생산 재고를 아직 불러오지 않았습니다 (생산 재고 탭을 한 번 열어 주세요)'; return out; }
      if (!s.baseDate) { out.why = '생산 재고의 재고 실사가 없어 공장 재고를 반영하지 않았습니다'; return out; }
      const feed = typeof window.barogaMsStockFeed === 'function' ? window.barogaMsStockFeed() : { links: {} };
      const byErp = {}; s.rows.forEach((r) => { if (r.unit === 'PK') byErp[String(r.code)] = r.cur; });
      Object.entries(feed.links || {}).forEach(([msKey, erp]) => { const v = byErp[String(erp)]; if (v !== undefined) out.map[String(msKey)] = v; });
      out.ready = true; out.baseDate = s.baseDate;
    } catch (e) { out.why = '공장 재고 계산 오류: ' + e.message; }
    return out;
  }
  // 상품코드별 바로가 품목 여부: 설정값이 있으면 그대로, 없으면 추정(엠즈 입고의 레시피 품목코드 연결이 있거나 이름에 '생지')
  function ownMap(d) {
    const feed = typeof window.barogaMsStockFeed === 'function' ? window.barogaMsStockFeed() : { links: {}, records: [] };
    const linked = new Set(Object.keys(feed.links || {}).map(String)); (feed.records || []).forEach((r) => (r.items || []).forEach((i) => { if (i.code) linked.add(String(i.code)); }));
    const cfg = (d.cfg && d.cfg.own) || {}, out = {};
    d.stock.forEach((r) => { const c = String(r[0]), set = typeof cfg[c] === 'boolean'; const why = linked.has(c) ? '엠즈 출고 기록 있음' : /생지/.test(String(r[1])) ? "이름에 '생지'" : ''; out[c] = { on: set ? cfg[c] : !!why, set, why }; });
    return out;
  }
  function openOwnModal() {
    if (!data) return; const own = ownMap(data);
    const rows = data.stock.slice().sort((a, b) => Number(own[String(b[0])].on) - Number(own[String(a[0])].on) || String(a[1]).localeCompare(String(b[1]), 'ko')).map((r) => { const c = String(r[0]), o = own[c]; return `<label class="flex items-center gap-2 px-2 py-1.5 border-b border-stone-100 cursor-pointer hover:bg-stone-50"><input type="checkbox" data-own-code="${esc(c)}" ${o.on ? 'checked' : ''} class="w-4 h-4"><span class="font-mono text-xs text-stone-500">${esc(c)}</span><span class="text-sm font-bold flex-1 min-w-0 truncate">${esc(r[1])}</span><span class="text-xs text-stone-400 whitespace-nowrap">${o.set ? '직접 정함' : o.why ? '추정: ' + esc(o.why) : '추정: 해당 없음'}</span></label>`; }).join('');
    modal(`<div class="px-5 py-3 border-b border-stone-200"><h3 class="text-base font-extrabold">바로가 품목 설정</h3><div class="text-xs text-stone-500 mt-0.5 leading-relaxed">엠즈 위탁 재고 ${data.stock.length}품목 중 바로가 공장 제품을 체크해 주세요. 처음에는 제품 출고(엠즈 출고) 기록이 있거나 이름에 '생지'가 있는 상품을 추정해 체크해 두었습니다. 저장하면 다음 갱신 때도 유지되고, 새로 생긴 상품은 다시 추정합니다.</div></div>
      <div class="max-h-[60vh] overflow-y-auto">${rows}</div>
      <div class="px-5 py-3 border-t border-stone-200 flex justify-end gap-2"><button type="button" onclick="MsStock.closeModal()" class="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold cursor-pointer">취소</button><button type="button" onclick="MsStock.saveOwn()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">저장</button></div>`);
  }
  async function saveOwn() {
    if (!data || saving) return; if (previewOnly || !loaded) { toast('DB를 불러온 뒤에 저장할 수 있습니다.', 'error'); return; }
    const own = {}; document.querySelectorAll('[data-own-code]').forEach((el) => { own[el.dataset.ownCode] = !!el.checked; });
    const next = Object.assign({}, data, { cfg: Object.assign({}, data.cfg || {}, { own: Object.assign({}, (data.cfg && data.cfg.own) || {}, own) }) });
    closeModal(); saving = true; setStatus('저장 중...');
    try {
      const json = await api({ action: 'replaceAll', baseRevision: dbRevision, payload: next }, 180000);
      if (!json || json.ok === false) throw new Error((json && json.conflict ? '다른 기기에서 먼저 저장했습니다. [불러오기] 후 다시 설정해 주세요.' : (json && (json.message || json.error))) || '저장 실패');
      dbRevision = Number(json.revision) || dbRevision; data = next; setStatus('DB 연동됨 · ' + nowHm() + ' 저장' + ' · 엠즈 기준 ' + data.asOf); toast('바로가 품목 설정을 저장했습니다.', 'success');
    } catch (e) { setStatus('저장 실패'); toast('바로가 품목 설정 저장 실패: ' + e.message, 'error'); } finally { saving = false; render(); }
  }
  function compute() {
    const d0 = data, asOfDate = dateOf(d0.asOf), asOfYm = d0.asOf.slice(0, 7);
    // 바로가 품목만 보기: [바로가 품목 설정]에서 정한 상품 (정하지 않은 상품은 추정)
    const own = ownMap(d0), hasOwn = true, useOwn = ownOnly;
    const ownCodes = new Set(Object.keys(own).filter((c) => own[c].on)), ownNames = new Set(d0.stock.filter((r) => ownCodes.has(String(r[0]))).map((r) => normName(r[1])));
    const d = useOwn ? Object.assign({}, d0, { stock: d0.stock.filter((r) => ownCodes.has(String(r[0]))), expiry: d0.expiry.filter((r) => ownCodes.has(String(r[0]))), orders: d0.orders.filter((r) => ownNames.has(normName(r[5]))) }) : d0;
    const nameOf = (code) => { const s = d.stock.find((r) => String(r[0]) === String(code)); return s ? [s[1], s[2], s[3]] : (d.names[code] || [code, '', '']); };
    // 일평균 출고: 위탁상품 수불부의 순출고(기초 + 구매입고 − 기말) 합계 ÷ 일수 (이번 달은 1일~기준일, 지난달은 한 달 전체)
    const months = Object.keys(d.ledger).sort(), outBy = {}, outThis = {};
    let days = 0, daysThis = 0;
    months.forEach((ym) => {
      const [y, m] = ym.split('-').map(Number), n = ym === asOfYm ? asOfDate.getDate() : new Date(y, m, 0).getDate();
      days += n; if (ym === asOfYm) daysThis = n;
      (d.ledger[ym] || []).forEach((r) => { const o = Math.max(0, (Number(r[1]) || 0) + (Number(r[2]) || 0) - (Number(r[3]) || 0)); outBy[r[0]] = (outBy[r[0]] || 0) + o; if (ym === asOfYm) outThis[r[0]] = (outThis[r[0]] || 0) + o; });
    });
    const fac = factoryStockMap();
    const items = d.stock.map((r) => {
      const code = String(r[0]), u = unitInfo(r[2], r[3]), qty = (Number(r[4]) || 0) / u.per;
      const avg = days > 0 ? (outBy[code] || 0) / days / u.per : 0, avgThis = daysThis > 0 ? (outThis[code] || 0) / daysThis / u.per : 0;
      const factory = fac.ready && u.label === 'PK' ? Number(fac.map[code]) || 0 : 0, total = qty + factory;
      const rot = avg > 0 ? total / avg : null;
      const grade = rot == null ? '출고 없음' : rot <= 7 ? '긴급 발주' : rot <= 14 ? '우선 발주' : rot <= 30 ? '발주 권장' : '모니터링';
      return { code, name: r[1], spec: r[2], unit: u.label, per: u.per, qty, factory, total, avg, avgThis, rot, grade, runout: rot == null ? '' : ymd(new Date(asOfDate.getTime() + Math.floor(rot) * dayMs)), short30: avg > 0 ? Math.max(0, avg * 30 - total) : 0 };
    });
    const itemBy = {}; items.forEach((it) => { itemBy[it.code] = it; });
    // 유통기한: 로트(유통기한)별로 빠른 순 누적 수량 − 일평균 출고 × 잔여일 > 0 이면 그만큼 유통기한 전에 못 팔 것으로 봄
    const lotsBy = {};
    d.expiry.forEach((r) => { const code = String(r[0]), ex = String(r[1]).slice(0, 10); if (!/^\d{4}-/.test(ex) || ex.startsWith('9999') || !(Number(r[2]) > 0)) return; (lotsBy[code] = lotsBy[code] || []).push({ ex, qty: Number(r[2]) }); });
    const lots = [];
    Object.entries(lotsBy).forEach(([code, arr]) => {
      const it = itemBy[code] || (() => { const n = nameOf(code), u = unitInfo(n[1], n[2]); return { code, name: n[0], spec: n[1], unit: u.label, per: u.per, avg: 0, rot: null }; })();
      let cum = 0, prevUnsold = 0;
      arr.sort((a, b) => a.ex.localeCompare(b.ex)).forEach((l) => {
        const q = l.qty / it.per, left = Math.round((dateOf(l.ex) - asOfDate) / dayMs); cum += q;
        const unsoldCum = Math.max(0, cum - it.avg * Math.max(0, left)), unsold = Math.min(q, Math.max(0, unsoldCum - prevUnsold)); prevUnsold = Math.max(prevUnsold, unsoldCum);
        lots.push({ code, name: it.name, unit: it.unit, ex: l.ex, left, qty: q, cum, avg: it.avg, canSell: it.avg * Math.max(0, left), unsold, grade: left < 0 ? '기한 지남' : left <= 30 ? '30일 이하 긴급' : left <= 60 ? '60일 이하 주의' : left <= 100 ? '100일 이하 확인' : '' });
      });
    });
    lots.sort((a, b) => a.ex.localeCompare(b.ex) || a.name.localeCompare(b.name, 'ko'));
    // 주문대비 입고현황: 반품 = 입고수량 음수 + 비고에 '매입처' / 발주 = 매출구분이 판매·추가판매이고 수량 양수
    const O = { store: 1, date: 2, gubn: 3, code: 4, name: 5, spec: 6, qty: 7, supply: 8, total: 9, memo: 10 };
    const returns = d.orders.filter((r) => Number(r[O.qty]) < 0 && /매입처/.test(String(r[O.memo] || '')));
    const sales = d.orders.filter((r) => Number(r[O.qty]) > 0 && /^(판매|추가판매)$/.test(String(r[O.gubn] || '').trim()));
    const weekOf = (s) => { const dt = dateOf(s), dow = (dt.getDay() + 6) % 7; return ymd(new Date(dt.getTime() - dow * dayMs)); }; // 그 주 월요일
    const weeks = [...new Set(sales.map((r) => weekOf(r[O.date])))].sort();
    const trend = (keyIdx, labelIdx) => { const m = {}; sales.forEach((r) => { const k = String(r[keyIdx]), x = m[k] || (m[k] = { key: k, label: String(r[labelIdx]), w: {}, qty: 0, amt: 0 }); const wk = weekOf(r[O.date]), c = x.w[wk] || (x.w[wk] = { qty: 0, amt: 0 }); c.qty += Number(r[O.qty]) || 0; c.amt += Number(r[O.supply]) || 0; x.qty += Number(r[O.qty]) || 0; x.amt += Number(r[O.supply]) || 0; }); return Object.values(m).sort((a, b) => b.amt - a.amt); };
    return { items, lots, returns, sales, weeks, byItem: trend(O.code, O.name), byStore: trend(O.store, O.store), ownNames, allNames: new Set(d0.stock.map((r) => normName(r[1]))), O, days, daysThis, months, fac, asOfDate, hasOwn, useOwn, ownGuess: Object.values(own).filter((o) => o.on && !o.set).length, stockAll: d0.stock.length, stockShown: d.stock.length, ordersAll: d0.orders.length, ordersShown: d.orders.length };
  }

  // ---------- 화면 ----------
  const GRADE_CLS = { '긴급 발주': 'bg-rose-100 text-rose-800 border-rose-200', '우선 발주': 'bg-orange-100 text-orange-800 border-orange-200', '발주 권장': 'bg-amber-100 text-amber-900 border-amber-200', '모니터링': 'bg-stone-100 text-stone-600 border-stone-200', '출고 없음': 'bg-white text-stone-400 border-stone-200', '30일 이하 긴급': 'bg-rose-100 text-rose-800 border-rose-200', '기한 지남': 'bg-rose-600 text-white border-rose-600', '60일 이하 주의': 'bg-orange-100 text-orange-800 border-orange-200', '100일 이하 확인': 'bg-amber-100 text-amber-900 border-amber-200' };
  const chip = (g) => (g ? `<span class="px-1.5 py-0.5 rounded border text-xs font-bold whitespace-nowrap ${GRADE_CLS[g] || 'bg-stone-100 text-stone-600 border-stone-200'}">${esc(g)}</span>` : '');
  const tabBtn = (k, icon, label) => `<button type="button" onclick="MsStock.setView('${k}')" class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-extrabold transition cursor-pointer ${view === k ? 'bg-stone-900 text-white border border-stone-900 shadow-xs' : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'}"><i data-lucide="${icon}" class="w-4 h-4"></i><span>${label}</span></button>`;
  const BTN = 'flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-bold bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 transition cursor-pointer whitespace-nowrap';
  const infoChip = (label, val, warn) => `<span class="inline-flex items-center gap-1.5 px-2.5 h-7 rounded-lg border text-xs whitespace-nowrap ${warn ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-stone-50 border-stone-200 text-stone-600'}"><span class="font-semibold ${warn ? '' : 'text-stone-400'}">${label}</span><b class="${warn ? '' : 'text-stone-800'} tabular-nums">${val}</b></span>`;
  const kpi = (label, val, sub, cls) => `<div class="${card}"><div class="text-xs font-bold text-stone-500">${label}</div><div class="mt-1 text-xl font-extrabold tabular-nums ${cls || 'text-stone-900'}">${val}</div><div class="text-xs text-stone-500 mt-0.5">${sub || ''}</div></div>`;
  const tableWrap = (head, rows, empty, cols) => `<div class="overflow-x-auto"><table class="w-full text-left border-collapse text-sm"><thead><tr>${head}</tr></thead><tbody>${rows || `<tr><td colspan="${cols}" class="py-6 text-center text-xs text-stone-400">${empty}</td></tr>`}</tbody></table></div>`;

  // 회전일 색 (v1.16, 사용자 지정): 30일대까지 빨강 · 31~60일 주황 · 61~90일 노랑 · 91일 이상 초록 — 둥근 색 바탕(테두리 선 없음)
  //  소수점 값은 내림해서 구간을 정함(예: 30.9일 = 빨강, 60.5일 = 주황)
  function rotPill(rot) {
    const d = Math.floor(rot), c = d <= 30 ? 'bg-rose-100 text-rose-700' : d <= 60 ? 'bg-orange-100 text-orange-700' : d <= 90 ? 'bg-yellow-100 text-yellow-800' : 'bg-emerald-100 text-emerald-700';
    return `<span class="inline-block px-2.5 py-0.5 rounded-full font-extrabold tabular-nums whitespace-nowrap ${c}">${num(rot)}일</span>`;
  }
  function orderTable(C, limit) {
    const list = C.items.filter((it) => it.rot != null).sort((a, b) => a.rot - b.rot || b.short30 - a.short30);
    const rows = (limit ? list.slice(0, limit) : list).map((it, i) => `<tr class="${it.rot <= 7 ? 'bg-rose-50/60' : ''}"><td class="${td} text-xs text-stone-400">${i + 1}</td><td class="${td} font-mono text-xs">${esc(it.code)}</td><td class="${td} font-bold">${esc(it.name)}</td><td class="${tdr}">${num(it.qty)} <span class="text-xs text-stone-400">${esc(it.unit)}</span></td><td class="${tdr}">${C.fac.ready ? num(it.factory) : '-'}</td><td class="${tdr} font-bold">${num(it.total)}</td><td class="${tdr}">${num(it.avg)}</td><td class="${tdr} text-stone-500">${num(it.avgThis)}</td><td class="${tdr}">${rotPill(it.rot)}</td><td class="${tdr}">${it.runout.slice(5).replace('-', '/')}</td><td class="${tdr}">${it.short30 > 0 ? num(it.short30) : '-'}</td><td class="${td}">${chip(it.grade)}</td></tr>`).join('');
    return tableWrap(`<th class="${th}">순위</th><th class="${th}">코드</th><th class="${th}">상품명</th><th class="${th} text-right">엠즈 재고</th><th class="${th} text-right">공장 재고</th><th class="${th} text-right">가용 합계</th><th class="${th} text-right">일평균 출고</th><th class="${th} text-right">이번 달 일평균</th><th class="${th} text-right">회전일</th><th class="${th} text-right">예상 소진일</th><th class="${th} text-right">30일치 부족</th><th class="${th}">조치</th>`, rows, '회전일을 계산할 품목이 없습니다.', 12);
  }
  // 생산 금지 권장: 지금 출고 속도로는 유통기한 안에 다 못 파는 품목. 품목별 '기한 내 못 파는 수량'(로트별 unsold 합)이 많은 순
  //  유통기한은 엠즈 재고 로트에만 있으므로 공장 재고는 못 파는 수량 계산에 넣지 않고 참고로만 보여 줌
  function noProduceList(C) {
    const by = {};
    C.lots.forEach((l) => { const x = by[l.code] || (by[l.code] = { code: l.code, name: l.name, unit: l.unit, avg: l.avg, lotQty: 0, unsold: 0, firstEx: '', firstLeft: null, lastEx: '', lastLeft: null, n: 0 }); x.lotQty += l.qty; x.unsold += l.unsold; x.n++; if (!x.firstEx || l.ex < x.firstEx) { x.firstEx = l.ex; x.firstLeft = l.left; } if (!x.lastEx || l.ex > x.lastEx) { x.lastEx = l.ex; x.lastLeft = l.left; } });
    const itemBy = {}; C.items.forEach((it) => { itemBy[it.code] = it; });
    return Object.values(by).filter((x) => x.unsold > 0.01).map((x) => { const it = itemBy[x.code] || {}; return Object.assign(x, { factory: Number(it.factory) || 0, rot: it.rot == null ? null : it.rot, sellable: x.lotQty - x.unsold, ratio: x.lotQty > 0 ? x.unsold / x.lotQty : 0 }); })
      .sort((a, b) => b.unsold - a.unsold || b.ratio - a.ratio || a.name.localeCompare(b.name, 'ko'));
  }
  function noProduceTable(C, limit) {
    const list = noProduceList(C), dday = (n) => (n < 0 ? `<span class="text-rose-700 font-bold">${num(-n, 0)}일 지남</span>` : `${num(n, 0)}일 남음`);
    const rows = (limit ? list.slice(0, limit) : list).map((x, i) => `<tr class="${x.ratio >= 0.5 ? 'bg-rose-50/60' : ''}"><td class="${td} text-xs text-stone-400">${i + 1}</td><td class="${td} font-mono text-xs">${esc(x.code)}</td><td class="${td} font-bold">${esc(x.name)}</td><td class="${tdr}">${num(x.lotQty)} <span class="text-xs text-stone-400">${esc(x.unit)}</span></td><td class="${tdr}">${C.fac.ready ? num(x.factory) : '-'}</td><td class="${tdr}">${x.avg > 0 ? num(x.avg, x.avg < 1 ? 2 : 1) : '<span class="text-stone-400">출고 없음</span>'}</td><td class="${tdr} whitespace-nowrap">${x.lastEx.slice(5).replace('-', '/')} <span class="text-xs text-stone-500">${dday(x.lastLeft)}</span></td><td class="${tdr}">${num(x.sellable)}</td><td class="${tdr} font-extrabold text-rose-700">${num(x.unsold)}</td><td class="${tdr}">${num(x.ratio * 100, 0)}%</td><td class="${td}"><span class="px-1.5 py-0.5 rounded border text-xs font-bold whitespace-nowrap bg-rose-50 text-rose-800 border-rose-200">생산 금지 권장</span></td></tr>`).join('');
    return tableWrap(`<th class="${th}">순위</th><th class="${th}">코드</th><th class="${th}">상품명</th><th class="${th} text-right">엠즈 재고</th><th class="${th} text-right">공장 재고</th><th class="${th} text-right">일평균 출고</th><th class="${th} text-right">가장 늦은 유통기한</th><th class="${th} text-right">기한 내 출고 가능</th><th class="${th} text-right">기한 내 못 파는 수량</th><th class="${th} text-right">재고 대비</th><th class="${th}">조치</th>`, rows, '유통기한 안에 소진이 어려운 품목이 없습니다.', 11);
  }
  function expiryTable(C, limit) {
    const list = C.lots.filter((l) => l.left <= 100 || l.unsold > 0.01);
    const rows = (limit ? list.slice(0, limit) : list).map((l, i) => `<tr class="${l.unsold > 0.01 ? 'bg-violet-50/60' : ''}"><td class="${td} text-xs text-stone-400">${i + 1}</td><td class="${td} font-mono text-xs">${esc(l.code)}</td><td class="${td} font-bold">${esc(l.name)}</td><td class="${tdr}">${esc(l.ex)}</td><td class="${tdr} font-extrabold">${num(l.left, 0)}일</td><td class="${td}">${chip(l.grade)}</td><td class="${tdr}">${num(l.qty)} <span class="text-xs text-stone-400">${esc(l.unit)}</span></td><td class="${tdr}">${num(l.avg)}</td><td class="${tdr}">${num(l.canSell)}</td><td class="${tdr} font-extrabold ${l.unsold > 0.01 ? 'text-violet-800' : 'text-stone-400'}">${l.unsold > 0.01 ? num(l.unsold) : '-'}</td></tr>`).join('');
    return tableWrap(`<th class="${th}">순위</th><th class="${th}">코드</th><th class="${th}">상품명</th><th class="${th} text-right">유통기한</th><th class="${th} text-right">잔여일</th><th class="${th}">등급</th><th class="${th} text-right">이 기한 재고</th><th class="${th} text-right">일평균 출고</th><th class="${th} text-right">기한 전 예상 출고</th><th class="${th} text-right">소진 불가 예상</th>`, rows, '유통기한 100일 이내이거나 소진이 어려운 재고가 없습니다.', 10);
  }
  function returnBlock(C, limit) {
    const O = C.O, sum = (arr, i) => arr.reduce((a, r) => a + (Number(r[i]) || 0), 0);
    const group = (keyIdx) => { const m = {}; C.returns.forEach((r) => { const k = String(r[keyIdx]), x = m[k] || (m[k] = { k, n: 0, qty: 0, amt: 0 }); x.n++; x.qty += Number(r[O.qty]) || 0; x.amt += Number(r[O.total]) || 0; }); return Object.values(m).sort((a, b) => a.amt - b.amt); };
    const gTable = (title, rows) => `<div><div class="text-xs font-extrabold text-stone-700 mb-1">${title}</div>${tableWrap(`<th class="${th}">${title.replace('별', '')}</th><th class="${th} text-right">건수</th><th class="${th} text-right">수량</th><th class="${th} text-right">금액(합계)</th>`, rows.map((x) => `<tr><td class="${td} font-bold">${esc(x.k)}</td><td class="${tdr}">${num(x.n, 0)}</td><td class="${tdr}">${num(x.qty)}</td><td class="${tdr} font-bold text-rose-700">${won(x.amt)}</td></tr>`).join(''), '반품이 없습니다.', 4)}</div>`;
    const detail = C.returns.slice().sort((a, b) => Number(a[O.total]) - Number(b[O.total]));
    const dRows = (limit ? detail.slice(0, limit) : detail).map((r) => `<tr><td class="${td} whitespace-nowrap">${esc(String(r[O.date]).slice(5))}</td><td class="${td}">${esc(r[O.store])}</td><td class="${td} font-bold">${esc(r[O.name])}</td><td class="${td} text-xs">${esc(r[O.gubn])}</td><td class="${tdr}">${num(r[O.qty])}</td><td class="${tdr} font-bold text-rose-700">${won(r[O.total])}</td><td class="${td} text-xs text-stone-500">${esc(r[O.memo])}</td></tr>`).join('');
    return `<div class="text-sm mb-2">반품 <b>${num(C.returns.length, 0)}건</b> · 수량 <b>${num(sum(C.returns, O.qty))}</b> · 금액 <b class="text-rose-700">${won(sum(C.returns, O.total))}</b> <span class="text-xs text-stone-400">(입고수량이 음수이고 비고에 '매입처'가 있는 줄)</span></div>
      ${limit ? '' : `<div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">${gTable('상품별', group(O.name))}${gTable('매장별', group(O.store))}</div>`}
      ${tableWrap(`<th class="${th}">일자</th><th class="${th}">매장</th><th class="${th}">상품명</th><th class="${th}">매출구분</th><th class="${th} text-right">수량</th><th class="${th} text-right">금액(합계)</th><th class="${th}">비고</th>`, dRows, '반품이 없습니다.', 7)}`;
  }
  // ---------- 5. 운영 보고서 (월별 발주 이력 hist 기반) ----------
  // hist['YYYY-MM'] = { from, to, stores:[[매장코드, 매장명]], items:[[상품코드, 상품명, 규격, 단가]], kinds:[매출구분...],
  //                     rows:[[일, 매장번호, 상품번호, 수량, 구분번호(, 공급가)]], memo:[[줄번호, 비고]], zero: 수량·금액이 모두 0이라 뺀 줄 수 }
  //   공급가는 '수량 × 단가'와 다를 때만 적음(용량 절약). 엠즈 주문대비 입고현황(판매처) 한 달 치를 그대로 담은 것
  // 순발주 = 판매·추가판매·판매조정·판매취소·미출고(조정·취소 포함)를 부호 그대로 더한 값 (취소·미출고는 음수라 빠짐)
  // 반품   = 매출구분에 '반품'이 들어간 줄. 비고에 '매입처'가 있으면 매입처(공장) 반품으로 따로 셈
  // 제외   = 샘플출고·매출할인 등 그 밖의 구분
  const SALE_KIND = /^(판매|추가판매|판매조정|판매취소|미출고|미출고조정|미출고취소)$/, RET_KIND = /반품/;
  const normName = (s) => String(s || '').replace(/^[SM]\s*/, '').replace(/\([^)]*\)|\[[^\]]*\]/g, '').replace(/\s+/g, '').toLowerCase();
  function packMonth(rows, from, to) {
    const sIdx = {}, iIdx = {}, kIdx = {}, pc = {}, out = { v: 2, from, to, stores: [], items: [], kinds: [], rows: [], memo: [], zero: 0 };
    const live = rows.filter((r) => (Number(r[7]) || 0) !== 0 || (Number(r[8]) || 0) !== 0); out.zero = rows.length - live.length;
    live.forEach((r) => { const q = Number(r[7]) || 0; if (!q) return; const u = Math.round((Number(r[8]) || 0) / q * 100) / 100, m = pc[r[4]] || (pc[r[4]] = {}); m[u] = (m[u] || 0) + 1; });
    const price = (c) => (pc[c] ? Number(Object.entries(pc[c]).sort((a, b) => b[1] - a[1])[0][0]) : 0);
    live.forEach((r) => {
      const sc = String(r[0]), ic = String(r[4]), kd = String(r[3] || '').trim(), q = Number(r[7]) || 0, amt = Number(r[8]) || 0;
      if (!(sc in sIdx)) { sIdx[sc] = out.stores.length; out.stores.push([sc, r[1]]); }
      if (!(ic in iIdx)) { iIdx[ic] = out.items.length; out.items.push([ic, r[5], r[6], price(ic)]); }
      if (!(kd in kIdx)) { kIdx[kd] = out.kinds.length; out.kinds.push(kd); }
      const row = [Number(String(r[2]).slice(8, 10)), sIdx[sc], iIdx[ic], q, kIdx[kd]];
      if (Math.abs(q * out.items[iIdx[ic]][3] - amt) >= 1) row.push(amt);
      const mm = String(r[10] || '').trim(); if (mm) out.memo.push([out.rows.length, mm]);
      out.rows.push(row);
    });
    return out;
  }
  let histCache = { key: null, recs: [] };
  function histRecs() {
    const H = (data && data.hist) || {}, key = dbRevision + '|' + Object.keys(H).sort().map((k) => k + ':' + ((H[k].rows || []).length) + ':' + H[k].to).join(',');
    if (histCache.key === key) return histCache.recs;
    const recs = [];
    Object.keys(H).sort().forEach((ym) => {
      const h = H[ym]; if (!h || !Array.isArray(h.rows)) return; const memo = {}; (h.memo || []).forEach((m) => { memo[m[0]] = m[1]; });
      const nn = (h.items || []).map((it) => normName(it[1]));
      h.rows.forEach((r, idx) => {
        const it = h.items[r[2]], st = h.stores[r[1]], kind = h.kinds[r[4]] || '', date = ym + '-' + pad(r[0]), dt = dateOf(date);
        recs.push({ date, t: dt.getTime(), dow: (dt.getDay() + 6) % 7, sc: st[0], sn: st[1], ic: it[0], name: it[1], spec: it[2], nn: nn[r[2]], qty: r[3], amt: r.length > 5 ? r[5] : r[3] * it[3], kind, sale: SALE_KIND.test(kind), ret: RET_KIND.test(kind), memo: memo[idx] || '' });
      });
    });
    recs.sort((a, b) => a.t - b.t);
    histCache = { key, recs }; return recs;
  }
  // 엠즈에서 읽은 달별 원자료({ 'YYYY-MM': { from, to, rows:[주문 11칸] } })를 이력에 합쳐 DB에 저장
  async function importHistory(map) {
    if (!getUrl()) return { ok: false, message: 'DB 미연결' };
    if (saving) return { ok: false, message: '저장 중' };
    if (!loaded) { await pull(false); if (!loaded) return { ok: false, message: 'DB를 불러오지 못했습니다' }; }
    if (!data || previewOnly) return { ok: false, message: '엠즈 재고 자료가 먼저 저장돼 있어야 합니다' };
    const hist = Object.assign({}, data.hist || {}), counts = {};
    Object.keys(map || {}).forEach((ym) => { const m = map[ym]; if (!/^\d{4}-\d{2}$/.test(ym) || !m || !Array.isArray(m.rows)) return; if (m.rows.some((r) => String(r[2]).slice(0, 7) !== ym)) throw new Error(ym + ' 자료에 다른 달 날짜가 섞여 있습니다'); const p = packMonth(m.rows, m.from, m.to); hist[ym] = p; counts[ym] = p.rows.length; });
    if (!Object.keys(counts).length) return { ok: false, message: '넣을 달이 없습니다' };
    const next = Object.assign({}, data, { hist });
    saving = true; setStatus('저장 중...');
    try {
      const json = await api({ action: 'replaceAll', baseRevision: dbRevision, payload: next }, 180000);
      if (!json || json.ok === false) throw new Error((json && json.conflict ? '다른 기기에서 먼저 저장했습니다. 불러온 뒤 다시 시도해 주세요.' : (json && (json.message || json.error))) || '저장 실패');
      dbRevision = Number(json.revision) || dbRevision; data = next; setStatus('DB 연동됨 · ' + nowHm() + ' 저장');
      return { ok: true, revision: dbRevision, months: Object.keys(hist).sort(), counts, bytes: JSON.stringify(hist).length, warning: json.warning || '' };
    } catch (e) { setStatus('저장 실패'); return { ok: false, message: e.message }; } finally { saving = false; render(); }
  }

  let repMode = 'W', repKey = { W: '', M: '' }, repChart = null, pendingReport = null;
  const REP_TOP = 10, repOpen = {}; // 표마다 상위 10줄만 보이고 [펼치기]로 나머지를 엶
  const repCut = (key, list, min) => { const lim = Math.max(REP_TOP, min || 0); return { rows: repOpen[key] ? list : list.slice(0, lim), more: list.length > lim ? `<div class="mt-2 flex justify-center no-print"><button type="button" onclick="MsStock.toggleRep('${key}')" class="${BTN}">${repOpen[key] ? '접기' : `펼치기 (나머지 ${list.length - lim}개)`}</button></div>` : '' }; };
  const repNowrap = (html) => html.replace(/py-1\.5 px-2 border-b/g, 'py-1.5 px-2.5 whitespace-nowrap border-b').replace(/py-2 px-2 text-xs/g, 'py-2 px-2.5 text-xs'); // 칸 안에서 줄이 바뀌지 않게
  const R_UP = '#059669', R_DOWN = '#e11d48', R_INK = '#57534e', R_GRID = '#e7e5e4', R_BAR = '#86b6ef', R_BAR_ON = '#2a78d6';
  const mdOf = (t) => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()}`; };
  const mondayOf = (t) => { const d = new Date(t), dow = (d.getDay() + 6) % 7; return new Date(d.getFullYear(), d.getMonth(), d.getDate() - dow).getTime(); };
  const addDays = (t, n) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime(); };
  const delta = (cur, prev, invert) => { if (!prev) return cur ? '<span class="text-xs font-bold text-stone-400">신규</span>' : ''; const p = (cur - prev) / Math.abs(prev) * 100, up = p > 0, col = Math.abs(p) < 0.5 ? '#a8a29e' : (up !== !!invert ? R_UP : R_DOWN); return `<span class="text-xs font-bold whitespace-nowrap" style="color:${col}">${Math.abs(p) < 0.5 ? '' : up ? '▲' : '▼'}${num(Math.abs(p), 0)}%</span>`; };
  // 보고서는 공장 관점: 금액(엠즈→가맹점 공급가)이 아니라 출고 수량으로 보고, 생산·재고·반품 관리에 필요한 것만 담음
  // (가맹점별 분석·금액 기준 등급은 수퍼바이저용 화면을 만들 때 쓰기로 하고 여기서는 뺌 — v1.8 코드 참고)
  function reportCalc(C) {
    const all = histRecs(); if (!all.length) return null;
    const isOwn = (r) => C.ownNames.has(r.nn) || (!C.allNames.has(r.nn) && /생지/.test(r.name));
    const recs = C.useOwn ? all.filter(isOwn) : all;
    const A = dateOf(data.asOf).getTime(), first = all[0].t, last = Math.max(...Object.values(data.hist).map((h) => dateOf(h.to).getTime())); // last = 이력이 들어 있는 마지막 날
    const weeks = []; for (let w = mondayOf(last); w >= mondayOf(first); w = addDays(w, -7)) weeks.push(w);
    const months = Object.keys(data.hist).sort().reverse();
    const lastFullWeek = weeks.find((w) => addDays(w, 6) < last) || weeks[0];
    if (!repKey.W || !weeks.includes(Number(repKey.W))) repKey.W = String(lastFullWeek);
    if (!repKey.M || !months.includes(repKey.M)) repKey.M = months[0];
    const W = repMode === 'W'; let P, prev, yoy = null; const cols = []; // cols = 품목별 추이 표의 기간 칸(오래된 것 → 선택 기간)
    const monthSpan = (yy, mm) => { const d = new Date(yy, mm - 1, 1); return { a: d.getTime(), e: new Date(d.getFullYear(), d.getMonth() + 1, 0).getTime(), y: d.getFullYear(), m: d.getMonth() + 1 }; };
    if (W) {
      const a = Number(repKey.W), b = Math.min(addDays(a, 6), last); P = { a, b, full: addDays(a, 6) <= last }; prev = { a: addDays(a, -7), b: addDays(b, -7) };
      P.label = `${ymd(new Date(a))} ~ ${mdOf(b)}`; P.prevLabel = '전주 같은 요일';
      for (let i = 5; i >= 0; i--) { const s = addDays(a, -7 * i); if (s < mondayOf(first)) continue; const e = Math.min(addDays(s, 6), last); cols.push({ a: s, b: e, label: `${mdOf(s)}~${mdOf(e)}`, part: addDays(s, 6) > last, on: i === 0 }); }
    } else {
      const [y, m] = repKey.M.split('-').map(Number), cur = monthSpan(y, m), b = Math.min(cur.e, last), full = b === cur.e;
      const cut = (sp) => ({ a: sp.a, b: full ? sp.e : Math.min(sp.e, addDays(sp.a, new Date(b).getDate() - 1)) });
      P = { a: cur.a, b, full }; prev = cut(monthSpan(y, m - 1)); yoy = cut(monthSpan(y - 1, m));
      P.label = `${y}년 ${m}월 (${mdOf(cur.a)} ~ ${mdOf(b)})`; P.prevLabel = full ? '전월' : '전월 같은 날짜';
      for (let i = 5; i >= 0; i--) { const sp = monthSpan(y, m - i), ym = `${sp.y}-${pad(sp.m)}`; if (!data.hist[ym]) continue; cols.push({ a: sp.a, b: Math.min(sp.e, last), label: `${String(sp.y).slice(2)}.${sp.m}월`, part: sp.e > last, on: i === 0 }); }
    }
    P.days = Math.round((P.b - P.a) / dayMs) + 1;
    const inP = (p) => recs.filter((r) => r.t >= p.a && r.t <= p.b);
    const cur = inP(P), prv = inP(prev), yy = yoy ? inP(yoy) : [];
    const facRet = (r) => r.ret && /매입처/.test(r.memo);
    const tot = (list) => { const s = list.filter((r) => r.sale); return { qty: s.reduce((x, r) => x + r.qty, 0), items: new Set(s.filter((r) => r.qty > 0).map((r) => r.nn)).size, days: new Set(s.map((r) => r.date)).size, retFac: list.filter(facRet).reduce((x, r) => x + r.qty, 0), retEtc: list.filter((r) => r.ret && !facRet(r)).reduce((x, r) => x + r.qty, 0) }; };
    const T = tot(cur), Tp = tot(prv), Ty = tot(yy);
    // 품목별: 선택 기간 수량·요일 분포, 추이 칸별 수량, 수량 기준 등급
    const gi = {}, slot = (k, label) => gi[k] || (gi[k] = { key: k, label, qty: 0, dow: [0, 0, 0, 0, 0, 0, 0], col: cols.map(() => 0), prev: 0, yoy: 0 });
    const c0 = cols.length ? cols[0].a : P.a;
    recs.forEach((r) => { if (!r.sale) return; const inCur = r.t >= P.a && r.t <= P.b, inPrev = r.t >= prev.a && r.t <= prev.b, inYoy = yoy && r.t >= yoy.a && r.t <= yoy.b; if (r.t < c0 && !inPrev && !inYoy) return; const x = slot(r.nn, r.name); x.label = r.name; if (inCur) { x.qty += r.qty; x.dow[r.dow] += r.qty; } if (inPrev) x.prev += r.qty; if (inYoy) x.yoy += r.qty; for (let i = 0; i < cols.length; i++) if (r.t >= cols[i].a && r.t <= cols[i].b) { x.col[i] += r.qty; break; } });
    let cum = 0; const items = Object.values(gi).filter((x) => x.qty > 0 || x.col.some((v) => v > 0)).sort((a, b) => b.qty - a.qty || b.col.reduce((s, v) => s + v, 0) - a.col.reduce((s, v) => s + v, 0)).map((x) => { const before = cum; cum += Math.max(0, x.qty); const share = T.qty > 0 ? x.qty / T.qty * 100 : 0, bs = T.qty > 0 ? before / T.qty * 100 : 100; return Object.assign(x, { share, grade: x.qty <= 0 ? '-' : bs < 80 ? 'A' : bs < 95 ? 'B' : 'C' }); });
    const dowCnt = [0, 0, 0, 0, 0, 0, 0]; for (let t = P.a; t <= P.b; t = addDays(t, 1)) dowCnt[(new Date(t).getDay() + 6) % 7]++;
    const dowTot = [0, 0, 0, 0, 0, 0, 0]; items.forEach((x) => x.dow.forEach((v, i) => { dowTot[i] += v; }));
    const colTot = cols.map((c, i) => items.reduce((s, x) => s + x.col[i], 0));
    // 반품: 매입처(공장) 반품과 그 밖의 반품을 나눠 품목별로
    const rm = {}; cur.filter((r) => r.ret).forEach((r) => { const x = rm[r.nn] || (rm[r.nn] = { key: r.nn, label: r.name, fac: 0, etc: 0, why: {} }); if (facRet(r)) x.fac += r.qty; else x.etc += r.qty; const w = r.memo || '(비고 없음)'; x.why[w] = (x.why[w] || 0) + 1; });
    const rets = Object.values(rm).map((x) => Object.assign(x, { saleQty: gi[x.key] ? gi[x.key].qty : 0 })).sort((a, b) => a.fac - b.fac || a.etc - b.etc);
    // 생산 필요량: 지금 재고(엠즈 + 공장) vs 앞으로 H일 예상 출고(직전 4주의 요일별 평균)
    const wk0 = mondayOf(A), H = W ? 7 : 30, byNn = {};
    recs.forEach((r) => { if (!r.sale || r.t < addDays(wk0, -28) || r.t >= wk0) return; const x = byNn[r.nn] || (byNn[r.nn] = { dow: [0, 0, 0, 0, 0, 0, 0], qty: 0 }); x.dow[r.dow] += r.qty; x.qty += r.qty; });
    const need = C.items.map((it) => { const b = byNn[normName(it.name)], wkAvg = b ? b.qty / 4 : 0; let fc = 0; if (b) for (let i = 1; i <= H; i++) fc += b.dow[(new Date(addDays(A, i)).getDay() + 6) % 7] / 4; const req = Math.max(0, fc + wkAvg - it.total); return { it, wkAvg, fc, req, cover: wkAvg > 0 ? it.total / (wkAvg / 7) : null, ledgerWk: it.avg * 7, matched: !!b }; }).filter((x) => x.matched || x.it.total > 0).sort((a, b) => b.req - a.req || (a.cover == null ? 1e9 : a.cover) - (b.cover == null ? 1e9 : b.cover));
    // 폐기 위험(지금 재고 기준)
    const wm = {}; C.lots.filter((l) => l.unsold > 0.01).forEach((l) => { const x = wm[l.code] || (wm[l.code] = { name: l.name, unit: l.unit, qty: 0, ex: l.ex, left: l.left }); x.qty += l.unsold; if (l.ex < x.ex) { x.ex = l.ex; x.left = l.left; } });
    const waste = Object.values(wm).sort((a, b) => a.ex.localeCompare(b.ex));
    // 추이 막대: 순출고 수량 (선택 기간까지 12주 / 13개월)
    const series = [], sumQ = (a, b) => recs.reduce((x, r) => (r.sale && r.t >= a && r.t <= b ? x + r.qty : x), 0);
    if (W) { for (let i = 11; i >= 0; i--) { const a = addDays(P.a, -7 * i); if (a < mondayOf(first)) continue; series.push({ label: `${mdOf(a)}~`, v: sumQ(a, Math.min(addDays(a, 6), last)), on: i === 0, part: addDays(a, 6) > last }); } }
    else { const [y, m] = repKey.M.split('-').map(Number); for (let i = 12; i >= 0; i--) { const sp = monthSpan(y, m - i); if (!data.hist[`${sp.y}-${pad(sp.m)}`]) continue; series.push({ label: `${String(sp.y).slice(2)}.${sp.m}`, v: sumQ(sp.a, sp.e), on: i === 0, part: sp.e > last }); } }
    const guessNames = C.useOwn ? new Set(cur.filter((r) => !C.ownNames.has(r.nn)).map((r) => r.nn)).size : 0;
    return { P, T, Tp, Ty, yoy, cols, colTot, items, dowCnt, dowTot, rets, need, waste, H, weeks, months, last, series, guessNames, histMonths: Object.keys(data.hist).sort() };
  }
  // ── 위젯형(라이트 벤토) 화면 공통 부품: 5. 운영 보고서 · 4. 반품 현황에서 씀 (시험 적용) ──
  const B_INK = '#1c1917', B_SUB = '#57534e', B_GROUND = '#f3f1ec', B_TRACK = '#f0eeea', B_AMBER = '#f59e0b';
  const bcard = 'bg-white rounded-xl border border-stone-200/70 p-4 sm:p-5', btag = 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold whitespace-nowrap';
  const bsec = (title, sub, inner, more) => `<div class="${bcard}"><div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-3"><h3 class="text-base font-black text-stone-900">${title}</h3>${sub ? `<span class="text-xs font-bold text-stone-500">${sub}</span>` : ''}${more ? `<button type="button" onclick="MsStock.setView('${more}')" class="ml-auto h-8 px-3 rounded-md border border-stone-300 bg-white hover:bg-stone-50 text-xs font-bold text-stone-800 cursor-pointer no-print">전체 보기 →</button>` : ''}</div>${inner}</div>`;
  const bstage = (inner) => `<div class="rounded-2xl p-4 sm:p-5 flex flex-col gap-3" style="background:${B_GROUND}">${inner}</div>`;
  const bhead = (crumb, title, sub, right) => `<div class="flex flex-wrap items-end gap-3"><div class="flex-1 min-w-[240px]"><div class="text-xs font-bold text-stone-500">${crumb}</div><h2 class="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-stone-900">${title}${sub ? ` <span class="text-stone-500 font-extrabold text-lg sm:text-xl whitespace-nowrap">${sub}</span>` : ''}</h2></div>${right || ''}</div>`;
  const bhero = (span, val, label, pills, col) => `<div class="${span} rounded-xl px-5 py-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0" style="background:${B_INK};color:#fafaf9"><div class="flex items-baseline gap-2.5"><span class="text-3xl font-black tracking-tight tabular-nums" style="color:${col || '#fafaf9'}">${val}</span><span class="text-sm font-bold whitespace-nowrap" style="color:#d6d3d1">${label}</span></div><div class="flex flex-wrap gap-1.5 ml-auto">${pills || ''}</div></div>`;
  const bgrid = (inner) => `<div class="grid grid-cols-2 lg:grid-cols-12 gap-3">${inner}</div>`;
  const pill = (t, col) => `<span class="px-2.5 py-1 rounded-md text-xs font-bold whitespace-nowrap" style="background:#292524;color:${col || '#fafaf9'}">${t}</span>`;
  const small = (label, val, sub, o) => `<div class="${o.span} rounded-xl border border-stone-200/70 px-5 py-3.5 flex flex-col justify-center gap-0.5 min-w-0" style="background:${o.bg || '#ffffff'}"><div class="flex items-baseline gap-2.5"><span class="text-2xl font-black tracking-tight tabular-nums whitespace-nowrap" style="color:${o.ink || B_INK}">${val}</span><span class="text-sm font-bold truncate" style="color:${o.sub || B_SUB}">${label}</span></div><div class="text-xs truncate" style="color:${o.sub || B_SUB}" title="${sub}">${sub}</div></div>`;
  const topRows = (list, color) => list.map((x, i) => `<div class="flex flex-col gap-1"><div class="flex items-baseline gap-2 text-sm font-bold min-w-0"><span class="w-4 shrink-0 text-stone-500">${i + 1}</span><span class="truncate" title="${esc(x.name)}">${esc(x.name)}</span><span class="ml-auto shrink-0 tabular-nums text-stone-700">${x.val}</span></div><div class="h-1.5 rounded-sm" style="background:${B_TRACK}"><div class="h-1.5 rounded-sm" style="width:${Math.max(2, Math.min(100, x.pct)).toFixed(1)}%;background:${color}"></div></div></div>`).join('');
  const widget = (title, sub, inner, span) => `<div class="${span} ${bcard} flex flex-col gap-3 min-w-0"><div class="flex items-baseline gap-2"><h3 class="text-base font-black text-stone-900">${title}</h3><span class="text-xs font-bold text-stone-500">${sub}</span></div>${inner}</div>`;
  function returnBento(C) {
    const O = C.O, N = (v) => Number(v) || 0, rs = C.returns, amt = rs.reduce((a, r) => a + N(r[O.total]), 0), qty = rs.reduce((a, r) => a + N(r[O.qty]), 0);
    const group = (keyIdx) => { const m = {}; rs.forEach((r) => { const k = String(r[keyIdx]), x = m[k] || (m[k] = { k, n: 0, qty: 0, amt: 0 }); x.n++; x.qty += N(r[O.qty]); x.amt += N(r[O.total]); }); return Object.values(m).sort((a, b) => a.amt - b.amt); };
    const gi = group(O.name), gs = group(O.store), per = data.period || {};
    const head = `<div class="flex flex-wrap items-end gap-3"><div class="flex-1 min-w-[240px]"><div class="text-xs font-bold text-stone-500">엠즈 재고 · 4. 반품 현황 · 입고수량이 음수이고 비고에 '매입처'가 있는 줄</div><h2 class="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-stone-900">반품 현황 <span class="text-stone-500 font-extrabold text-lg sm:text-xl whitespace-nowrap">${esc(per.from || '')} ~ ${esc(String(per.to || '').slice(5).replace('-', '/'))}</span></h2></div></div>`;
    const hero = `<div class="col-span-2 lg:col-span-6 rounded-xl px-5 py-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0" style="background:${B_INK};color:#fafaf9"><div class="flex items-baseline gap-2.5"><span class="text-3xl font-black tracking-tight tabular-nums" style="color:${amt < 0 ? '#fdba74' : '#fafaf9'}">${won(amt)}</span><span class="text-sm font-bold whitespace-nowrap" style="color:#d6d3d1">반품 금액</span></div><div class="flex flex-wrap gap-1.5 ml-auto">${pill(`${num(rs.length, 0)}건`)}${pill(`수량 ${num(qty)}`)}</div></div>`;
    const kpis = `<div class="grid grid-cols-2 lg:grid-cols-12 gap-3">${hero}${small('반품 상품', gi.length + '개', gi.length ? `가장 큰 상품: ${esc(gi[0].k)}` : '반품이 없습니다', { span: 'col-span-1 lg:col-span-3' })}${small('반품 매장', gs.length + '점', gs.length ? `가장 큰 매장: ${esc(gs[0].k)}` : '반품이 없습니다', { span: 'col-span-1 lg:col-span-3' })}</div>`;
    const bars = (key, list, color) => { const max = list.length ? Math.abs(list[0].amt) || 1 : 1, c = repCut(key, list); return (c.rows.length ? `<div class="flex flex-col gap-2.5">${c.rows.map((x, i) => `<div class="flex flex-col gap-1"><div class="flex items-baseline gap-2 text-sm min-w-0"><span class="w-5 shrink-0 text-xs text-stone-500 tabular-nums">${i + 1}</span><span class="font-bold truncate" title="${esc(x.k)}">${esc(x.k)}</span><span class="ml-auto shrink-0 text-xs text-stone-500 tabular-nums whitespace-nowrap">${num(x.n, 0)}건 · ${num(x.qty)}</span><span class="shrink-0 w-24 text-right font-extrabold tabular-nums text-rose-700">${won(x.amt)}</span></div><div class="h-1.5 rounded-sm" style="background:${B_TRACK}"><div class="h-1.5 rounded-sm" style="width:${Math.max(2, Math.abs(x.amt) / max * 100).toFixed(1)}%;background:${color}"></div></div></div>`).join('')}</div>` : '<div class="py-4 text-center text-xs text-stone-500">반품이 없습니다.</div>') + c.more; };
    const detail = rs.slice().sort((a, b) => N(a[O.total]) - N(b[O.total])), cD = repCut('retDetail', detail);
    const dRows = cD.rows.map((r) => `<tr><td class="${td} whitespace-nowrap">${esc(String(r[O.date]).slice(5))}</td><td class="${td}">${esc(r[O.store])}</td><td class="${td} font-bold">${esc(r[O.name])}</td><td class="${td} text-xs">${esc(r[O.gubn])}</td><td class="${tdr}">${num(r[O.qty])}</td><td class="${tdr} font-bold text-rose-700">${won(r[O.total])}</td><td class="${td} text-xs text-stone-500">${esc(r[O.memo])}</td></tr>`).join('');
    return `<div class="rounded-2xl p-4 sm:p-5 flex flex-col gap-3" style="background:${B_GROUND}">${head}${kpis}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">${bsec('상품별', `금액 큰 순 · ${gi.length}개`, bars('retItem', gi, '#be123c'))}${bsec('매장별', `금액 큰 순 · ${gs.length}점`, bars('retStore', gs, B_INK))}</div>
      ${bsec('반품 내역', `금액 큰 순 · ${num(rs.length, 0)}건`, tableWrap(`<th class="${th}">일자</th><th class="${th}">매장</th><th class="${th}">상품명</th><th class="${th}">매출구분</th><th class="${th} text-right">수량</th><th class="${th} text-right">금액(합계)</th><th class="${th}">비고</th>`, dRows, '반품이 없습니다.', 7) + cD.more)}</div>`;
  }
  function reportBody(C, sec) {
    const R = reportCalc(C);
    if (!R) return `<div class="${card} text-sm text-stone-600"><b>월별 발주 이력이 아직 없습니다.</b> 엠즈 e플랫폼에 로그인한 뒤 Claude에게 "엠즈 월별 발주 이력 가져와 줘"라고 요청하면 주문대비 입고현황(판매처)을 달별로 읽어 저장합니다.</div>`;
    pendingReport = R;
    const { P, T, Tp, Ty } = R, W = repMode === 'W', wd = ['월', '화', '수', '목', '금', '토', '일'];
    // ── A안(라이트 벤토) 시험 적용: 이 탭(5. 운영 보고서)에만 씀. 되돌리려면 이 커밋만 되돌리면 됨 ──
    const modeBtn = (k, label) => `<button type="button" onclick="MsStock.setReport('${k}')" class="px-4 h-10 rounded-md text-sm transition cursor-pointer ${repMode === k ? 'bg-white text-stone-900 font-black shadow-sm' : 'bg-transparent text-stone-600 font-bold hover:text-stone-900'}">${label}</button>`;
    const opts = W ? R.weeks.map((w) => `<option value="${w}" ${String(w) === repKey.W ? 'selected' : ''}>${ymd(new Date(w))} ~ ${mdOf(Math.min(addDays(w, 6), R.last))}${addDays(w, 6) > R.last ? ' (진행 중)' : ''}</option>`).join('') : R.months.map((m) => `<option value="${m}" ${m === repKey.M ? 'selected' : ''}>${m.slice(0, 4)}년 ${Number(m.slice(5))}월${m === data.asOf.slice(0, 7) ? ' (진행 중)' : ''}</option>`).join('');
    const head = `<div class="flex flex-wrap items-end gap-3">
        <div class="flex-1 min-w-[240px]"><div class="text-xs font-bold text-stone-500">엠즈 재고 · 5. 운영 보고서 · 비교 ${P.prevLabel} · 이력 ${R.histMonths[0]} ~ ${R.histMonths[R.histMonths.length - 1]}</div><h2 class="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-stone-900">${W ? '주간 보고' : '월간 보고'} <span class="text-stone-500 font-extrabold text-lg sm:text-xl whitespace-nowrap">${P.label}</span>${P.full ? '' : ` <span class="${btag} align-middle" style="background:#fef3c7;color:#92400e">진행 중 · ${P.days}일치</span>`}</h2></div>
        <div class="flex flex-wrap items-center gap-2 no-print"><div class="flex gap-1 p-1 rounded-lg" style="background:#e7e5e0">${modeBtn('W', '주간 보고')}${modeBtn('M', '월간 보고')}</div><select onchange="MsStock.setReportKey(this.value)" aria-label="보고 기간" class="h-12 px-3 rounded-lg border border-stone-300 bg-white text-sm font-bold text-stone-800 cursor-pointer">${opts}</select><button type="button" onclick="window.print()" class="h-12 px-4 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-sm font-bold text-stone-800 inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="printer" class="w-4 h-4"></i><span>인쇄</span></button></div>
      </div>`;
    const needList = R.need.filter((x) => x.req > 0), needN = needList.length, retRate = T.qty > 0 ? Math.abs(T.retFac) / T.qty * 100 : 0;
    const dPill = (cur, prev, label) => { if (!prev) return ''; const p = (cur - prev) / Math.abs(prev) * 100, flat = Math.abs(p) < 0.5; return pill(`${label} ${flat ? '같음' : (p > 0 ? '▲' : '▼') + num(Math.abs(p), 0) + '%'}`, flat ? '#d6d3d1' : p > 0 ? '#86efac' : '#fdba74'); };
    const hero = `<div class="col-span-2 lg:col-span-5 rounded-xl px-5 py-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0" style="background:${B_INK};color:#fafaf9">
        <div class="flex items-baseline gap-2.5"><span class="text-3xl font-black tracking-tight tabular-nums">${num(T.qty, 0)}</span><span class="text-sm font-bold whitespace-nowrap" style="color:#d6d3d1">순출고 수량</span></div>
        <div class="flex flex-wrap gap-1.5 ml-auto">${dPill(T.qty, Tp.qty, P.prevLabel) || pill(`${P.prevLabel} 자료 없음`, '#d6d3d1')}${pill(`${P.prevLabel} ${num(Tp.qty, 0)}`)}${!W && Ty.qty ? dPill(T.qty, Ty.qty, '전년 같은 달') : ''}${pill(`품목 ${T.items}개 · 출고일 ${T.days}일`)}</div>
      </div>`;
    const actTop = R.items.filter((x) => x.qty > 0).slice(0, 5), maxTop = actTop.length ? actTop[0].qty : 1;
    const needTop = needList.slice().sort((a, b) => b.req - a.req).slice(0, 5), maxNeed = needTop.length ? needTop[0].req : 1;
    const kpis = `<div class="grid grid-cols-2 lg:grid-cols-12 gap-3">
        ${hero}
        ${small('생산 필요 품목', needN + '개', `앞으로 ${R.H}일 · 지금 재고 기준`, { span: 'col-span-2 lg:col-span-3', bg: needN ? '#fde9c8' : '#ffffff', ink: needN ? '#451a03' : B_INK, sub: needN ? '#78350f' : B_SUB })}
        ${small('매입처 반품', num(Math.abs(T.retFac), 0), `반품률 ${num(retRate, 2)}% · 그 밖 ${num(Math.abs(T.retEtc), 0)}`, { span: 'col-span-1 lg:col-span-2', ink: T.retFac ? '#be123c' : B_INK })}
        ${small('폐기 위험 품목', R.waste.length + '개', '기한 전 소진 불가 예상', { span: 'col-span-1 lg:col-span-2', ink: R.waste.length ? '#6d28d9' : B_INK })}
        ${widget(W ? '주별 순출고 수량' : '월별 순출고 수량', W ? '선택한 주까지 12주' : '선택한 달까지 13개월', `<div style="position:relative;height:210px"><canvas id="mssRepChart"></canvas></div>`, 'col-span-2 lg:col-span-6')}
        ${widget('출고 TOP 5', '수량 · 비중', actTop.length ? topRows(actTop.map((x) => ({ name: x.label, val: `${num(x.qty, 0)} · ${num(x.share, 1)}%`, pct: x.qty / maxTop * 100 })), B_INK) : '<div class="text-xs text-stone-500">출고 자료가 없습니다.</div>', 'col-span-2 sm:col-span-1 lg:col-span-3')}
        ${widget('생산 필요 TOP 5', `앞으로 ${R.H}일`, needTop.length ? topRows(needTop.map((x) => ({ name: x.it.name, val: num(Math.ceil(x.req), 0), pct: x.req / maxNeed * 100 })), '#b45309') : '<div class="text-xs text-stone-500">지금 재고로 충분합니다.</div>', 'col-span-2 sm:col-span-1 lg:col-span-3')}
      </div>`;
    // 1. 생산 필요량
    const unitWarn = (x) => (x.ledgerWk > 0 && x.wkAvg > 0 && (x.wkAvg / x.ledgerWk > 1.5 || x.wkAvg / x.ledgerWk < 0.67));
    const cNeed = repCut('need', R.need, needN), needRows = cNeed.rows.map((x) => `<tr class="${x.req > 0 ? 'bg-rose-50/50' : ''}"><td class="${td} font-bold">${esc(x.it.name)}${unitWarn(x) ? ` <span class="ml-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-xs font-extrabold" title="가맹점 발주 수량(주 ${num(x.wkAvg, 1)})과 엠즈 수불부 출고(주 ${num(x.ledgerWk, 1)})가 크게 달라 단위가 다를 수 있습니다">단위 확인</span>` : ''}</td><td class="${tdr}">${num(x.wkAvg, 1)}</td><td class="${tdr}">${num(x.fc, 1)}</td><td class="${tdr}">${num(x.it.qty, 1)} <span class="text-xs text-stone-400">${esc(x.it.unit)}</span></td><td class="${tdr}">${C.fac.ready ? num(x.it.factory, 1) : '-'}</td><td class="${tdr}">${x.cover == null ? '-' : num(x.cover, 1) + '일'}</td><td class="${tdr} font-extrabold ${x.req > 0 ? 'text-rose-700' : 'text-stone-400'}">${x.req > 0 ? num(Math.ceil(x.req), 0) : '충분'}</td></tr>`).join('');
    const s1 = bsec(`1. 생산 필요량`, `앞으로 ${R.H}일 · 지금 재고 기준 · 필요 ${needN}개 품목`, `<div class="text-xs text-stone-500 mb-2 leading-relaxed">예상 출고 = 직전 4주(월~일)의 순출고를 요일별로 평균해 앞으로 ${R.H}일에 맞춰 더한 값 · 생산 필요 = 예상 출고 + 안전재고(1주분) − 가용 재고(엠즈 + 공장). ${C.fac.ready ? '' : '<b class="text-amber-800">공장 재고는 아직 반영되지 않았습니다(생산 재고 실사 필요).</b> '}이 표는 보고 기간과 관계없이 엠즈 자료 기준 시각(${esc(data.asOf)})의 재고로 계산합니다.</div>` + repNowrap(tableWrap(`<th class="${th}">상품명</th><th class="${th} text-right">최근 4주 주평균</th><th class="${th} text-right">예상 출고(${R.H}일)</th><th class="${th} text-right">엠즈 재고</th><th class="${th} text-right">공장 재고</th><th class="${th} text-right">재고일수</th><th class="${th} text-right">생산 필요</th>`, needRows, '재고 자료가 없습니다.', 7)) + cNeed.more);
    // 4. 요일별 출고 패턴 (전 품목)
    const heat = (v, max) => { const a = max > 0 && v > 0 ? 0.08 + 0.55 * (v / max) : 0; return `background:rgba(42,120,214,${a.toFixed(2)})`; };
    const act = R.items.filter((x) => x.qty > 0);
    const dowLine = (label, arr, bold) => { const vals = arr.map((v, i) => (W ? v : (R.dowCnt[i] ? v / R.dowCnt[i] : 0))), max = Math.max(...vals, 0), sum = arr.reduce((a, v) => a + v, 0); return `<tr class="${bold ? 'bg-amber-50/70' : ''}"><td class="${td} ${bold ? 'font-extrabold' : 'font-bold'} w-full max-w-0"><div class="truncate" title="${esc(label)}">${esc(label)}</div></td>${vals.map((v) => `<td class="${tdr} ${bold ? 'font-extrabold' : ''}" style="${bold ? '' : heat(v, max)}">${v ? num(v, W ? 0 : 1) : '<span class="text-stone-300">·</span>'}</td>`).join('')}<td class="${tdr} font-extrabold">${num(sum, 0)}</td></tr>`; };
    const cDow = repCut('dow', act), s2 = bsec('4. 요일별 출고 패턴', W ? '품목별 요일 수량 · 수량 많은 순' : '품목별 요일 하루 평균 수량 · 수량 많은 순', repNowrap(tableWrap(`<th class="${th}">상품명</th>${wd.map((d, i) => `<th class="${th} text-right">${d}${W ? '' : `<div class="text-xs font-bold text-stone-400">${R.dowCnt[i]}일</div>`}</th>`).join('')}<th class="${th} text-right">기간 합계</th>`, act.length ? dowLine('전체 합계', R.dowTot, true) + cDow.rows.map((x) => dowLine(x.label, x.dow)).join('') : '', '출고 자료가 없습니다.', 9)) + cDow.more + `<div class="text-xs text-stone-500 mt-2">색이 진할수록 그 품목 안에서 많이 나간 요일입니다. 엠즈 입고·생산 일정을 요일에 맞출 때 참고합니다.</div>`);
    // 2. 품목별 출고 추이와 등급 (수량 기준)
    const gCls = { A: 'bg-blue-100 text-blue-900', B: 'bg-stone-200 text-stone-800', C: 'bg-stone-100 text-stone-500', '-': 'bg-white text-stone-400 border border-stone-200' };
    const cntG = (g) => R.items.filter((x) => x.grade === g).length, stopped = cntG('-');
    const colHead = R.cols.map((c) => `<th class="${th} text-right ${c.on ? 'text-stone-900' : ''}">${c.label}${c.part ? '<div class="text-xs font-bold text-amber-700">진행 중</div>' : ''}</th>`).join('');
    const trendRow = (x, i) => `<tr><td class="${tdr} text-stone-400">${i + 1}</td><td class="${td} font-bold w-full max-w-0"><div class="truncate" title="${esc(x.label)}">${esc(x.label)}</div></td><td class="${td} text-center"><span class="inline-block px-2 py-0.5 rounded-md text-xs font-extrabold whitespace-nowrap ${gCls[x.grade]}">${x.grade === '-' ? '출고 없음' : x.grade}</span></td>${x.col.map((v, j) => `<td class="${tdr} ${R.cols[j].on ? 'font-extrabold bg-stone-50' : 'text-stone-600'}">${v ? num(v, 0) : '<span class="text-stone-300">·</span>'}</td>`).join('')}<td class="${tdr}">${num(x.share, 1)}%</td><td class="${tdr}">${delta(x.qty, x.prev)}</td>${W ? '' : `<td class="${tdr}">${x.yoy ? delta(x.qty, x.yoy) : '<span class="text-stone-300">·</span>'}</td>`}</tr>`;
    const cTr = repCut('trend', R.items), s3 = bsec('2. 품목별 출고 추이와 등급', `수량 기준 · 누적 80%까지 A · 95%까지 B · 나머지 C — A ${cntG('A')}개 · B ${cntG('B')}개 · C ${cntG('C')}개${stopped ? ` · 이번 기간 출고 없음 ${stopped}개` : ''}`, repNowrap(tableWrap(`<th class="${th} text-right">순위</th><th class="${th}">상품명</th><th class="${th} text-center">등급</th>${colHead}<th class="${th} text-right">비중</th><th class="${th} text-right">${P.prevLabel} 대비</th>${W ? '' : `<th class="${th} text-right">전년 같은 달 대비</th>`}`, R.items.length ? `<tr class="bg-amber-50/70"><td class="${td}"></td><td class="${td} font-extrabold">전체 합계</td><td class="${td}"></td>${R.colTot.map((v) => `<td class="${tdr} font-extrabold">${num(v, 0)}</td>`).join('')}<td class="${tdr} font-extrabold">100%</td><td class="${tdr}">${delta(T.qty, Tp.qty)}</td>${W ? '' : `<td class="${tdr}">${Ty.qty ? delta(T.qty, Ty.qty) : ''}</td>`}</tr>` + cTr.rows.map(trendRow).join('') : '', '출고 자료가 없습니다.', R.cols.length + 6)) + cTr.more + `<div class="text-xs text-stone-500 mt-2">A는 물량의 대부분을 차지해 결품이 없어야 하는 품목, C는 소량 품목입니다. "출고 없음"은 앞 기간에는 나갔는데 선택한 기간에는 나가지 않은 품목입니다.</div>`);
    // 3. 반품·폐기 위험
    const whyTop = (x) => Object.entries(x.why).sort((a, b) => b[1] - a[1]).slice(0, 2).map((w) => `${esc(w[0])} ${w[1]}줄`).join(' · ');
    const cRet = repCut('ret', R.rets), cWs = repCut('waste', R.waste), s4 = bsec('3. 반품과 폐기 위험', `매입처 반품 ${num(Math.abs(T.retFac), 0)} (반품률 ${num(retRate, 2)}%) · 기한 전 소진 불가 예상 ${R.waste.length}개 품목`,
      `<div class="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start"><div><div class="text-sm font-extrabold text-stone-800 mb-1.5">반품 <span class="text-xs font-bold text-stone-500">(보고 기간 · 품목별 수량)</span></div>${repNowrap(tableWrap(`<th class="${th}">상품명</th><th class="${th} text-right">매입처 반품</th><th class="${th} text-right">반품률</th><th class="${th} text-right">그 밖의 반품</th><th class="${th}">비고</th>`, cRet.rows.map((x) => `<tr><td class="${td} font-bold">${esc(x.label)}</td><td class="${tdr} font-bold ${x.fac ? 'text-rose-700' : 'text-stone-300'}">${x.fac ? num(Math.abs(x.fac), 0) : '·'}</td><td class="${tdr}">${x.fac && x.saleQty > 0 ? num(Math.abs(x.fac) / x.saleQty * 100, 1) + '%' : '-'}</td><td class="${tdr} text-stone-500">${x.etc ? num(Math.abs(x.etc), 0) : '·'}</td><td class="${td} text-xs text-stone-500" style="white-space:normal;min-width:140px">${whyTop(x)}</td></tr>`).join(''), '이 기간에 반품이 없습니다.', 5))}${cRet.more}<div class="text-xs text-stone-500 mt-2">매입처 반품 = 비고에 "매입처"가 적힌 반품(공장으로 돌아오는 것) · 반품률 = 매입처 반품 수량 ÷ 같은 기간 순출고 수량</div></div>
       <div><div class="text-sm font-extrabold text-stone-800 mb-1.5">폐기 위험 <span class="text-xs font-bold text-stone-500">(지금 재고 기준 · 유통기한 전 소진 불가 예상)</span></div>${repNowrap(tableWrap(`<th class="${th}">상품명</th><th class="${th} text-right">가장 빠른 기한</th><th class="${th} text-right">남은 날</th><th class="${th} text-right">소진 불가 수량</th>`, cWs.rows.map((x) => `<tr><td class="${td} font-bold">${esc(x.name)}</td><td class="${tdr}">${esc(x.ex)}</td><td class="${tdr} ${x.left <= 30 ? 'text-rose-700 font-bold' : ''}">${x.left < 0 ? '기한 지남' : x.left + '일'}</td><td class="${tdr} font-bold text-violet-800">${num(x.qty, 1)} <span class="text-xs text-stone-400">${esc(x.unit)}</span></td></tr>`).join(''), '소진이 어려운 재고가 없습니다.', 4))}${cWs.more}<div class="text-xs text-stone-500 mt-2">지금 출고 속도로는 유통기한 안에 다 나가지 못할 것으로 보이는 수량입니다. 해당 품목은 생산을 줄이거나 미루는 것을 검토합니다.</div></div></div>`);
    const note = `<div class="text-xs text-stone-500 leading-relaxed">자료: 엠즈 주문대비 입고현황(판매처) · 상품구분 판매처로고 · 전체 물류센터. <b>순출고</b>는 가맹점으로 나간 수량으로, 판매·추가판매에서 판매취소·미출고를 뺀 값(판매조정 포함)이고 샘플출고는 넣지 않습니다. 수량 단위는 엠즈 화면 그대로입니다.${C.useOwn ? ` 바로가 품목만 보는 중이며, 지금 엠즈 재고에 없는 예전 품목은 이름에 '생지'가 있으면 바로가 품목으로 추정했습니다${R.guessNames ? `(이 기간 ${R.guessNames}개)` : ''}.` : ''}</div>`;
    return `<div class="rounded-2xl p-4 sm:p-5 flex flex-col gap-3" style="background:${B_GROUND}">${head}${kpis}${s1}${s3}${s4}${s2}<div class="px-1">${note}</div></div>`;
  }
  function drawReport(R) {
    const el = document.getElementById('mssRepChart'); if (!el || typeof window.Chart !== 'function' || !R.series.length) return;
    const font = { family: "'Pretendard', 'Noto Sans KR', sans-serif", size: 11 };
    repChart = new Chart(el, { type: 'bar', data: { labels: R.series.map((s) => s.label + (s.part ? '*' : '')), datasets: [{ label: '순출고 수량', data: R.series.map((s) => Math.round(s.v)), backgroundColor: R.series.map((s) => (s.on ? '#f59e0b' : '#e7e5e0')), borderRadius: 4, borderSkipped: false, maxBarThickness: 44 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { grid: { display: false }, ticks: { color: R_INK, font }, border: { color: R_GRID } }, y: { beginAtZero: true, grid: { color: R_GRID }, border: { display: false }, ticks: { color: R_INK, font, callback: (v) => num(v, 0) } } },
        plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1c1917', titleFont: font, bodyFont: font, padding: 10, callbacks: { label: (it) => ` 순출고 수량: ${num(it.parsed.y, 0)}${R.series[it.dataIndex].part ? ' (진행 중)' : ''}` } } } } });
  }

  // ---------- 6. 제품 판매 현황 (월별 발주 이력 hist 기반 · 항상 바로가 품목만) ----------
  //  엠즈에서 매장으로 나간 바로가 품목의 금액. 출고 = 판매 계열(취소·미출고는 음수라 빠짐), 반품 = 매출구분에 '반품', 그 밖(샘플·할인 등)은 합계에서 뺌
  //  엠즈 공급 금액 = 엠즈 주문대비 입고현황(판매처)에 찍힌 금액 그대로
  //  바로가 납품 금액 = 수량 × 제품단가의 '엠즈 매입가(PK)'. 제품단가 품목과 연결된 상품은 모두 계산(연결 = 제품 출고의 레시피 품목코드 연결 또는 [품목 연결]에서 직접 고른 것). 단가 이력이 없어 지금 매입가를 그대로 쓰며, 엠즈 단가가 지금 '엠즈 판매가(PK)'와 다른 줄(1원 차이는 같은 것으로 봄)은 비중만 따로 알려 줌
  //  엠즈 마진 = 납품 금액을 계산한 줄끼리의 (엠즈 공급 금액 − 바로가 납품 금액). 바로가 이윤(추정) = 원가가 있는 품목끼리의 (납품 금액 − 수량 × 제품단가의 PK 총생산원가)
  //  '곤트란쉐리에 공장(바로가)' 매장은 합계에서 빼고 따로 보여 줌
  let salGuide = false; // 항목 설명 펼침 여부(화면에서만 기억)
  let salY = '', salM = null; // salM: '' = 연간 전체, '01'~'12'
  const salFactory = (name) => /공장/.test(String(name || '')) && /바로가/.test(String(name || ''));
  function salPriceMap(d) {
    const out = {}, link = {}, feed = typeof window.barogaMsStockFeed === 'function' ? window.barogaMsStockFeed() : { links: {} }, links = feed.links || {}, b = window.barogaProductPriceBridge;
    let prods = [], rows = [];
    try { if (b && typeof b.getProductionProducts === 'function') prods = b.getProductionProducts() || []; if (b && typeof b.getPkCostRows === 'function') rows = (b.getPkCostRows() || []).filter(Boolean); } catch (e) { prods = []; rows = []; }
    const byCode = {}, sellBy = {};
    prods.forEach((p) => { const c = String((p && p.productCode) || '').trim(); if (c && !byCode[c]) byCode[c] = p; });
    rows.forEach((r) => { const n = String(r.productName || '').trim(); if (n && !(n in sellBy)) sellBy[n] = Number(r.msSellPricePk) || 0; });
    // 엠즈 상품(코드·이름) ↔ ERP 품목코드 연결: 지금 재고 목록 + 수불부·유통기한에 나온 상품 + 제품 출고 기록의 상품. 연결은 코드 또는 이름으로 돼 있음
    const pairs = d.stock.map((r) => [String(r[0]), r[1]]);
    Object.keys(d.names || {}).forEach((c) => pairs.push([String(c), (d.names[c] || [])[0]]));
    (feed.records || []).forEach((r) => (r.items || []).forEach((i) => pairs.push([String(i.code || ''), i.name])));
    const linkOf = (c, n) => { const a = c ? links[c] : undefined; return a !== undefined && a !== null && a !== '' ? a : (n ? links[n] : undefined); };
    const priceOf = (code, auto) => { const p = byCode[String(code).trim()]; if (!p) return null; const sell = sellBy[String(p.productName || '').trim()] || 0, buy = Number(p.msBuyPricePk) || 0, cost = Number(p.pkTotalCost) > 0 ? Number(p.pkTotalCost) : null; return { sell, buy, cost, code: String(p.productCode).trim(), pname: p.productName, auto }; };
    // link = 연결된 제품단가 품목(엠즈 매입가가 아직 없어도 연결은 됨), out = 그중 엠즈 매입가가 있어 납품 금액을 계산할 수 있는 것
    const put = (key, v) => { link[key] = v; if (v.buy > 0) out[key] = v; else delete out[key]; };
    pairs.forEach(([c, n]) => { const key = normName(n); if (!key || link[key]) return; const l = linkOf(c, n); if (l === undefined || l === null || l === '') return; const v = priceOf(l, true); if (v) put(key, v); });
    // [품목 연결]에서 직접 고른 것이 먼저. '' = 연결 안 함
    const sal = (d.cfg && d.cfg.sal) || {};
    Object.keys(sal).forEach((key) => { if (sal[key] === '') { delete out[key]; delete link[key]; return; } const v = priceOf(sal[key], false); if (v) put(key, v); });
    return { map: out, link, ready: prods.length > 0, prods: Object.values(byCode).map((p) => ({ code: String(p.productCode).trim(), name: p.productName, noBuy: !(Number(p.msBuyPricePk) > 0) })).sort((a, b) => String(a.name).localeCompare(String(b.name), 'ko')) };
  }
  function salesCalc(C) {
    const all = histRecs(); if (!all.length) return null;
    const yms = Object.keys(data.hist).sort(), years = Array.from(new Set(yms.map((k) => k.slice(0, 4)))).sort().reverse(), asYm = data.asOf.slice(0, 7);
    if (!years.includes(salY)) { salY = years.includes(asYm.slice(0, 4)) ? asYm.slice(0, 4) : years[0]; salM = null; }
    if (salM === null) salM = data.hist[asYm] && asYm.slice(0, 4) === salY ? asYm.slice(5, 7) : '';
    if (salM && !data.hist[`${salY}-${salM}`]) salM = '';
    const isOwn = (r) => C.ownNames.has(r.nn) || (!C.allNames.has(r.nn) && /생지/.test(r.name));
    const PM = salPriceMap(data), blank = () => ({ out: 0, ret: 0, retFac: 0, etc: 0, qty: 0, dlv: 0, base: 0, off: 0, dlvC: 0, cost: 0, n: 0 });
    const add = (o, r) => {
      if (!r.sale && !r.ret) { o.etc += r.amt; return; }
      o.n++; o.qty += r.qty; if (r.sale) o.out += r.amt; else { o.ret += r.amt; if (/매입처/.test(r.memo)) o.retFac += r.amt; }
      const p = PM.map[r.nn]; if (p && r.qty) { o.dlv += r.qty * p.buy; o.base += r.amt; if (Math.abs(r.amt / r.qty - p.sell) >= 1.5) o.off += r.amt; if (p.cost !== null) { o.dlvC += r.qty * p.buy; o.cost += r.qty * p.cost; } }
    };
    const T = blank(), F = blank(), byM = {}, byItem = {}, byStore = {};
    all.forEach((r) => {
      if (r.date.slice(0, 4) !== salY || !isOwn(r)) return;
      const mm = r.date.slice(5, 7), fac = salFactory(r.sn);
      if (!fac) add(byM[mm] || (byM[mm] = blank()), r);
      if (salM && mm !== salM) return;
      if (fac) { add(F, r); return; }
      add(T, r);
      const it = byItem[r.nn] || (byItem[r.nn] = Object.assign(blank(), { nn: r.nn, name: r.name, spec: r.spec, last: '' }));
      add(it, r); if (r.date >= it.last) { it.last = r.date; it.name = r.name; it.spec = r.spec; }
      const st = byStore[r.sc] || (byStore[r.sc] = Object.assign(blank(), { name: r.sn, items: new Set() }));
      add(st, r); if (r.sale || r.ret) st.items.add(r.nn);
    });
    const net = (o) => o.out + o.ret, used = (o) => o.n > 0 || o.etc !== 0;
    const items = Object.values(byItem).filter(used).sort((a, b) => net(b) - net(a)), stores = Object.values(byStore).filter(used).sort((a, b) => net(b) - net(a));
    const months = []; for (let m = 1; m <= 12; m++) { const mm = pad(m), h = data.hist[`${salY}-${mm}`]; months.push({ mm, has: !!h, to: h ? h.to : '', part: !!h && `${salY}-${mm}` === asYm, v: byM[mm] || blank() }); }
    return { T, F, items, stores, months, years, net, PM, label: salM ? `${salY}년 ${Number(salM)}월` : `${salY}년 전체` };
  }
  // [품목 연결]: 엠즈 판매 상품(이름 기준) ↔ 제품단가 품목. 자동 연결(제품 출고의 레시피 품목코드)이 없거나 틀린 상품을 직접 고름 → cfg.sal 에 저장
  function openSalesLink() {
    if (!data) return; const C = compute(), PM = salPriceMap(data), sal = (data.cfg && data.cfg.sal) || {};
    const autoLink = salPriceMap(Object.assign({}, data, { cfg: Object.assign({}, data.cfg || {}, { sal: {} }) })).link;
    const isOwn = (r) => C.ownNames.has(r.nn) || (!C.allNames.has(r.nn) && /생지/.test(r.name)), by = {};
    histRecs().forEach((r) => { if (!isOwn(r) || (!r.sale && !r.ret)) return; const o = by[r.nn] || (by[r.nn] = { nn: r.nn, name: r.name, last: '' }); if (r.date >= o.last) { o.last = r.date; o.name = r.name; } });
    const rank = (o) => (!PM.link[o.nn] ? 0 : !PM.map[o.nn] ? 1 : 2);
    const list = Object.values(by).sort((a, b) => rank(a) - rank(b) || b.last.localeCompare(a.last) || String(a.name).localeCompare(String(b.name), 'ko'));
    const opts = (o) => { const cur = Object.prototype.hasOwnProperty.call(sal, o.nn) ? String(sal[o.nn]) : '__auto', au = autoLink[o.nn]; return `<option value="__auto" ${cur === '__auto' ? 'selected' : ''}>자동 — ${au ? esc(au.pname) + ' [' + esc(au.code) + ']' : '연결 없음'}</option><option value="" ${cur === '' ? 'selected' : ''}>연결 안 함</option>` + PM.prods.map((p) => `<option value="${esc(p.code)}" ${cur === p.code ? 'selected' : ''}>${esc(p.name)} [${esc(p.code)}]${p.noBuy ? ' · 매입가 없음' : ''}</option>`).join(''); };
    const rows = list.map((o) => `<div class="flex items-center gap-2 px-3 py-1.5 border-b border-stone-100 ${PM.link[o.nn] ? '' : 'bg-amber-50/60'}"><div class="flex-1 min-w-0"><div class="text-sm font-bold truncate" title="${esc(o.name)}">${esc(o.name)}</div><div class="text-xs text-stone-500">마지막 출고 ${esc(o.last.slice(0, 7))}${!PM.link[o.nn] ? ' · <b class="text-amber-700">연결 없음</b>' : !PM.map[o.nn] ? ` · <b class="text-amber-700">연결됨 · 제품단가에 엠즈 매입가가 없어 금액은 아직 계산 안 됨</b>` : ''}</div></div><select data-sal-key="${esc(o.nn)}" class="w-64 shrink-0 h-9 px-2 rounded-lg border border-stone-300 bg-white text-xs font-bold text-stone-800 cursor-pointer">${opts(o)}</select></div>`).join('');
    modal(`<div class="px-5 py-3 border-b border-stone-200"><h3 class="text-base font-extrabold">품목 연결 <span class="text-xs font-bold text-stone-500">(제품 판매 현황 · 바로가 납품 금액 계산용)</span></h3><div class="text-xs text-stone-500 mt-0.5 leading-relaxed">엠즈에서 매장으로 나간 상품 ${list.length}개입니다. 상품마다 제품단가 메뉴의 품목을 고르면 그 품목의 지금 엠즈 매입가·총생산원가로 납품 금액과 이윤을 계산합니다. <b>자동</b>은 제품 출고의 '레시피 품목코드' 연결을 따릅니다. 연결 없는 상품이 위에 나옵니다. 고를 품목은 제품단가 메뉴의 품목 전체이며(레시피에 새로 등록한 품목 포함), '매입가 없음'인 품목은 연결은 되지만 제품단가에 엠즈 매입가를 넣어야 금액이 계산됩니다. [저장]을 눌러야 저장됩니다.${PM.prods.length ? '' : ' <b class="text-rose-700">제품단가를 아직 불러오지 못해 고를 품목이 없습니다. 잠시 뒤 다시 열어 주세요.</b>'}</div></div>
      <div class="max-h-[60vh] overflow-y-auto">${rows || '<div class="py-6 text-center text-xs text-stone-400">나간 상품이 없습니다.</div>'}</div>
      <div class="px-5 py-3 border-t border-stone-200 flex justify-end gap-2"><button type="button" onclick="MsStock.closeModal()" class="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold cursor-pointer">취소</button><button type="button" onclick="MsStock.saveSalesLink()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">저장</button></div>`);
  }
  async function saveSalesLink() {
    if (!data || saving) return; if (previewOnly || !loaded) { toast('DB를 불러온 뒤에 저장할 수 있습니다.', 'error'); return; }
    const sal = Object.assign({}, (data.cfg && data.cfg.sal) || {}); let n = 0;
    document.querySelectorAll('[data-sal-key]').forEach((el) => { const k = el.dataset.salKey, v = String(el.value); if (v === '__auto') { if (k in sal) { delete sal[k]; n++; } } else if (sal[k] !== v) { sal[k] = v; n++; } });
    if (!n) { closeModal(); toast('바뀐 연결이 없습니다.'); return; }
    const next = Object.assign({}, data, { cfg: Object.assign({}, data.cfg || {}, { sal }) });
    closeModal(); saving = true; setStatus('저장 중...');
    try {
      const json = await api({ action: 'replaceAll', baseRevision: dbRevision, payload: next }, 180000);
      if (!json || json.ok === false) throw new Error((json && json.conflict ? '다른 기기에서 먼저 저장했습니다. [불러오기] 후 다시 연결해 주세요.' : (json && (json.message || json.error))) || '저장 실패');
      dbRevision = Number(json.revision) || dbRevision; data = next; setStatus('DB 연동됨 · ' + nowHm() + ' 저장' + ' · 엠즈 기준 ' + data.asOf); toast(`품목 연결 ${n}건을 저장했습니다.`, 'success');
    } catch (e) { setStatus('저장 실패'); toast('품목 연결 저장 실패: ' + e.message, 'error'); } finally { saving = false; render(); }
  }
  function salesBody(C, sec) {
    const R = salesCalc(C);
    if (!R) return `<div class="${card} text-sm text-stone-600"><b>월별 발주 이력이 아직 없습니다.</b> "엠즈 재고 갱신해줘"로 갱신하면 그 달 치가 쌓입니다.</div>`;
    const { T, F, net } = R, neg = (v) => (v < 0 ? 'text-rose-700' : ''), cover = (o) => (net(o) ? o.base / net(o) * 100 : 0);
    const dlvCell = (o) => (o.base ? `${won(o.dlv)}${cover(o) < 99.5 ? `<span class="ml-1 text-xs font-bold text-amber-700" title="순 판매 금액 가운데 제품단가 품목과 연결돼 납품 금액을 계산한 비중">${num(cover(o), 0)}%</span>` : ''}` : '<span class="text-stone-300">-</span>');
    const unl = R.items.filter((x) => !R.PM.link[x.nn]).length, noBuy = R.items.filter((x) => R.PM.link[x.nn] && !R.PM.map[x.nn]).length, offP = T.base ? Math.abs(T.off) / Math.abs(T.base) * 100 : 0;
    const chip = (v, label, on, dis) => `<button type="button" ${dis ? 'disabled' : `onclick="MsStock.setSales('${salY}','${v}')"`} class="px-3 h-9 rounded-md text-sm font-extrabold transition whitespace-nowrap ${on ? 'bg-stone-900 text-white' : dis ? 'bg-stone-50 text-stone-300 border border-stone-100 cursor-not-allowed' : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50 cursor-pointer'}">${label}</button>`;
    const head = bhead('엠즈 재고 · 6. 제품 판매 현황 · 엠즈에서 매장으로 나간 바로가 품목', '제품 판매 현황', R.label) + `<div class="bg-white rounded-xl border border-stone-200/70 px-4 py-3 flex flex-wrap items-center gap-1.5">
        <select onchange="MsStock.setSales(this.value,'')" aria-label="연도" class="h-9 px-3 rounded-md border border-stone-300 bg-white text-sm font-bold text-stone-800 cursor-pointer">${R.years.map((y) => `<option value="${y}" ${y === salY ? 'selected' : ''}>${y}년</option>`).join('')}</select>
        ${chip('', '연간 전체', !salM)}${R.months.map((m) => chip(m.mm, Number(m.mm) + '월', salM === m.mm, !m.has)).join('')}
        <span class="ml-auto text-xs text-stone-500">바로가 품목만 · 매장 <b class="text-stone-700">${R.stores.length}점</b> · 품목 <b class="text-stone-700">${R.items.length}개</b>${T.etc ? ` · 합계에서 뺀 샘플·할인 등 ${won(T.etc)}` : ''}</span><button type="button" onclick="MsStock.openSalesLink()" title="엠즈 판매 상품을 제품단가 품목과 연결 (바로가 납품 금액 계산용)" class="${BTN}"><i data-lucide="link" class="w-3.5 h-3.5"></i><span>품목 연결${unl ? ` <b class="text-amber-700">· 연결 없음 ${unl}개</b>` : ''}${noBuy ? ` <b class="text-amber-700">· 매입가 없음 ${noBuy}개</b>` : ''}</span></button>
      </div>`;
    const k = (label, val, sub, cls) => `<div class="${card}"><div class="text-xs font-bold text-stone-500">${label}</div><div class="mt-1 text-xl font-extrabold tabular-nums ${cls || 'text-stone-900'}">${val}</div><div class="text-xs text-stone-500 mt-0.5">${sub}</div></div>`;
    const mg = T.base - T.dlv, mgRate = T.base ? mg / T.base * 100 : 0, pf = T.dlvC - T.cost, pfRate = T.dlvC ? pf / T.dlvC * 100 : 0, costCover = T.dlv ? T.dlvC / T.dlv * 100 : 0;
    // 요약: 한 카드 안에 같은 크기 여섯 칸(이름 · 금액 · 한 줄 설명). 일부만 계산된 칸은 이름 옆에 주황색 표시
    const warn = (t, tip) => `<span class="ml-auto shrink-0 px-1.5 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold whitespace-nowrap" title="${tip}">${t}</span>`;
    const cell = (label, val, sub, o) => `<div class="p-4 border-b border-r border-stone-100 min-w-0" ${o && o.tip ? `title="${o.tip}"` : ''}><div class="flex items-center gap-1.5 h-6"><span class="text-xs font-bold text-stone-500 whitespace-nowrap">${label}</span>${(o && o.badge) || ''}</div><div class="mt-1 text-xl font-extrabold tabular-nums whitespace-nowrap ${(o && o.cls) || 'text-stone-900'}">${val}</div><div class="mt-0.5 text-xs text-stone-500 truncate">${sub}</div></div>`;
    const kpis = `<div class="bg-white rounded-xl border border-stone-200/70 overflow-hidden"><div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 -mr-px -mb-px">
        ${cell('① 출고 금액', won(T.out), '엠즈 → 매장 · 반품 빼기 전', { tip: '엠즈가 매장에 내보낸 바로가 품목의 금액' })}
        ${cell('② 반품 금액', won(T.ret), `출고 대비 ${T.out ? num(Math.abs(T.ret) / T.out * 100, 2) : '0'}%`, { cls: T.ret < 0 ? 'text-rose-700' : '', tip: `그중 매입처 반품 ${won(T.retFac)}` })}
        ${cell('③ 순 판매 금액', won(net(T)), `① − 반품 · 순 수량 ${num(T.qty, 0)}`, { tip: '엠즈가 매장에 실제로 판 금액(엠즈의 매출)' })}
        ${cell('④ 바로가 납품 금액', T.base ? won(T.dlv) : '-', T.base ? `바로가 → 엠즈 · 지금 엠즈 매입가${offP >= 0.5 ? ` · 단가 다른 줄 ${num(offP, 0)}%` : ''}` : (R.PM.ready ? '연결된 품목 없음' : '제품단가를 불러온 뒤 표시'), { badge: T.base && cover(T) < 99.5 ? warn(`${num(cover(T), 0)}%만 계산`, '③ 가운데 제품단가 품목과 연결돼 납품 금액을 계산한 비중. [품목 연결]에서 맞추면 올라갑니다') : '', tip: `순 수량 × 제품단가 메뉴의 지금 엠즈 매입가(PK) · 바로가의 매출${offP >= 0.5 ? ` · 계산한 금액의 ${num(offP, 0)}%는 엠즈 단가가 지금 엠즈 판매가와 다른 줄(가격이 바뀐 기간)` : ''}` })}
        ${cell('⑤ 엠즈 마진 (추정)', T.base ? won(mg) : '-', T.base ? `마진율 <b class="text-stone-800">${num(mgRate, 1)}%</b> · ④ 계산한 줄 기준` : '④가 없어 계산하지 않음', { tip: '④를 계산한 줄의 (엠즈가 매장에 판 금액 − 바로가 납품 금액)' })}
        ${cell('⑥ 바로가 이윤 (추정)', T.dlvC ? won(pf) : '-', T.dlvC ? `이윤율 <b class="text-stone-800">${num(pfRate, 1)}%</b> · 지금 총생산원가 기준` : '원가가 있는 품목 없음', { cls: T.dlvC && pf < 0 ? 'text-rose-700' : '', badge: T.dlvC && costCover < 99.5 ? warn(`④의 ${num(costCover, 0)}%만`, '납품 금액 가운데 원가가 있어 이윤을 계산한 비중') : '', tip: '납품 금액 − 순 수량 × 제품단가 메뉴의 지금 PK 총생산원가' })}
      </div></div>`;
    const g = (t, d) => `<div class="flex gap-2 py-1 border-b border-stone-100 last:border-0"><b class="shrink-0 w-40 text-stone-800">${t}</b><span class="text-stone-600">${d}</span></div>`;
    const guide = `<details class="bg-white rounded-xl border border-stone-200/70 px-4 py-3" ${salGuide ? 'open' : ''} ontoggle="MsStock.setSalesGuide(this.open)"><summary class="cursor-pointer text-sm font-extrabold text-stone-900 select-none">항목 설명 <span class="text-xs font-bold text-stone-500">— 금액마다 누가 누구에게 판 값인지 다릅니다 (눌러서 펴기·접기)</span></summary><div class="mt-2 text-xs leading-relaxed">
        ${g('① 출고 금액', '엠즈가 매장에 내보낸 바로가 품목의 금액입니다. <b>엠즈가 매장에 파는 값</b>이고, 반품을 빼기 전입니다.')}
        ${g('② 반품 금액', '매장에서 되돌아온 금액입니다(음수). 그중 비고에 \'매입처\'가 있는 것이 공장으로 돌아오는 매입처 반품입니다.')}
        ${g('③ 순 판매 금액', '①에서 반품(②)을 뺀 금액. 엠즈가 매장에 실제로 판 금액, 곧 <b>엠즈의 매출</b>입니다.')}
        ${g('④ 바로가 납품 금액', '같은 수량(반품 뺀 순 수량)을 <b>바로가가 엠즈에 넘긴 값</b>으로 계산한 금액, 곧 <b>바로가의 매출</b>입니다. 순 수량 × 제품단가 메뉴의 지금 \'엠즈 매입가(PK)\'.')}
        ${g('주황색 %', '③ 가운데 ④를 계산할 수 있었던 비중입니다(마진율이 아닙니다). 제품단가 품목과 연결되고 그 품목에 엠즈 매입가가 들어 있는 상품만 계산하므로, %가 붙어 있으면 ④가 실제보다 작습니다. 기간 줄 오른쪽의 <b>[품목 연결]</b>에서 상품마다 제품단가 품목을 골라 저장하면 올라갑니다.')}
        ${g('단가 다른 줄', '지난 단가 이력이 없어 ④는 언제나 <b>지금</b> 엠즈 매입가로 계산합니다. 엠즈 단가가 지금 제품단가의 \'엠즈 판매가(PK)\'와 다른 줄(가격이 바뀐 기간)이 있으면 그 비중을 ④ 아래에 적습니다. 그 비중이 클수록 ④·⑤·⑥은 대략의 값입니다.')}
        ${g('⑤ 엠즈 마진 (추정)', '④를 계산한 상품끼리만 비교한 (엠즈가 매장에 판 금액 − 바로가 납품 금액)입니다. <b>엠즈가 가져가는 유통 마진</b>이며 바로가의 이윤이 아닙니다. 마진율 = 마진 ÷ 그 줄들의 판매 금액.')}
        ${g('⑥ 바로가 이윤 (추정)', '(바로가 납품 금액 − 순 수량 × 제품단가 메뉴의 지금 \'PK 총생산원가\')입니다. 총생산원가 = 원재료 + 인건비 + 고정비. 원가가 다 입력된 품목만 계산하고, 지금 원가를 지난 기간에도 그대로 적용한 값이라 <b>대략의 추정</b>입니다. 이윤율 = 이윤 ÷ 그 품목들의 납품 금액.')}
        ${g('예시', '10PK 출고, 1PK 반품, 엠즈 판매가 10,000원, 엠즈 매입가 8,000원, 총생산원가 6,000원이면 → ① 100,000 · ② −10,000 · ③ 90,000 · ④ 72,000 · ⑤ 18,000(20%) · ⑥ 18,000(25%)')}
      </div></details>`;
    const maxM = Math.max(1, ...R.months.map((m) => Math.abs(net(m.v))));
    const mRows = R.months.filter((m) => m.has).map((m) => `<tr onclick="MsStock.setSales('${salY}','${m.mm}')" class="cursor-pointer hover:bg-stone-50 ${salM === m.mm ? 'bg-amber-50/70' : ''}"><td class="${td} font-bold whitespace-nowrap">${Number(m.mm)}월${m.part ? ` <span class="text-xs font-bold text-amber-700">진행 중 · ${esc(m.to.slice(5).replace('-', '/'))}까지</span>` : ''}</td><td class="${td} text-right tabular-nums">${won(m.v.out)}</td><td class="${td} text-right tabular-nums ${neg(m.v.ret)}">${won(m.v.ret)}</td><td class="${td} text-right tabular-nums font-extrabold">${won(net(m.v))}</td><td class="${td} w-[28%]"><div class="h-2.5 rounded-sm" style="width:${Math.max(0, net(m.v)) / maxM * 100}%;background:${salM === m.mm ? R_BAR_ON : R_BAR}"></div></td><td class="${td} text-right tabular-nums">${dlvCell(m.v)}</td></tr>`).join('');
    const Y = R.months.reduce((a, m) => { a.out += m.v.out; a.ret += m.v.ret; a.dlv += m.v.dlv; a.base += m.v.base; return a; }, { out: 0, ret: 0, dlv: 0, base: 0 });
    const s1 = bsec(`${salY}년 월별 판매 금액`, '공장 매장 제외 · 달을 누르면 그 달만 봅니다', repNowrap(tableWrap(`<th class="${th}">월</th><th class="${th} text-right" title="엠즈가 매장에 내보낸 금액(반품 빼기 전)">① 출고 금액</th><th class="${th} text-right" title="매장에서 되돌아온 금액">② 반품 금액</th><th class="${th} text-right" title="①에서 반품을 뺀 금액 · 엠즈의 매출">③ 순 판매 금액</th><th class="${th}"></th><th class="${th} text-right" title="순 수량 × 지금 엠즈 매입가 · 바로가의 매출. 주황색 %는 계산한 비중">④ 바로가 납품 금액</th>`, mRows + (mRows ? `<tr class="bg-stone-50 font-extrabold"><td class="${td}">합계</td><td class="${td} text-right tabular-nums">${won(Y.out)}</td><td class="${td} text-right tabular-nums ${neg(Y.ret)}">${won(Y.ret)}</td><td class="${td} text-right tabular-nums">${won(Y.out + Y.ret)}</td><td class="${td}"></td><td class="${td} text-right tabular-nums">${dlvCell(Y)}</td></tr>` : ''), '이 해의 이력이 없습니다.', 6)));
    const tot = net(T) || 1, share = (o) => `${num(net(o) / tot * 100, 1)}%`;
    const cI = repCut('salItem', R.items), cS = repCut('salStore', R.stores);
    const s2 = bsec('품목별 판매 금액', `${R.label} · 순 판매 금액 큰 순 · ${R.items.length}개`, repNowrap(tableWrap(`<th class="${th} w-8 text-right">#</th><th class="${th}">상품명</th><th class="${th}">규격</th><th class="${th} text-right">순 수량</th><th class="${th} text-right" title="엠즈가 매장에 내보낸 금액(반품 빼기 전)">① 출고 금액</th><th class="${th} text-right" title="매장에서 되돌아온 금액">② 반품 금액</th><th class="${th} text-right" title="①에서 반품을 뺀 금액 · 엠즈의 매출">③ 순 판매 금액</th><th class="${th} text-right">비중</th><th class="${th} text-right" title="순 수량 × 지금 엠즈 매입가 · 바로가의 매출. 주황색 %는 계산한 비중">④ 바로가 납품 금액</th>`, cI.rows.map((x, i) => `<tr><td class="${td} text-right text-xs text-stone-400 tabular-nums">${i + 1}</td><td class="${td} font-bold">${esc(x.name)}</td><td class="${td} text-xs text-stone-500">${esc(x.spec)}</td><td class="${td} text-right tabular-nums">${num(x.qty, 1)}</td><td class="${td} text-right tabular-nums">${won(x.out)}</td><td class="${td} text-right tabular-nums ${neg(x.ret)}">${x.ret ? won(x.ret) : '<span class="text-stone-300">-</span>'}</td><td class="${td} text-right tabular-nums font-extrabold">${won(net(x))}</td><td class="${td} text-right tabular-nums text-xs text-stone-500">${share(x)}</td><td class="${td} text-right tabular-nums">${dlvCell(x)}</td></tr>`).join(''), '이 기간에 나간 바로가 품목이 없습니다.', 9)) + cI.more);
    const s3 = bsec('매장별 판매 금액', `${R.label} · 순 판매 금액 큰 순 · ${R.stores.length}점`, repNowrap(tableWrap(`<th class="${th} w-8 text-right">#</th><th class="${th}">매장</th><th class="${th} text-right">품목 수</th><th class="${th} text-right" title="엠즈가 매장에 내보낸 금액(반품 빼기 전)">① 출고 금액</th><th class="${th} text-right" title="매장에서 되돌아온 금액">② 반품 금액</th><th class="${th} text-right" title="①에서 반품을 뺀 금액 · 엠즈의 매출">③ 순 판매 금액</th><th class="${th} text-right">비중</th><th class="${th} text-right" title="순 수량 × 지금 엠즈 매입가 · 바로가의 매출. 주황색 %는 계산한 비중">④ 바로가 납품 금액</th>`, cS.rows.map((x, i) => `<tr><td class="${td} text-right text-xs text-stone-400 tabular-nums">${i + 1}</td><td class="${td} font-bold">${esc(x.name)}</td><td class="${td} text-right tabular-nums">${x.items.size}</td><td class="${td} text-right tabular-nums">${won(x.out)}</td><td class="${td} text-right tabular-nums ${neg(x.ret)}">${x.ret ? won(x.ret) : '<span class="text-stone-300">-</span>'}</td><td class="${td} text-right tabular-nums font-extrabold">${won(net(x))}</td><td class="${td} text-right tabular-nums text-xs text-stone-500">${share(x)}</td><td class="${td} text-right tabular-nums">${dlvCell(x)}</td></tr>`).join(''), '이 기간에 나간 매장이 없습니다.', 8)) + cS.more);
    const fac = F.n || F.etc ? `<div class="bg-white rounded-xl border border-stone-200/70 px-4 py-3 text-sm text-stone-700"><b>공장 매장(곤트란쉐리에 공장(바로가))</b> <span class="text-xs text-stone-500">· 위 합계에서 뺌</span> — 출고 <b class="tabular-nums">${won(F.out)}</b> · 반품 <b class="tabular-nums ${neg(F.ret)}">${won(F.ret)}</b> · 순 <b class="tabular-nums">${won(net(F))}</b>${F.etc ? ` · 그 밖(샘플·할인 등) <span class="tabular-nums">${won(F.etc)}</span>` : ''}</div>` : '';
    const note = `<div class="text-xs text-stone-500 leading-relaxed">자료: 엠즈 주문대비 입고현황(판매처) · 상품구분 판매처로고 · 전체 물류센터 · 이력이 있는 달만. <b>출고 금액</b>은 판매·추가판매에 취소·조정·미출고를 부호 그대로 더한 값, <b>반품 금액</b>은 매출구분에 '반품'이 들어간 줄입니다. 샘플출고·매출할인·오출고는 합계에서 뺐습니다. 금액은 엠즈 화면에 찍힌 금액 그대로이며(부가세 포함 여부는 엠즈 화면 기준), 엠즈가 매장에 공급한 금액입니다.<br><b>바로가 납품 금액</b>은 수량 × 제품단가 메뉴의 지금 '엠즈 매입가(PK)'입니다. 제품단가 품목과 연결된 상품만 계산하고(옆의 주황색 %는 계산한 비중), 지난 단가 이력이 없어 가격이 바뀐 기간에도 지금 매입가를 씁니다.<br>바로가 품목 = [바로가 품목 설정]에서 고른 상품 + 지금 엠즈 재고 목록에 없지만 이름에 '생지'가 들어간 상품(지난 상품 포함).</div>`;
    return bstage(head + kpis + guide + s1 + s2 + s3 + fac + `<div class="px-1">${note}</div>`);
  }

  function render() {
    const el = root(); if (!el) return;
    if (repChart) { try { repChart.destroy(); } catch (e) {} repChart = null; } pendingReport = null;
    const dbOk = !!getUrl() && loaded, dbCls = !getUrl() ? 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100' : dbOk ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100' : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100';
    const bar = `<div class="w-full bg-stone-100/90 border-b border-stone-200 no-print"><div class="max-w-[1600px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-1.5">${tabBtn('DASH', 'layout-dashboard', '1. 대시보드')}${tabBtn('ORDER', 'clipboard-list', '2. 발주 우선순위')}${tabBtn('EXPIRY', 'calendar-days', '3. 유통기한 임박')}${tabBtn('RETURN', 'rotate-ccw', '4. 반품 현황')}${tabBtn('REPORT', 'bar-chart-3', '5. 운영 보고서')}${tabBtn('SALES', 'coins', '6. 제품 판매 현황')}</div>
        <div class="flex items-center gap-1.5 ml-auto">
          <button type="button" onclick="MsStock.openDbModal()" title="DB 주소 설정" class="flex items-center gap-1.5 px-3 py-1.5 h-9 rounded-xl text-xs font-bold border transition cursor-pointer ${dbCls}"><span class="w-2 h-2 rounded-full ${!getUrl() ? 'bg-amber-500' : dbOk ? 'bg-emerald-500' : 'bg-stone-400'}"></span><span id="mssStatusText">${esc(statusText)}</span><i data-lucide="settings" class="w-3.5 h-3.5 ml-0.5 opacity-75"></i></button>
          <button type="button" onclick="MsStock.pickFile()" title="엠즈에서 읽어 만든 JSON 파일로 DB를 바꿉니다 (보통은 Claude가 자동으로 저장)" class="${BTN}"><i data-lucide="file-up" class="w-3.5 h-3.5"></i><span>자료 가져오기</span></button>
          <button type="button" onclick="MsStock.pull(true)" title="DB에서 다시 불러오기" class="flex items-center justify-center w-9 h-9 rounded-xl border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 transition cursor-pointer"><i data-lucide="refresh-cw" class="w-4 h-4"></i></button>
        </div></div></div>`;
    const shell = (inner) => { el.innerHTML = `<div class="w-full">${bar}<div class="max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-4 flex flex-col gap-3">${inner}</div></div><div id="mssModal"></div>`; if (window.lucide) lucide.createIcons(); if (pendingReport) { const g = pendingReport; pendingReport = null; drawReport(g); } };
    if (!getUrl() && !(previewOnly && data)) { shell(`<div class="${card} text-sm text-stone-600"><b>엠즈 재고 DB가 아직 연결되지 않았습니다.</b> 구글 시트에 <span class="font-mono">7_ms_stock.gs</span>를 배포한 뒤 오른쪽 위 DB 버튼에 웹 앱 주소를 넣어 주세요.</div>`); return; }
    if (!data) { shell(`<div class="${card} text-sm text-stone-600">${loading ? '불러오는 중입니다...' : loaded ? '<b>저장된 엠즈 재고 자료가 없습니다.</b> 엠즈 e플랫폼에 로그인한 뒤 Claude에게 "엠즈 재고 갱신해줘"라고 요청하면 자료를 읽어 저장합니다.' : 'DB를 불러오지 못했습니다. 오른쪽 위 새로고침 버튼을 눌러 주세요.'}</div>`); return; }
    const C = compute(), d = data;
    const urgent = C.items.filter((it) => it.grade === '긴급 발주').length, prio = C.items.filter((it) => it.grade === '우선 발주').length, rec = C.items.filter((it) => it.grade === '발주 권장').length;
    const exp30 = new Set(C.lots.filter((l) => l.left <= 30).map((l) => l.code)).size, unsold = new Set(C.lots.filter((l) => l.unsold > 0.01).map((l) => l.code)).size;
    const retAmt = C.returns.reduce((a, r) => a + (Number(r[C.O.total]) || 0), 0);
    const ageDays = Math.round((dateOf(ymd(new Date())) - C.asOfDate) / dayMs);
    const md = (t) => String(t || '').slice(5).replace('-', '/');
    const monthsTxt = C.months.map((m) => Number(m.slice(5)) + '월').join('·');
    const basis = `<div class="bg-white rounded-xl border border-stone-200/70 px-4 py-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">${infoChip('자료 기준', esc(d.asOf))}${ageDays > 0 ? infoChip('경과', ageDays + '일 전 자료', true) : ''}${infoChip('주문 조회', `${esc(md((d.period || {}).from))} ~ ${esc(md((d.period || {}).to))}`)}${C.fac.ready ? infoChip('공장 재고', esc(md(C.fac.baseDate)) + ' 실사 반영') : infoChip('공장 재고', '미반영', true)}${infoChip('표시', C.useOwn ? `바로가 품목 ${C.stockShown}/${C.stockAll}` : `전체 ${C.stockAll}품목`)}${C.useOwn && C.ownGuess ? infoChip('추정', C.ownGuess + '개', true) : ''}</div>
          <div class="flex flex-wrap items-center gap-1.5"><button type="button" onclick="MsStock.toggleOwn()" title="바로가 품목만 / 엠즈 위탁 전체 품목 전환" class="flex items-center gap-1.5 px-3.5 h-9 rounded-xl text-xs font-extrabold bg-amber-600 hover:bg-amber-700 text-white shadow-xs transition cursor-pointer whitespace-nowrap"><i data-lucide="layers" class="w-3.5 h-3.5"></i>${C.useOwn ? '전체 품목 보기' : '바로가 품목만 보기'}</button><button type="button" onclick="MsStock.openOwnModal()" class="${BTN}"><i data-lucide="settings" class="w-3.5 h-3.5"></i><span>바로가 품목 설정</span></button></div>
        </div>
        <details class="mt-2"><summary class="text-xs font-bold text-stone-500 cursor-pointer hover:text-stone-800 select-none">계산 기준 보기</summary>
          <ul class="mt-1.5 text-xs text-stone-600 leading-relaxed list-disc pl-5 space-y-0.5">
            <li><b>일평균 출고</b> = 위탁상품 수불부(${monthsTxt}, ${C.days}일)의 순출고 ÷ 일수</li>
            <li><b>회전일</b> = 가용 합계(엠즈 재고 + 공장 재고) ÷ 일평균 출고</li>
            <li><b>조치</b> = 회전일 7일 이하 긴급 발주 / 14일 이하 우선 발주 / 30일 이하 발주 권장</li>
            <li><b>공장 재고</b> = ${C.fac.ready ? `생산 재고 현재고 (${esc(C.fac.baseDate)} 실사 기준)` : `<span class="text-amber-800 font-bold">미반영 — ${esc(C.fac.why)}</span>`}</li>
            <li><b>주문 조회 기간</b> = ${esc((d.period || {}).from || '')} ~ ${esc((d.period || {}).to || '')}${C.useOwn ? ` · 바로가 품목만 (주문 ${num(C.ordersShown, 0)}/${num(C.ordersAll, 0)}줄)` : ''}</li>
            <li><b>생산 금지 권장</b> = 엠즈 재고를 유통기한 빠른 순으로 쌓았을 때 (누적 재고 − 일평균 출고 × 남은 일수)가 0보다 큰 품목. 그 수량이 '기한 내 못 파는 수량'. 공장 재고와 유통기한이 없는 재고는 계산에서 제외</li>
          </ul></details></div>`;
    const sec = (title, sub, body, more) => `<div class="${card}"><div class="flex items-center justify-between gap-2 mb-2.5"><h3 class="text-base font-extrabold text-stone-900">${title}${sub ? ` <span class="text-xs font-bold text-stone-500">(${sub})</span>` : ''}</h3>${more ? `<button type="button" onclick="MsStock.setView('${more}')" class="${BTN} !h-8">전체 보기 →</button>` : ''}</div>${body}</div>`;
    let body = '';
    const crumb = (t) => `엠즈 재고 · ${t} · 자료 기준 ${esc(d.asOf)}`, noStock = C.items.filter((it) => it.rot == null && it.qty > 0), stopN = noProduceList(C).length;
    const heroOrder = (span) => bhero(span, urgent + '개', '긴급 발주 (회전일 7일 이하)', pill(`우선 ${prio}개`, prio ? '#fdba74' : '') + pill(`권장 ${rec}개`), urgent ? '#fda4af' : '');
    if (view === 'DASH') body = bstage(bhead(crumb('1. 대시보드'), '대시보드', C.useOwn ? '바로가 품목' : '전체 품목') + bgrid(
          heroOrder('col-span-2 lg:col-span-4')
          + small('유통기한 30일 이내', exp30 + '개', '기한 지난 재고 포함', { span: 'col-span-1 lg:col-span-2', ink: exp30 ? '#be123c' : '' })
          + small('소진 어려움', unsold + '개', '기한 전 · 지금 출고 속도', { span: 'col-span-1 lg:col-span-2', ink: unsold ? '#6d28d9' : '' })
          + small('반품 금액', won(retAmt), `${C.returns.length}건 · 조회 기간 내`, { span: 'col-span-1 lg:col-span-2', ink: retAmt < 0 ? '#be123c' : '' })
          + small('재고 품목', C.stockShown + '개', `${C.useOwn ? `전체 ${C.stockAll}개 중 · ` : ''}발주 ${num(C.sales.length, 0)}줄 · 매장 ${C.byStore.length}점`, { span: 'col-span-1 lg:col-span-2' }))
        + bsec('발주 우선순위', '회전일 짧은 순 10개', orderTable(C, 10), 'ORDER')
        + bsec('생산 금지 권장', '유통기한 안에 못 파는 수량 많은 순 10개 · 지금 출고 속도 기준', noProduceTable(C, 10), 'EXPIRY')
        + bsec('유통기한 임박', '빠른 순 10개', expiryTable(C, 10), 'EXPIRY')
        + bsec('반품 현황', '금액 큰 순 10건', returnBlock(C, 10), 'RETURN'));
    else if (view === 'ORDER') body = bstage(bhead(crumb('2. 발주 우선순위'), '발주 우선순위', '회전일 짧은 순') + bgrid(
          heroOrder('col-span-2 lg:col-span-5')
          + small('우선 발주', prio + '개', '회전일 14일 이하', { span: 'col-span-1 lg:col-span-2', ink: prio ? '#b45309' : '' })
          + small('발주 권장', rec + '개', '회전일 30일 이하', { span: 'col-span-1 lg:col-span-2' })
          + small('출고가 없는 품목', noStock.length + '개', '재고는 있는데 조회한 달에 출고 없음', { span: 'col-span-2 lg:col-span-3' }))
        + bsec('발주 우선순위', '회전일 짧은 순 · 출고가 없는 품목 제외', orderTable(C))
        + bsec('출고가 없는 품목', '조회한 달 기준', tableWrap(`<th class="${th}">코드</th><th class="${th}">상품명</th><th class="${th} text-right">엠즈 재고</th>`, noStock.map((it) => `<tr><td class="${td} font-mono text-xs">${esc(it.code)}</td><td class="${td} font-bold">${esc(it.name)}</td><td class="${tdr}">${num(it.qty)} <span class="text-xs text-stone-400">${esc(it.unit)}</span></td></tr>`).join(''), '해당 품목이 없습니다.', 3)));
    else if (view === 'EXPIRY') body = bstage(bhead(crumb('3. 유통기한 임박'), '유통기한 임박', '생산 금지 권장 포함') + bgrid(
          bhero('col-span-2 lg:col-span-5', exp30 + '개', '유통기한 30일 이내 품목', pill('기한 지난 재고 포함'), exp30 ? '#fda4af' : '')
          + small('소진 어려움', unsold + '개', '기한 전 · 지금 출고 속도 기준', { span: 'col-span-1 lg:col-span-3', ink: unsold ? '#6d28d9' : '' })
          + small('생산 금지 권장', stopN + '개', '기한 안에 못 파는 수량이 있는 품목', { span: 'col-span-1 lg:col-span-4', ink: stopN ? '#6d28d9' : '' }))
        + bsec('생산 금지 권장', '유통기한 안에 못 파는 수량 많은 순 · 지금 출고 속도 기준 · 공장 재고는 유통기한 자료가 없어 계산에서 제외', noProduceTable(C))
        + bsec('유통기한 임박', '100일 이내 또는 기한 전 소진이 어려운 재고 · 보라색 = 소진 불가 예상', expiryTable(C)));
    else if (view === 'RETURN') body = returnBento(C);
    else if (view === 'REPORT') body = reportBody(C, sec);
    else if (view === 'SALES') body = salesBody(C, sec);
    shell(basis + body);
  }
  let mounted = false;
  // 생산일지 입력 창에 보여 줄 참고 자료: 발주 우선순위 상위(생산 추천)와 생산 금지 권장 상위. 항상 바로가 품목만.
  //  erp = 엠즈 입고의 '레시피 품목코드' 연결(없으면 '')
  function planHints(n) {
    const out = { loaded: !!loaded, loading: !!loading, hasData: !!data, asOf: data ? data.asOf : '', order: [], stop: [] };
    if (!data) return out;
    const prev = ownOnly; let C; ownOnly = true;
    try { C = compute(); } catch (e) { ownOnly = prev; out.error = e.message; return out; } ownOnly = prev;
    const feed = typeof window.barogaMsStockFeed === 'function' ? window.barogaMsStockFeed() : { links: {} }, links = feed.links || {}, lim = n || 5;
    const erpOf = (c) => (links[String(c)] !== undefined && links[String(c)] !== null ? String(links[String(c)]) : '');
    const stopAll = noProduceList(C), stopCodes = new Set(stopAll.map((x) => String(x.code))); // 생산 금지 권장에 있는 품목은 생산 추천에서 뺌(같은 품목이 양쪽에 나오지 않게)
    out.order = C.items.filter((it) => it.rot != null && !stopCodes.has(String(it.code))).sort((a, b) => a.rot - b.rot || b.short30 - a.short30).slice(0, lim).map((it) => ({ code: it.code, erp: erpOf(it.code), name: it.name, unit: it.unit, total: it.total, avg: it.avg, rot: it.rot, grade: it.grade }));
    out.stop = stopAll.slice(0, lim).map((x) => ({ code: x.code, erp: erpOf(x.code), name: x.name, unit: x.unit, qty: x.lotQty, unsold: x.unsold, ratio: x.ratio }));
    return out;
  }
  // 엠즈 재고 탭을 열지 않았어도 자료를 한 번 불러옴 (불러온 뒤 cb)
  function ensureLoaded(cb) { if (loaded || loading || !getUrl()) return false; pull(false).then(() => { try { if (cb) cb(); } catch (e) {} }); return true; }
  function mount() { render(); if (!mounted) { mounted = true; pull(false); } }
  window.mountMsStockApp = mount;
  window.MsStock = { mount, pull, planHints, ensureLoaded, pickFile, importSnapshot, preview, openDbModal, saveDbUrl, closeModal, setView: (v) => { view = v; render(); }, setReport: (m) => { repMode = m === 'M' ? 'M' : 'W'; render(); }, setReportKey: (v) => { repKey[repMode] = String(v); render(); }, toggleRep: (k) => { repOpen[k] = !repOpen[k]; render(); }, openSalesLink, saveSalesLink, setSalesGuide: (v) => { salGuide = !!v; }, setSales: (y, m) => { salY = String(y); salM = /^(0[1-9]|1[0-2])$/.test(String(m)) ? String(m) : ''; render(); }, importHistory, packMonth, toggleOwn: () => { ownOnly = !ownOnly; render(); }, openOwnModal, saveOwn, _debug: () => ({ data, dbRevision, loaded, computed: data ? compute() : null }) };
})();
