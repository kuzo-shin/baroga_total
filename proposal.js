// [VERSION: proposal.js v1.4 - 2026-12-23 대표 승인: 대표 계정에 초록 [승인완료], 목록·문서에 승인 표시 / proposal.js v1.3 - 2026-12-23 단추 이름: 제안서 작성 · 신제품 출시 양식 작성 / v1.2 - 2026-12-23 양식 문서의 표지에 제목 / v1.1 - 2026-12-23 신제품 출시 양식(proposal_form.js)과 결재(승인·반려) / v1.0 - 2026-12-22 신규: 제안서·기획서 메뉴 — 운영팀 ERP(gontran_operations public/proposal.js v1.8)와 같은 화면·사용법을 바로가 디자인으로 옮김 (사용자 요청 2026-12-22)]
// ============================================================================
// 바로가 공장 통합 관리 시스템 - 제안서·기획서 (proposal.js)
//  - 올리기: 메뉴 권한이 '수정'인 사람. 고치기·지우기: 올린 사람과 관리자. '조회' 계정은 보기·확인·코멘트만
//  - 확인 동의: 누르면 시각이 남고 본인이 취소할 수 있음. 확인한 뒤 파일이 바뀌면 다시 확인할 수 있음
//  - 코멘트: 쓴 사람이 고치면 이전 내용이 시각과 함께 남음
//  - 사진·PDF 는 화면 안에서 보고, 워드·엑셀·파워포인트·한글 등은 내려받아서 봄(브라우저가 화면에 띄우지 못함)
//  - 확인 대상 = 관리자 + [권한 관리]에 등록된 계정. 이 메뉴를 '숨김'으로 둔 계정은 대상에서 빠짐
//  - DB: Cloudflare Worker(cloud/src/proposal.js) — 글은 D1, 파일은 R2. 새 주소에서만 쓸 수 있음
// ============================================================================
(function () {
  'use strict';
  const CSS = `
.ppx { --ink:#1c1917; --ink2:#57534e; --line:#f5f5f4; --line2:#e7e5e4; --fill:#f5f5f4; --fill2:#fafaf9; --gc-yellow-soft:#fffbeb; --gc-black:#1c1917; --green:#047857; --rose:#be123c; --rose-bg:#fff1f2; --pf-ac:#fbbf24; --pf-acs:#fff7e0; --pf-top:128px; color: var(--ink); }
.ppx .hidden { display: none; } .ppx .sub { font-size: 12px; color: #78716c; font-weight: 400; } .ppx .grow { flex: 1; } .ppx .nw { white-space: nowrap; }
.ppx h2 { font-size: 18px; font-weight: 800; } .ppx h3 { font-weight: 800; }
.ppx .card { background: #fff; border: 1px solid var(--line2); border-radius: 16px; padding: 16px; box-shadow: 0 1px 2px rgba(0,0,0,.04); }
.ppx .bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; }
.ppx .btn { display: inline-flex; align-items: center; justify-content: center; min-height: 36px; padding: 0 14px; border-radius: 12px; border: 1px solid #d6d3d1; background: #fff; color: #44403c; font-size: 13px; font-weight: 700; cursor: pointer; white-space: nowrap; text-decoration: none; }
.ppx .btn:hover { background: #fafaf9; } .ppx .btn:disabled { opacity: .5; cursor: wait; } .ppx .btn:focus-visible { outline: 2px solid #d97706; outline-offset: 2px; }
.ppx .btn.sm { min-height: 32px; padding: 0 10px; font-size: 12px; border-radius: 10px; }
.ppx .btn.pri { background: #1c1917; border-color: #1c1917; color: #fff; font-weight: 800; } .ppx .btn.pri:hover { background: #292524; }
.ppx .btn.save { background: #059669; border-color: #059669; color: #fff; font-weight: 800; } .ppx .btn.save:hover { background: #047857; }
.ppx .tbl-wrap { overflow-x: auto; border: 1px solid var(--line2); border-radius: 12px; } .ppx table.t { width: 100%; border-collapse: collapse; }
.ppx table.t th { background: #f5f5f4; color: #57534e; font-weight: 800; white-space: nowrap; border-bottom: 1px solid var(--line2); } .ppx table.t td { border-top: 1px solid var(--line); vertical-align: middle; } .ppx table.t tr:first-child td { border-top: 0; }
.ppx tr.click { cursor: pointer; } .ppx tr.click:hover td { background: #fffbeb; } .ppx tr.click:focus-visible { outline: 2px solid #d97706; outline-offset: -2px; }
.ppx .jchip { display: inline-block; white-space: nowrap; padding: 2px 8px; border-radius: 8px; font-size: 12px; font-weight: 700; border: 1px solid var(--line2); background: var(--fill); color: var(--ink2); }
.ppx .jchip.ok { background: #ecfdf5; color: #065f46; border-color: #a7f3d0; } .ppx .jchip.bad { background: #fff1f2; color: #9f1239; border-color: #fecdd3; } .ppx .jchip.warn { background: #fffbeb; color: #78350f; border-color: #fde68a; }
.ppx .jempty { padding: 48px 16px; text-align: center; font-size: 14px; color: #78716c; }
.ppx .field { margin-bottom: 14px; } .ppx .field > label { display: block; font-size: 12px; font-weight: 800; color: #57534e; margin-bottom: 5px; } .ppx .field input[type=text] { width: 100%; height: 40px; border: 1px solid #d6d3d1; border-radius: 8px; padding: 0 12px; font-size: 14px; }
.ppx .field input[type=text]:focus, .ppx textarea:focus { outline: none; border-color: #f59e0b; }
.ppx .seg { display: inline-flex; padding: 3px; border-radius: 12px; background: #f5f5f4; border: 1px solid var(--line2); } .ppx .seg button { padding: 6px 14px; border-radius: 9px; font-size: 13px; font-weight: 700; color: #57534e; cursor: pointer; } .ppx .seg button.on { background: #d97706; color: #fff; }
.ppx .pp-ck input { accent-color: #d97706; width: 16px; height: 16px; }
.pp-back { position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; padding: 8px; background: rgba(12,10,9,.6); overflow-y: auto; } .pp-modal { background: #fff; border-radius: 16px; width: 100%; max-width: 640px; max-height: calc(100vh - 16px); overflow-y: auto; padding: 18px 20px; box-shadow: 0 25px 50px -12px rgba(0,0,0,.35); } .pp-modal > h3 { font-size: 16px; margin: 0 0 14px; }
.pp-t th, .pp-t td { text-align: center; vertical-align: middle; } .pp-t .l { text-align: left; }
.pp-todo { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; background: var(--gc-yellow-soft); border-radius: 10px; padding: 10px 12px; margin-bottom: 12px; }
.pp-title { min-width: 0; } .pp-note { background: #fffbeb; border-radius: 12px; padding: 14px 18px; margin-bottom: 14px; font-size: 16px; line-height: 1.65; color: var(--ink); }
.pp-grid { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 12px; align-items: start; }
.pp-doc { min-width: 0; } .pp-files { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 6px; }
.pp-files button { all: unset; box-sizing: border-box; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; max-width: 240px; padding: 6px 10px; border: 1px solid var(--line2); border-radius: 8px; background: #fff; font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 0 0 auto; min-height: 32px; }
.pp-files button.on { background: var(--gc-black); color: #fff; border-color: var(--gc-black); } .pp-files button:focus-visible { outline: 2px solid var(--gc-black); outline-offset: 2px; }
.pp-files i, .pp-flist i { font-style: normal; font-size: 12px; font-weight: 700; padding: 1px 6px; border-radius: 5px; background: var(--fill); color: var(--ink2); flex: 0 0 auto; } .pp-files button.on i { background: rgba(255,255,255,.2); color: #fff; }
.pp-fbar { display: flex; align-items: center; gap: 6px; margin: 4px 0 8px; } .pp-fbar .grow, .pp-row .grow, .pp-cm-h .grow { flex: 1; } .pp-fbar .sub { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp-pdf { width: 100%; height: max(560px, calc(100vh - 150px)); border: 1px solid var(--line2); border-radius: 10px; background: #fff; } .pp-pdfnote { display: none; margin-top: 6px; }
.pp-img { border: 1px solid var(--line2); border-radius: 10px; background: var(--fill2); text-align: center; overflow: auto; max-height: max(560px, calc(100vh - 150px)); } .pp-img img { max-width: 100%; height: auto; display: block; margin: 0 auto; }
.pp-empty { border: 1px dashed var(--line2); border-radius: 10px; padding: 36px 16px; text-align: center; color: var(--ink2); }
.pp-side { display: grid; gap: 12px; position: sticky; top: 12px; max-height: calc(100vh - 24px); overflow-y: auto; }
.pp-box { background: var(--fill2); border-radius: 12px; padding: 12px; } .pp-box h3 { margin: 0 0 8px; font-size: 14px; }
.pp-ackbtn { width: 100%; min-height: 44px; margin-bottom: 6px; } .pp-acked { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; background: #ecfdf5; color: var(--green); border-radius: 10px; padding: 10px 12px; } .pp-acked .sub { color: inherit; } .pp-acked .btn { margin-left: auto; min-height: 32px; padding: 4px 12px; }
.pp-names { list-style: none; margin: 10px 0 0; padding: 0; background: #fff; border-radius: 10px; border: 1px solid var(--line2); } .pp-names li { display: flex; justify-content: space-between; gap: 8px; padding: 6px 10px; font-size: 13px; border-top: 1px solid var(--line); } .pp-names li:first-child { border-top: 0; }
.ppx .btn.pp-apbtn { width: 100%; min-height: 48px; margin-bottom: 6px; background: #1f7a35; border-color: #1f7a35; color: #fff; font-size: 16px; font-weight: 800; } .ppx .btn.pp-apbtn:hover { background: #186129; color: #fff; }
.pp-ceo { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line2); font-size: 13px; } .pp-ceo select { min-height: 36px; max-width: 100%; border: 1px solid var(--line2); border-radius: 10px; padding: 0 10px; font: inherit; background: #fff; }
.pp-pend { margin-top: 10px; font-size: 13px; } .pp-pend > div { margin-top: 6px; display: flex; flex-wrap: wrap; gap: 4px; } .pp-chip { display: inline-block; padding: 2px 8px; border-radius: 6px; background: #fff; border: 1px solid var(--line2); font-size: 12.5px; }
.pp-cms { list-style: none; margin: 0 0 10px; padding: 0; display: grid; gap: 8px; } .pp-cm { background: #fff; border: 1px solid var(--line2); border-radius: 10px; padding: 8px 10px; } .pp-cm.gone { background: transparent; border-style: dashed; }
.pp-cm-h { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px; font-size: 13px; } .pp-cm-t { margin-top: 4px; font-size: 13.5px; line-height: 1.6; word-break: break-word; }
.pp-link { all: unset; cursor: pointer; font-size: 12px; color: var(--ink2); text-decoration: underline; text-underline-offset: 2px; padding: 2px 0; } .pp-link:hover { color: var(--ink); } .pp-link:focus-visible { outline: 2px solid var(--gc-black); outline-offset: 2px; }
.pp-hist { list-style: none; margin: 8px 0 0; padding: 8px 10px; background: var(--fill2); border-radius: 8px; display: grid; gap: 8px; font-size: 13px; line-height: 1.55; color: var(--ink2); } .pp-hist li > div { margin-top: 2px; word-break: break-word; }
.pp-ta { width: 100%; box-sizing: border-box; border: 1px solid var(--line2); border-radius: 10px; padding: 8px 10px; font: inherit; font-size: 14px; line-height: 1.5; resize: vertical; background: #fff; }
.pp-row { display: flex; align-items: center; gap: 6px; margin-top: 6px; }
.pp-flist { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 4px; } .pp-flist li { display: flex; align-items: center; gap: 8px; font-size: 13px; } .pp-flist li span:nth-child(2) { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp-pick { margin-top: 8px; display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 4px 10px; max-height: 220px; overflow-y: auto; } .pp-ck { display: flex; align-items: center; gap: 6px; font-size: 13.5px; min-height: 30px; cursor: pointer; }
@media (max-width: 980px) { .pp-grid { grid-template-columns: minmax(0, 1fr); } .pp-side { position: static; max-height: none; } .pp-pdf { height: 62vh; } .pp-pdfnote { display: block; } }
.ppx .btn.pp-danger { background: var(--rose-bg); color: var(--rose); border-color: var(--rose-bg); } .ppx .btn.pp-danger:hover { background: var(--rose); color: #fff; border-color: var(--rose); }
.pp-steps { list-style: none; margin: 0 0 12px; padding: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; font-size: 13px; color: var(--ink2); }
.pp-steps li { display: inline-flex; align-items: center; gap: 6px; } .pp-steps b { display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px; border-radius: 50%; background: var(--gc-black); color: #fff; font-size: 12px; }
.pp-steps li.done { color: var(--green); } .pp-steps li.done b { background: var(--green); } .pp-steps li.off { opacity: .5; }
.pp-steps li.go { display: none; margin-left: auto; } .pp-steps li.go .pp-link { color: var(--ink); font-weight: 700; font-size: 13px; }
@media (max-width: 980px) { .pp-steps li.go { display: inline-flex; } .pp-side { scroll-margin-top: 70px; } }
.pp-box { padding: 10px; } .pp-names li { padding: 6px 8px; } .pp-cm { padding: 8px; }
.pp-t th { font-size: 13.5px; padding-top: 10px; padding-bottom: 10px; } .pp-t td { font-size: 15px; padding-top: 12px; padding-bottom: 12px; } .pp-t .jchip { font-size: 13px; }
.pp-tt { display: block; font-size: 17px; line-height: 1.35; word-break: keep-all; }
.pp-fchip { display: inline-block; margin-top: 5px; padding: 1px 8px; border: 1px solid var(--line2); border-radius: 6px; background: #fff; font-size: 12.5px; color: var(--ink2); white-space: nowrap; }
.ppx table.pp-t th, .ppx table.pp-t td { text-align: center; } .ppx table.pp-t th { font-size: 13.5px; padding: 10px 8px; } .ppx table.pp-t td { font-size: 15px; padding: 12px 8px; } 
.pp-cm-h { flex-wrap: wrap; } .pp-cm-h > b, .pp-cm-h > .sub, .pp-cm-h > .pp-link { white-space: nowrap; flex: 0 0 auto; }
.pp-side { overflow-x: hidden; } .pp-box { min-width: 0; } .pp-box > * { max-width: 100%; } .pp-names li > span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp-cards { display: none; list-style: none; margin: 0; padding: 0; gap: 10px; }
.pp-card { all: unset; box-sizing: border-box; display: grid; gap: 8px; width: 100%; padding: 12px; border: 1px solid var(--line2); border-radius: 12px; background: #fff; cursor: pointer; } .pp-card:focus-visible { outline: 2px solid var(--gc-black); outline-offset: 2px; }
.pp-card-h { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; } .pp-card-h .pp-tt { text-align: left; font-size: 16px; min-width: 0; } .pp-card-h .jchip { flex: 0 0 auto; }
.pp-card-m { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; } .pp-card-m .pp-fchip { margin-top: 0; }
.pp-card-f { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 13px; color: var(--ink2); padding-top: 8px; border-top: 1px solid var(--line); }
@media (max-width: 700px) {
  .pp-cards { display: grid; } .pp-wide { display: none; }
  .pp-one > .bar { gap: 6px; } .pp-one > .bar .pp-title { order: 3; flex: 1 0 100%; } .ppx .pp-one > .bar h2 { font-size: 17px; line-height: 1.35; word-break: keep-all; }
  .pp-steps { gap: 6px 10px; font-size: 12.5px; } .pp-steps li.go { margin-left: 0; flex: 1 0 100%; }
  .pp-files button { max-width: 200px; min-height: 40px; } .pp-fbar .btn.sm { min-height: 36px; padding: 6px 10px; display: inline-flex; align-items: center; }
  .pp-pdf { height: 70vh; } .pp-link { padding: 6px 2px; } .pp-ta { font-size: 16px; }
  .pp-pick { grid-template-columns: repeat(2, minmax(0, 1fr)); max-height: 180px; } .pp-ck { min-height: 40px; }
  #ppPick { min-height: 44px; width: 100%; } .pp-flist li { flex-wrap: wrap; } .pp-flist li span:nth-child(2) { flex: 1 0 60%; }
}
.pp-ttrow { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 8px; } .pp-ttrow .pp-tt { display: inline; } .pp-ttrow .pp-fchip { margin-top: 0; }
.ppx table.pp-t td:first-child { text-align: left; } .ppx table.pp-t td:first-child .pp-ttrow { justify-content: flex-start; }
.pp-names li { display: flex; align-items: center; justify-content: space-between; gap: 8px; } .pp-names li > span { line-height: 1.3; }
`;
  const OLD = /(^|\.)github\.io$/i.test(location.hostname) || location.protocol === 'file:'; // 옛 주소에는 서버가 없음
  let modalDirty = false;
  // ---------- 바로가 화면 틀에 맞춘 도구 ----------
  const A = {
    esc: (v) => String(v ?? '').replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x])),
    toast: (m, bad) => (typeof window.showToast === 'function' ? window.showToast(m, bad ? 'error' : 'success') : alert(m)),
    showErr: (e) => A.toast(e && e.message ? e.message : String(e), true),
    async api(path, opt) {
      const o = opt || {}, res = await fetch(path, { method: o.method || 'GET', credentials: 'same-origin', headers: o.body ? { 'Content-Type': 'application/json' } : {}, body: o.body ? JSON.stringify(o.body) : undefined });
      let j = null; try { j = await res.json(); } catch (e) { /* 응답이 JSON 이 아님(로그인 만료 등) */ }
      if (!res.ok || !j || j.ok === false) throw new Error((j && j.error) || `서버 응답 오류 (HTTP ${res.status}). 새로고침 후 다시 해 주세요`);
      if (j.level) { P.admin = !!j.admin; P.canWrite = j.level === 'edit'; }
      return j;
    },
    isAdmin: () => P.admin,
    openModal(html) { modalDirty = false; const h = document.getElementById('ppModal'); h.innerHTML = `<div class="pp-back"><div class="pp-modal" id="ppBox" role="dialog" aria-modal="true">${html}</div></div>`; h.oninput = () => { modalDirty = true; }; h.onchange = h.oninput; },
    closeModal() { modalDirty = false; const h = document.getElementById('ppModal'); if (h) h.innerHTML = ''; },
  };
  // 원가·배합 가져오기: 제품단가와 레시피 화면이 들고 있는 지금 값(DB 를 불러온 뒤에만). 저장하지 않은 수정이 화면에 있으면 그 값이 보임
  const erpSource = {
    rows() { try { const b = window.barogaProductPriceBridge; return (b && b.getCostSheet && b.getCostSheet()) || []; } catch (e) { return []; } },
    list() { return this.rows().map((r) => ({ code: r.code, name: r.name })); },
    cost(code) { const r = this.rows().find((x) => x.code === code); if (!r) return null; const d = new Date(Date.now() + 9 * 3600000).toISOString(); return Object.assign({}, r, { at: `${d.slice(0, 10)} ${d.slice(11, 16)}` }); },
    mix(code) { try { return window.barogaRecipeMix(code); } catch (e) { return null; } },
  };
  const P = { me: '', rows: [], staff: [], files: true, limit: { files: 20, mb: 30 }, id: null, one: null, fid: null, edit: null, hist: {}, app: null, canWrite: true, admin: false };
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => A.esc(s);
  const DOC_EXT = { pdf: 'application/pdf', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', xls: 'application/vnd.ms-excel', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', doc: 'application/msword', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', ppt: 'application/vnd.ms-powerpoint', hwp: 'application/x-hwp', hwpx: 'application/vnd.hancom.hwpx', txt: 'text/plain', csv: 'text/csv' };
  const IMG_EXT = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
  const ACCEPT = Object.keys(DOC_EXT).concat(Object.keys(IMG_EXT)).map((x) => '.' + x).join(',');
  const extOf = (n) => ((String(n || '').match(/\.([A-Za-z0-9]{1,5})$/) || [])[1] || '').toLowerCase();
  const KIND = { pdf: 'PDF', xlsx: '엑셀', xls: '엑셀', docx: '워드', doc: '워드', pptx: '파워포인트', ppt: '파워포인트', hwp: '한글', hwpx: '한글', txt: '텍스트', csv: 'CSV', jpg: '사진', jpeg: '사진', png: '사진', webp: '사진' };
  const kindOf = (f) => KIND[extOf(f.name)] || '파일';
  const inlineOk = (f) => f.type === 'application/pdf' || /^image\//.test(f.type || '');
  const size = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + 'MB' : Math.max(1, Math.round(b / 1024)) + 'KB');
  const when = (s) => String(s || '').slice(0, 16); // 'YYYY-MM-DD HH:MM'
  const fileUrl = (f, dl) => `/api/proposals/files/${f.id}${dl ? '?dl=1' : ''}`;
  const nl = (s) => esc(s).replace(/\n/g, '<br>');
  const targetLabel = (t) => (t === 'all' ? '전체' : `${t.length}명`);

  async function render(app) {
    P.app = app;
    if (P.id != null) return openOne(P.id);
    const j = await A.api('/api/proposals'); P.rows = j.rows; P.staff = j.staff; P.files = j.files; P.limit = j.limit; P.me = j.me; P.ceo = j.ceo || {};
    paintList();
  }

  // ---------- 목록 ----------
  const SIGN = '<span class="jchip bad">결재 필요</span>';
  const formChip = (r) => (r.form ? `<span class="pp-fchip">신제품 출시</span>${window.ProposalForm.chip(r.form.state)}` : '');
  // 대표 승인 표시. 대표에게는 아직 승인하지 않은 것도 보여 줌
  const apChip = (r) => (r.ap ? (r.ap.stale ? '<span class="jchip warn">승인 후 내용이 바뀜</span>' : '<span class="jchip ok">대표 승인</span>') : P.ceo.me ? '<span class="jchip bad">승인 필요</span>' : '');
  const ceoBox = () => (P.ceo.can ? `<div class="pp-ceo"><label for="ppCeo"><b>대표 계정</b></label><select id="ppCeo"><option value="">지정 안 함</option>${P.staff.map((x) => `<option value="${esc(x.email)}"${x.email === P.ceo.email ? ' selected' : ''} data-noi18n>${esc(x.name)} (${esc(x.email)})</option>`).join('')}</select><button type="button" class="btn sm" id="ppCeoSave">저장</button><span class="sub adm-only">이 계정에는 모든 제안서에 [승인완료] 단추가 나옵니다. (관리자에게만 보이는 메시지입니다.)</span></div>` : '');
  function paintList() {
    const app = P.app, sign = P.rows.filter((r) => r.form && r.form.todo), todo = P.rows.filter((r) => !sign.includes(r) && r.me.target && (!r.me.at || r.me.stale));
    const row = (r) => { const st = r.form && r.form.todo ? SIGN : r.me.at ? (r.me.stale ? `<span class="jchip warn">${r.form ? '확인 후 내용이 바뀜' : '확인 후 파일이 바뀜'}</span>` : '<span class="jchip ok">확인함</span>') : r.me.target ? '<span class="jchip bad">확인 필요</span>' : '<span class="sub">대상 아님</span>';
      return `<tr class="click" data-id="${r.id}" tabindex="0"><td><span class="pp-ttrow"><b class="pp-tt">${esc(r.title)}</b>${apChip(r)}${formChip(r)}${r.files.length ? `<span class="pp-fchip">${esc([...new Set(r.files.map((f) => kindOf(f)))].join(' · '))} ${r.files.length}개</span>` : r.form ? '' : '<span class="sub">파일 없음</span>'}</span></td><td class="nw">${esc(r.by_name)}</td><td class="nw">${esc(when(r.created_at).slice(0, 10))}</td><td class="nw">${esc(targetLabel(r.target))}</td><td class="nw"><b>${r.done}</b> / ${r.need}명</td><td class="nw">${r.comments || '-'}</td><td class="nw">${st}</td></tr>`; };
    // 휴대폰: 표 대신 카드(누르면 열림)
    const stOf = (r) => (r.form && r.form.todo ? SIGN : r.me.at ? (r.me.stale ? `<span class="jchip warn">${r.form ? '확인 후 내용이 바뀜' : '확인 후 파일이 바뀜'}</span>` : '<span class="jchip ok">확인함</span>') : r.me.target ? '<span class="jchip bad">확인 필요</span>' : '<span class="sub">대상 아님</span>');
    const card = (r) => `<li><button type="button" class="pp-card" data-id="${r.id}"><span class="pp-card-h"><b class="pp-tt">${esc(r.title)}</b>${stOf(r)}</span><span class="pp-card-m">${apChip(r)}${formChip(r)}${r.files.length ? `<span class="pp-fchip">${esc([...new Set(r.files.map((f) => kindOf(f)))].join(' · '))} ${r.files.length}개</span>` : r.form ? '' : '<span class="sub">파일 없음</span>'}<span class="sub">${esc(r.by_name)} · ${esc(when(r.created_at).slice(0, 10))}</span></span><span class="pp-card-f"><span>확인 대상 ${esc(targetLabel(r.target))}</span><span>확인 <b>${r.done}</b> / ${r.need}명</span><span>코멘트 ${r.comments || 0}</span></span></button></li>`;
    app.innerHTML = `<div class="card">
      <div class="bar"><div><h2 style="margin:0">제안서·기획서</h2><div class="sub">제안서를 올리고, 확인 동의와 코멘트를 받습니다. 누가 확인했는지와 코멘트는 로그인한 모두가 봅니다.</div></div><span class="grow"></span>${P.canWrite ? '<button class="btn" id="ppNewForm">신제품 출시 양식 작성</button><button class="btn pri" id="ppNew">제안서 작성</button>' : ''}</div>
      ${(() => { const l = P.ceo.me ? P.rows.filter((r) => !r.ap || r.ap.stale) : []; return l.length ? `<div class="pp-todo"><b>승인할 제안서 ${l.length}건</b><span class="sub">${esc(l.slice(0, 3).map((r) => r.title).join(' · '))}${l.length > 3 ? ' 외' : ''}</span></div>` : ''; })()}
      ${sign.length ? `<div class="pp-todo"><b>내가 결재할 문서 ${sign.length}건</b><span class="sub">${esc(sign.slice(0, 3).map((r) => r.title).join(' · '))}${sign.length > 3 ? ' 외' : ''}</span></div>` : ''}
      ${todo.length ? `<div class="pp-todo"><b>내가 확인할 제안서 ${todo.length}건</b><span class="sub">${esc(todo.slice(0, 3).map((r) => r.title).join(' · '))}${todo.length > 3 ? ' 외' : ''}</span></div>` : ''}
      ${P.rows.length ? `<ul class="pp-cards">${P.rows.map(card).join('')}</ul><div class="tbl-wrap pp-wide"><table class="t pp-t"><thead><tr><th>제목</th><th>올린 사람</th><th>올린 날</th><th>확인 대상</th><th>확인</th><th>코멘트</th><th>내 상태</th></tr></thead><tbody>${P.rows.map(row).join('')}</tbody></table></div>` : '<div class="jempty">아직 올린 제안서가 없습니다.</div>'}
      ${ceoBox()}
    </div>`;
    if ($('#ppCeoSave', app)) $('#ppCeoSave', app).onclick = async () => { try { await A.api('/api/proposals/ceo', { method: 'PUT', body: { email: $('#ppCeo', app).value } }); A.toast('대표 계정을 저장했습니다'); render(app).catch(A.showErr); } catch (e) { A.toast(e.message, true); } };
    if ($('#ppNew', app)) $('#ppNew', app).onclick = () => editModal(null);
    if ($('#ppNewForm', app)) $('#ppNewForm', app).onclick = () => editForm(null);
    $$('.pp-card', app).forEach((b) => b.addEventListener('click', () => openOne(Number(b.dataset.id)).catch(A.showErr)));
    $$('tr[data-id]', app).forEach((tr) => { const go = () => openOne(Number(tr.dataset.id)).catch(A.showErr); tr.addEventListener('click', go); tr.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); }); });
  }

  // 대표 승인 칸: 대표에게는 초록 [승인완료], 다른 사람에게는 승인 여부
  function apBox(j) {
    const a = j.ap, ok = a && !a.stale, st = a && a.stale ? `<div class="sub">${esc(when(a.at))}에 승인한 뒤 내용이 바뀌었습니다.</div>` : '';
    if (ok) return `<div class="pp-box"><h3>대표 승인</h3><div class="pp-acked"><b>승인완료</b><span class="sub">${esc(when(a.at))}</span><span class="grow"></span>${j.ceo ? '<button type="button" class="btn sm" id="ppUnap">취소</button>' : ''}</div></div>`;
    if (j.ceo) return `<div class="pp-box"><h3>대표 승인</h3><button type="button" class="btn pp-apbtn" id="ppAp">승인완료</button>${st || '<div class="sub">누르면 승인한 시각이 남고 모두에게 보입니다.</div>'}</div>`;
    return `<div class="pp-box"><h3>대표 승인 <span class="jchip${a ? ' warn' : ''}">${a ? '승인 후 내용이 바뀜' : '승인 전'}</span></h3>${st}</div>`;
  }
  // ---------- 한 건: 왼쪽 문서, 오른쪽 확인·코멘트 ----------
  async function openOne(id) {
    const j = await A.api(`/api/proposals/one?id=${id}`);
    P.id = id; P.one = j; if (!j.files.some((f) => f.id === P.fid)) P.fid = (j.files.find(inlineOk) || j.files[0] || {}).id || null;
    paintOne();
  }
  function viewer(f) {
    if (!f) return '<div class="pp-empty">올린 파일이 없습니다.</div>';
    if (/^image\//.test(f.type)) return `<div class="pp-img"><img src="${fileUrl(f)}" alt="${esc(f.name)}"></div>`;
    if (f.type === 'application/pdf') return `<iframe class="pp-pdf" src="${fileUrl(f)}" title="${esc(f.name)}"></iframe><div class="sub pp-pdfnote">휴대폰에서는 첫 쪽만 보일 수 있습니다. [새 창에서 열기]로 전체를 보세요.</div>`;
    return `<div class="pp-empty"><b>${esc(kindOf(f))} 파일은 이 화면에 바로 띄울 수 없습니다.</b><div class="sub" style="margin:6px 0 12px">아래 단추로 내려받아 ${esc(kindOf(f))} 프로그램에서 열어 읽어 주세요. 읽은 뒤 이 화면으로 돌아와 [확인했습니다]를 누르면 됩니다.</div><a class="btn pri" href="${fileUrl(f, 1)}">${esc(kindOf(f))} 파일 내려받기 (${size(f.size)})</a></div>`;
  }
  // 양식 문서: 결재 칸(승인·반려)과 기록
  const formDoc = (j) => ({ title: j.p.title, by: j.p.by_name, at: j.p.created_at, form: j.form.data, state: j.form.state, signs: j.form.signs, photos: j.files.filter((x) => /^image\//.test(x.type || '')).map((x) => ({ name: x.name, url: fileUrl(x) })) });
  const SIGN_LOG = { ok: '승인', no: '반려', cancel: '결재 취소', reset: '내용이 바뀌어 결재를 다시 받음' };
  function signBox(j) {
    const F = j.form, my = F.signs.find((s) => s.email === j.me.email);
    return `<div class="pp-box"><h3>결재 ${window.ProposalForm.chip(F.state)}</h3>
      ${my && !my.verdict ? `<textarea class="pp-ta" id="ppMemo" rows="2" maxlength="1000" placeholder="의견 (반려할 때는 꼭 적어 주세요)" aria-label="결재 의견"></textarea><div class="pp-row"><span class="grow"></span><button type="button" class="btn pp-danger" id="ppNo">반려</button><button type="button" class="btn pri" id="ppOk">승인</button></div>` : ''}
      ${F.signs.length ? `<ul class="pp-names">${F.signs.map((s) => `<li><span><span data-noi18n>${esc(s.name)}</span>${s.memo ? `<br><span class="sub" data-noi18n>${nl(s.memo)}</span>` : ''}</span><span class="sub">${s.verdict ? `<span class="jchip ${s.verdict === 'ok' ? 'ok' : 'bad'}">${s.verdict === 'ok' ? '승인' : '반려'}</span> <span data-noi18n>${esc(when(s.at))}</span>` : '<span class="jchip">대기</span>'}</span></li>`).join('')}</ul>` : '<div class="sub">결재자를 정하지 않은 작성 중 문서입니다. [수정]에서 결재자를 고르면 결재를 받습니다.</div>'}
      ${my && my.verdict ? '<div class="pp-row"><span class="grow"></span><button type="button" class="btn sm" id="ppUnsign">내 결재 취소</button></div>' : ''}
      ${F.log.length ? `<details style="margin-top:8px"><summary class="sub" style="cursor:pointer">결재 기록 ${F.log.length}건</summary><ul class="pp-names">${F.log.slice().reverse().map((l) => `<li><span><span data-noi18n>${esc(l.name)}</span> · <span>${SIGN_LOG[l.verdict] || ''}</span>${l.memo ? `<br><span class="sub" data-noi18n>${nl(l.memo)}</span>` : ''}</span><span class="sub" data-noi18n>${esc(when(l.at))}</span></li>`).join('')}</ul></details>` : ''}</div>`;
  }
  function paintOne() {
    const app = P.app, j = P.one, p = j.p, F = j.form, docs = F ? j.files.filter((x) => !/^image\//.test(x.type || '')) : j.files, f = docs.find((x) => x.id === P.fid) || (F ? docs[0] : null) || null;
    const need = j.pending.length + j.acks.filter((a) => a.target).length, done = j.acks.filter((a) => a.target).length;
    const myAck = j.acks.find((a) => a.email === j.me.email), stale = !!(myAck && myAck.stale);
    const ackBox = myAck && !stale ? `<div class="pp-acked"><b>확인했습니다</b><span class="sub">${esc(when(myAck.at))}</span><span class="grow"></span><button type="button" class="btn sm" id="ppUnack">취소</button></div>`
      : `<button class="btn pri pp-ackbtn" id="ppAck">${stale ? (F ? '바뀐 내용을 다시 확인했습니다' : '바뀐 파일을 다시 확인했습니다') : '확인했습니다'}</button><div class="sub">${stale ? `${esc(when(myAck.at))}에 확인한 뒤 ${F ? '내용이' : '파일이'} 바뀌었습니다.` : j.me.target ? '제안서를 읽고 내용을 알았다는 뜻입니다.' : '확인 대상은 아니지만 확인을 남길 수 있습니다.'}</div>`;
    const cm = (c) => { const ed = P.edit === c.id, hist = c.hist || [];
      if (c.deleted_at) return `<li class="pp-cm gone"><div class="pp-cm-h"><b>${esc(c.name)}</b><span class="sub">${esc(when(c.created_at))}</span></div><div class="sub">지운 코멘트입니다 (${esc(when(c.deleted_at))})</div>${hist.length ? histHtml(c) : ''}</li>`;
      return `<li class="pp-cm"><div class="pp-cm-h"><b>${esc(c.name)}</b><span class="sub">${esc(when(c.created_at))}</span>${c.edits ? `<button type="button" class="pp-link" data-hist="${c.id}" aria-expanded="${!!P.hist[c.id]}" title="마지막 수정 ${esc(when(c.updated_at))}">이전 내용 ${c.edits}개</button>` : ''}<span class="grow"></span>${c.mine && !ed ? `<button type="button" class="pp-link" data-edit="${c.id}">수정</button><button type="button" class="pp-link" data-del="${c.id}">삭제</button>` : !c.mine && A.isAdmin() ? `<button type="button" class="pp-link" data-del="${c.id}">삭제</button>` : ''}</div>
        ${ed ? `<textarea class="pp-ta" id="ppEditTa" rows="3" maxlength="2000">${esc(c.text)}</textarea><div class="pp-row"><span class="sub">이전 코멘트 내역은 저장됩니다.</span><span class="grow"></span><button class="btn sm" data-cancel="1">취소</button><button class="btn sm pri" data-save="${c.id}">저장</button></div>` : `<div class="pp-cm-t">${nl(c.text)}</div>`}
        ${P.hist[c.id] ? histHtml(c) : ''}</li>`; };
    app.innerHTML = `<div class="card pp-one">
      <div class="bar"><button class="btn" id="ppBack" aria-label="제안서 목록으로 돌아가기">‹ 뒤로가기</button><div class="pp-title">${F ? '' : `<h2 style="margin:0">${esc(p.title)}</h2>`}<div class="sub">${esc(p.by_name)} · ${esc(when(p.created_at))} · 확인 대상 ${esc(targetLabel(p.target))}</div></div><span class="grow"></span>${F ? '<button class="btn" id="ppPrint">인쇄</button>' : ''}${p.can && P.canWrite ? '<button class="btn" id="ppEdit">수정</button><button class="btn pp-danger" id="ppDel">제안서 삭제</button>' : ''}</div>
      ${p.note ? `<div class="pp-note">${nl(p.note)}</div>` : ''}
      ${F ? '' : `<ol class="pp-steps" aria-label="이 화면에서 할 일"><li class="${j.files.length ? '' : 'off'}"><b>1</b>${f && !inlineOk(f) ? '파일을 내려받아 읽기' : '문서 읽기'}</li><li class="${myAck && !stale ? 'done' : ''}"><b>2</b>${myAck && !stale ? '확인함' : '[확인했습니다] 누르기'}</li><li><b>3</b>의견이 있으면 코멘트 남기기</li><li class="go"><button type="button" class="pp-link" id="ppGo">확인·코멘트로 이동</button></li></ol>`}
      <div class="pp-grid">
        <section class="pp-doc">
          ${F ? window.ProposalForm.view(formDoc(j)) : ''}${F && docs.length ? '<h3 style="font-weight:800;margin:20px 0 8px">첨부 파일</h3>' : ''}
          ${docs.length ? `<div class="pp-files" role="tablist" aria-label="파일">${docs.map((x) => `<button type="button" role="tab" data-f="${x.id}" class="${f && x.id === f.id ? 'on' : ''}" aria-selected="${!!f && x.id === f.id}" title="${esc(x.name)}"><i>${esc(kindOf(x))}</i>${esc(x.name)}</button>`).join('')}</div>` : ''}
          ${f ? `<div class="pp-fbar"><span class="sub">${esc(f.name)} · ${size(f.size)}</span><span class="grow"></span>${inlineOk(f) ? `<a class="btn sm" href="${fileUrl(f)}" target="_blank" rel="noopener">새 창에서 열기</a>` : ''}<a class="btn sm" href="${fileUrl(f, 1)}">내려받기</a></div>` : ''}
          ${F && !docs.length ? '' : viewer(f)}
        </section>
        <aside class="pp-side" id="ppSide">
          ${F ? signBox(j) : ''}
          ${apBox(j)}
          <div class="pp-box"><h3>확인 <span class="sub">${done} / ${need}명</span></h3>
            ${ackBox}
            ${j.acks.length ? `<ul class="pp-names">${j.acks.map((a) => `<li><span>${esc(a.name)}${a.target ? '' : ' <span class="sub">대상 아님</span>'}</span><span class="sub">${a.stale ? '<span class="jchip warn">파일 바뀜</span> ' : ''}${esc(when(a.at))}</span></li>`).join('')}</ul>` : ''}
            ${F && F.state === 'draft' ? '' : j.pending.length ? `<div class="pp-pend"><b>아직 확인 안 한 사람 ${j.pending.length}명</b><div>${j.pending.map((x) => `<span class="pp-chip">${esc(x.name)}</span>`).join('')}</div></div>` : need ? '<div class="sub" style="margin-top:8px">대상 모두가 확인했습니다.</div>' : ''}
          </div>
          <div class="pp-box"><h3>코멘트 <span class="sub">${j.comments.filter((c) => !c.deleted_at).length}개</span></h3>
            ${j.comments.length ? `<ul class="pp-cms">${j.comments.map(cm).join('')}</ul>` : '<div class="sub">아직 코멘트가 없습니다.</div>'}
            <textarea class="pp-ta" id="ppTa" rows="3" maxlength="2000" placeholder="코멘트를 남겨 주세요" aria-label="코멘트"></textarea>
            <div class="pp-row"><span class="grow"></span><button class="btn pri" id="ppSend">코멘트 남기기</button></div>
          </div>
        </aside>
      </div>
    </div>`;
    const re = () => openOne(P.id).catch(A.showErr);
    $('#ppBack', app).onclick = () => { P.id = null; P.one = null; P.fid = null; P.edit = null; P.hist = {}; render(app).catch(A.showErr); };
    if ($('#ppGo', app)) $('#ppGo', app).onclick = () => $('#ppSide', app).scrollIntoView({ behavior: 'smooth', block: 'start' });
    $$('[data-f]', app).forEach((b) => b.addEventListener('click', () => { P.fid = b.dataset.f; paintOne(); }));
    if ($('#ppAp', app)) $('#ppAp', app).onclick = async () => { $('#ppAp', app).disabled = true; try { await A.api(`/api/proposals/${p.id}/approve`, { method: 'POST', body: { rev: p.rev, files_at: p.files_at } }); A.toast('승인했습니다'); } catch (e) { A.toast(e.message, true); } re(); };
    if ($('#ppUnap', app)) $('#ppUnap', app).onclick = async () => { if (!window.confirm('승인을 취소할까요? 승인 전 상태로 돌아갑니다.')) return; try { await A.api(`/api/proposals/${p.id}/approve`, { method: 'DELETE' }); A.toast('승인을 취소했습니다'); re(); } catch (e) { A.toast(e.message, true); } };
    if ($('#ppAck', app)) $('#ppAck', app).onclick = async () => { try { await A.api(`/api/proposals/${p.id}/ack`, { method: 'POST' }); A.toast('확인을 남겼습니다'); re(); } catch (e) { A.showErr(e); } };
    if ($('#ppUnack', app)) $('#ppUnack', app).onclick = async () => { if (!window.confirm('확인을 취소할까요? 확인 전 상태로 돌아갑니다.')) return; try { await A.api(`/api/proposals/${p.id}/ack`, { method: 'DELETE' }); A.toast('확인을 취소했습니다'); re(); } catch (e) { A.showErr(e); } };
    $('#ppSend', app).onclick = async () => { const t = $('#ppTa', app).value.trim(); if (!t) { A.toast('코멘트 내용을 넣어 주세요', true); return; } try { await A.api(`/api/proposals/${p.id}/comments`, { method: 'PUT', body: { text: t } }); re(); } catch (e) { A.showErr(e); } };
    $$('[data-hist]', app).forEach((b) => b.addEventListener('click', () => { const k = b.dataset.hist; P.hist[k] = !P.hist[k]; paintOne(); }));
    $$('[data-edit]', app).forEach((b) => b.addEventListener('click', () => { P.edit = Number(b.dataset.edit); paintOne(); const ta = $('#ppEditTa', app); if (ta) ta.focus(); }));
    $$('[data-cancel]', app).forEach((b) => b.addEventListener('click', () => { P.edit = null; paintOne(); }));
    $$('[data-save]', app).forEach((b) => b.addEventListener('click', async () => { const t = $('#ppEditTa', app).value.trim(); if (!t) { A.toast('코멘트 내용을 넣어 주세요', true); return; } try { await A.api(`/api/proposals/${p.id}/comments`, { method: 'PUT', body: { id: Number(b.dataset.save), text: t } }); P.edit = null; re(); } catch (e) { A.showErr(e); } }));
    $$('[data-del]', app).forEach((b) => b.addEventListener('click', async () => { if (!window.confirm('이 코멘트를 지울까요? 지운 표시와 시각은 남습니다.')) return; try { await A.api(`/api/proposals/comments/${b.dataset.del}`, { method: 'DELETE' }); re(); } catch (e) { A.showErr(e); } }));
    if ($('#ppEdit', app)) $('#ppEdit', app).onclick = () => (F ? editForm(j) : editModal(j));
    if ($('#ppPrint', app)) $('#ppPrint', app).onclick = () => window.ProposalForm.print(formDoc(j));
    const sign = async (verdict, done) => { const memo = ($('#ppMemo', app) || {}).value || ''; if (verdict === 'no' && !memo.trim()) { A.toast('반려 사유를 적어 주세요', true); $('#ppMemo', app).focus(); return; } if (!window.confirm(verdict === 'ok' ? '이 문서를 승인할까요?' : verdict === 'no' ? '이 문서를 반려할까요?' : '내 결재를 취소할까요? 결재 전으로 돌아갑니다.')) return; try { await A.api(`/api/proposals/${p.id}/sign`, { method: 'POST', body: { verdict, memo, rev: p.rev, files_at: p.files_at } }); A.toast(done); re(); } catch (e) { A.showErr(e); } };
    if ($('#ppOk', app)) { $('#ppOk', app).onclick = () => sign('ok', '승인했습니다'); $('#ppNo', app).onclick = () => sign('no', '반려했습니다'); }
    if ($('#ppUnsign', app)) $('#ppUnsign', app).onclick = () => sign(null, '결재를 취소했습니다');
    if ($('#ppDel', app)) $('#ppDel', app).onclick = async () => { if (!window.confirm(`'${p.title}' 제안서를 지울까요?\n파일 ${j.files.length}개, 확인 ${j.acks.length}건, 코멘트 ${j.comments.length}개가 함께 지워지고 되돌릴 수 없습니다.`)) return; try { await A.api(`/api/proposals?id=${p.id}`, { method: 'DELETE' }); A.toast('지웠습니다'); $('#ppBack', app).click(); } catch (e) { A.showErr(e); } };
  }
  const histHtml = (c) => `<ol class="pp-hist" aria-label="이전 내용">${(c.hist || []).slice().reverse().map((h) => `<li><span class="sub">${esc(when(h.at))}에 쓴 내용</span><div>${nl(h.text)}</div></li>`).join('')}</ol>`;

  // ---------- 신제품 출시 양식 작성 · 고치기 (proposal_form.js) ----------
  async function editForm(j) {
    const p = j ? j.p : null, F = j ? j.form : null;
    if (!P.staff.length) { try { const l = await A.api('/api/proposals'); P.staff = l.staff; P.files = l.files; P.limit = l.limit; } catch (e) { A.showErr(e); return; } }
    const back = () => (p ? openOne(p.id) : render(P.app)).catch(A.showErr);
    window.ProposalForm.edit({ root: P.app, title: p ? p.title : '', data: F ? F.data : null, files: j ? j.files : [], staff: P.staff, author: p ? p.created_by : P.me, authorName: p ? p.by_name : ((P.staff.find((s) => s.email === P.me) || {}).name || ''), target: p ? p.target : 'all', signers: F ? F.signs.map((s) => s.email) : [], signed: F ? F.signs.filter((s) => s.verdict).length : 0,
      limit: P.limit, canFiles: P.files, comm: null, erp: erpSource, fileUrl, size, toast: A.toast, allNote: `권한 관리에 등록된 계정 모두(지금 ${P.staff.length}명). 이 메뉴를 숨긴 계정은 빠집니다. 나중에 등록한 계정도 대상이 됩니다.`,
      save: async (d) => (await A.api('/api/proposals', { method: 'PUT', body: Object.assign({ id: p ? p.id : undefined, rev: p ? p.rev : undefined, note: '' }, d) })).id,
      upload: async (id, f) => { const res = await fetch(`/api/proposals/${id}/files?name=${encodeURIComponent(f.name)}`, { method: 'POST', credentials: 'same-origin', headers: { 'content-type': f.type }, body: f.blob }); let r = null; try { r = await res.json(); } catch (_) { /* 응답이 JSON 이 아님 */ } if (!res.ok || !r || !r.ok) throw new Error((r && r.error) || `HTTP ${res.status}`); },
      drop: (id) => A.api(`/api/proposals/files/${id}`, { method: 'DELETE' }), done: (id) => { P.fid = null; return openOne(id); }, cancel: back });
  }

  // ---------- 올리기 · 고치기 창 ----------
  function editModal(j) {
    const p = j ? j.p : null, files = j ? j.files.slice() : [], add = [], drop = new Set();
    let all = !p || p.target === 'all', picked = new Set(p && p.target !== 'all' ? p.target : []);
    const fileRows = () => `${files.filter((f) => !drop.has(f.id)).map((f) => `<li><i>${esc(kindOf(f))}</i><span>${esc(f.name)}</span><span class="sub">${size(f.size)}</span><button type="button" class="pp-link" data-drop="${f.id}">빼기</button></li>`).join('')}${add.map((f, i) => `<li><i>${esc(kindOf(f))}</i><span>${esc(f.name)}</span><span class="sub">${size(f.size)} · 새로 올림</span><button type="button" class="pp-link" data-undo="${i}">빼기</button></li>`).join('')}`;
    A.openModal(`<h3>${p ? '제안서 수정' : '제안서 작성'}</h3>
      <div class="field"><label for="ppTitle">제목</label><input type="text" id="ppTitle" maxlength="100" value="${p ? esc(p.title) : ''}"></div>
      <div class="field"><label for="ppNote">설명 <span class="sub">선택</span></label><textarea id="ppNote" class="pp-ta" rows="3" maxlength="2000">${p ? esc(p.note) : ''}</textarea></div>
      <div class="field"><label>파일 <span class="sub">PDF·워드·엑셀·파워포인트·한글·텍스트·사진, 하나에 ${P.limit.mb}MB까지, ${P.limit.files}개까지</span></label>
        ${P.files ? `<input type="file" id="ppFile" accept="${ACCEPT}" multiple class="hidden"><button type="button" class="btn" id="ppPick">파일 업로드</button>` : '<div class="sub">파일 저장소가 연결되지 않아 파일을 올릴 수 없습니다.</div>'}
        <ul class="pp-flist" id="ppFlist">${fileRows()}</ul></div>
      <div class="field"><label>확인 대상</label>
        <div class="seg" role="tablist"><button type="button" data-tg="all" class="${all ? 'on' : ''}">전체</button><button type="button" data-tg="pick" class="${all ? '' : 'on'}">확인 대상 선택</button></div>
        <div class="sub" id="ppTgNote" style="margin-top:6px"></div>
        <div class="pp-pick${all ? ' hidden' : ''}" id="ppPickBox">${P.staff.map((s) => `<label class="pp-ck"><input type="checkbox" value="${esc(s.email)}"${picked.has(s.email) ? ' checked' : ''}>${esc(s.name)}</label>`).join('')}</div></div>
      <div class="pp-row"><span class="sub" id="ppMsg"></span><span class="grow"></span><button class="btn" id="ppCancel">취소</button><button class="btn save" id="ppSave">저장</button></div>`);
    const box = $('#ppBox'), msg = (t) => { $('#ppMsg', box).textContent = t || ''; };
    const tgNote = () => { $('#ppTgNote', box).textContent = all ? `권한 관리에 등록된 계정 모두(지금 ${P.staff.length}명). 이 메뉴를 숨긴 계정은 빠집니다. 나중에 등록한 계정도 대상이 됩니다.` : `고른 사람 ${picked.size}명에게만 확인을 받습니다.`; };
    const reFiles = () => { $('#ppFlist', box).innerHTML = fileRows(); $$('[data-drop]', box).forEach((b) => { b.onclick = () => { drop.add(b.dataset.drop); reFiles(); }; }); $$('[data-undo]', box).forEach((b) => { b.onclick = () => { add.splice(Number(b.dataset.undo), 1); reFiles(); }; }); };
    tgNote(); reFiles();
    $$('[data-tg]', box).forEach((b) => { b.onclick = () => { all = b.dataset.tg === 'all'; $$('[data-tg]', box).forEach((x) => x.classList.toggle('on', x === b)); $('#ppPickBox', box).classList.toggle('hidden', all); tgNote(); }; });
    $$('#ppPickBox input', box).forEach((c) => { c.onchange = () => { if (c.checked) picked.add(c.value); else picked.delete(c.value); tgNote(); }; });
    if ($('#ppPick', box)) { $('#ppPick', box).onclick = () => $('#ppFile', box).click();
      $('#ppFile', box).onchange = (e) => { const skipped = [];
        [...e.target.files].forEach((f) => { const ext = extOf(f.name), type = DOC_EXT[ext] || IMG_EXT[ext];
          if (!type) { skipped.push(`${f.name}: 올릴 수 없는 형식`); return; }
          if (f.size > P.limit.mb * 1048576) { skipped.push(`${f.name}: ${P.limit.mb}MB 초과`); return; }
          if (files.length - drop.size + add.length >= P.limit.files) { skipped.push(`${f.name}: ${P.limit.files}개 초과`); return; }
          add.push({ blob: f.slice(0, f.size, type), type, name: String(f.name).slice(0, 120), size: f.size }); });
        e.target.value = ''; reFiles(); msg(skipped.length ? `올리지 않은 파일 — ${skipped.join(' / ')}` : ''); }; }
    $('#ppCancel', box).onclick = () => { if ((modalDirty || add.length || drop.size) && !window.confirm('저장하지 않은 내용이 있습니다. 닫을까요?')) return; A.closeModal(); };
    $('#ppSave', box).onclick = async () => {
      const title = $('#ppTitle', box).value.trim(); if (!title) { msg('제목을 넣어 주세요'); return; }
      if (!all && !picked.size) { msg('확인 대상을 한 명 이상 고르거나 전체로 두세요'); return; }
      if (!p && !add.length && P.files && !window.confirm('파일 없이 저장할까요? 나중에 [수정]에서 파일을 더할 수 있습니다.')) return;
      const btn = $('#ppSave', box); btn.disabled = true; msg('저장하는 중…');
      try {
        const r = await A.api('/api/proposals', { method: 'PUT', body: { id: p ? p.id : undefined, rev: p ? p.rev : undefined, title, note: $('#ppNote', box).value, target: all ? 'all' : [...picked] } });
        const failed = [];
        for (const id of drop) { try { await A.api(`/api/proposals/files/${id}`, { method: 'DELETE' }); } catch (e) { failed.push(`삭제 실패: ${e.message}`); } }
        for (let i = 0; i < add.length; i++) { const f = add[i]; msg(`파일 올리는 중 ${i + 1} / ${add.length}`);
          try { const res = await fetch(`/api/proposals/${r.id}/files?name=${encodeURIComponent(f.name)}`, { method: 'POST', credentials: 'same-origin', headers: { 'content-type': f.type }, body: f.blob }); let jj = null; try { jj = await res.json(); } catch (_) { /* 응답이 JSON 이 아님 */ } if (!res.ok || !jj || !jj.ok) throw new Error((jj && jj.error) || `HTTP ${res.status}`); }
          catch (e) { failed.push(`${f.name}: ${e.message}`); } }
        A.closeModal();
        if (failed.length) A.toast(`내용은 저장했지만 파일 ${failed.length}건을 처리하지 못했습니다. [수정]에서 다시 올려 주세요 (${failed[0]})`); else A.toast('저장했습니다');
        P.fid = null; await openOne(r.id);
      } catch (e) { btn.disabled = false; msg(e.message); }
    };
  }

  // ---------- 메뉴 열기 ----------
  function mount() {
    const root = document.getElementById('proposalRoot'); if (!root) return;
    if (!document.getElementById('ppStyle')) { const st = document.createElement('style'); st.id = 'ppStyle'; st.textContent = CSS; document.head.appendChild(st); }
    if (!document.getElementById('ppMain')) root.innerHTML = '<div id="ppMain" class="ppx max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-4"></div><div id="ppModal" class="ppx"></div>';
    const app = document.getElementById('ppMain');
    if (window.ProposalForm.isDirty()) return; // 쓰던 양식이 있으면 다시 그리지 않음
    if (OLD) { app.innerHTML = '<div class="card"><b>제안서·기획서는 새 주소에서만 쓸 수 있습니다.</b></div>'; return; }
    if (P.one && ($('#ppTa', app) || {}).value) return; // 쓰던 코멘트가 있으면 다시 그리지 않음
    if (!app.innerHTML) app.innerHTML = '<div class="card jempty">불러오는 중입니다.</div>';
    render(app).catch((e) => { P.id = null; P.one = null; app.innerHTML = `<div class="card"><b>제안서를 불러오지 못했습니다.</b><div class="sub" style="margin:6px 0 12px">${esc(e.message)}</div><button type="button" class="btn" id="ppRetry">다시 불러오기</button></div>`; $('#ppRetry', app).onclick = () => { app.innerHTML = ''; mount(); }; });
  }
  const unsaved = () => !!document.getElementById('ppBox') && modalDirty || !!(document.getElementById('ppTa') || {}).value;
  window.addEventListener('beforeunload', (e) => { if (unsaved()) { e.preventDefault(); e.returnValue = ''; } });
  window.mountProposalApp = mount;
  window.Proposal = { mount };
})();
