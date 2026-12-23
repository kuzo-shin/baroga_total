// [VERSION: proposal_form.js v1.0 - 2026-12-23 신규: 제안서·기획서의 '신제품 출시 양식'. 바로가 ERP와 운영팀 ERP가 같은 파일을 씀 — 고치면 두 저장소에 똑같이 넣을 것]
// ============================================================================
// 신제품 출시 양식 (window.ProposalForm) — 쓰는 화면(edit), 보는 화면(view), 인쇄(print)
//  - 원가표 계산은 바로가 ERP 제품단가의 'PK단위 원가표'와 같은 식(반올림 자리까지). 품목을 고르면 그때의 원가를 양식에 적어 두고, 이후 원가가 바뀌어도 그대로
//  - 원가 자료가 없는 사이트(운영팀)에서는 직접 넣음
//  - 저장 버튼을 눌러야 저장. 비운 항목은 보는 화면과 인쇄에 나오지 않음
// ============================================================================
(function () {
  'use strict';
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));
  const u = (v) => `<span data-noi18n>${esc(v).replace(/\n/g, '<br>')}</span>`; // 사람이 쓴 글
  const n0 = (v) => { const x = Number(v); return v === '' || v == null || !Number.isFinite(x) ? null : x; };
  const fmt = (v, d = 0) => (v == null ? '-' : Number(v).toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d }));
  const won = (v) => (v == null ? '-' : `${fmt(v)}원`), pct = (v, d = 1) => (v == null ? '-' : `${(v * 100).toFixed(d)}%`), qty = (v) => (v == null ? '-' : Number(v).toLocaleString('ko-KR', { maximumFractionDigits: 2 }));
  const R = (v) => Math.round(v + Number.EPSILON), lines = (s) => String(s || '').split('\n').map((x) => x.replace(/^\s*[-·•]\s*/, '').trim()).filter(Boolean);
  const VERDICT = { go: '타당', cond: '조건부 타당', hold: '보류' };
  const TYPES = { pdf: 'application/pdf', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', xls: 'application/vnd.ms-excel', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', doc: 'application/msword', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', ppt: 'application/vnd.ms-powerpoint', hwp: 'application/x-hwp', hwpx: 'application/vnd.hancom.hwpx', txt: 'text/plain', csv: 'text/csv', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
  const extOf = (n) => ((String(n || '').match(/\.([A-Za-z0-9]{1,5})$/) || [])[1] || '').toLowerCase(), isImg = (t) => /^image\//.test(t || '');
  let dirty = false;

  const CSS = `
.pf-doc { color: var(--ink); font-size: 14px; line-height: 1.65; overflow-wrap: anywhere; } .pf-doc h3 { font-size: 16px; font-weight: 800; margin: 26px 0 8px; } .pf-doc h4 { font-size: 14px; font-weight: 800; margin: 16px 0 6px; } .pf-doc p { margin: 0 0 8px; }
.pf-doc ul, .pf-doc ol { margin: 0 0 8px; padding-left: 20px; } .pf-doc ul { list-style: disc; } .pf-doc ol { list-style: decimal; } .pf-doc li { margin: 3px 0; }
.pf-doc table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 13px; line-height: 1.45; } .pf-doc th, .pf-doc td { border: 1px solid var(--line2); padding: 6px 8px; text-align: left; vertical-align: middle; } .pf-doc th { background: var(--fill); font-weight: 700; white-space: nowrap; } .pf-doc .r { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; } .pf-doc tr.sum td { background: var(--fill2); font-weight: 800; } .pf-doc tr.own td { background: var(--gc-yellow-soft); font-weight: 700; }
.pf-doc .pf-scroll { overflow-x: auto; } .pf-doc .pf-note { font-size: 12px; color: var(--ink2); margin: 0 0 8px; } .pf-doc a { text-decoration: underline; color: inherit; }
.pf-head { border-bottom: 2px solid var(--ink); padding-bottom: 10px; margin-bottom: 14px; } .pf-head h2 { font-size: 22px; font-weight: 800; margin: 0 0 4px; } .pf-kind { font-size: 13px; font-weight: 700; color: var(--ink2); }
.pf-sum { background: var(--gc-yellow-soft); border-radius: 12px; padding: 14px 16px; } .pf-sum > b { font-size: 16px; } .pf-sum ul { margin: 8px 0 0; }
.pf-imgs { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; margin: 8px 0; } .pf-imgs figure { margin: 0; } .pf-imgs img { width: 100%; height: 200px; object-fit: contain; background: var(--fill2); border: 1px solid var(--line2); border-radius: 10px; } .pf-imgs figcaption { font-size: 12px; color: var(--ink2); margin-top: 3px; }
.pf-signs { width: auto !important; min-width: 280px; }
.pf-edit { max-width: 980px; margin: 0 auto; } .pf-sec { border: 1px solid var(--line2); border-radius: 14px; padding: 16px; margin-bottom: 12px; background: #fff; } .pf-sec > h3 { font-size: 15px; font-weight: 800; margin: 0 0 12px; }
.pf-f { margin-bottom: 12px; min-width: 0; } .pf-f > label, .pf-f > .pf-l { display: block; font-size: 12px; font-weight: 700; color: var(--ink2); margin-bottom: 4px; } .pf-g { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0 10px; }
.pf-edit input:not([type=checkbox]):not([type=file]), .pf-edit select, .pf-edit textarea { width: 100%; box-sizing: border-box; min-height: 40px; border: 1px solid #d6d3d1; border-radius: 8px; padding: 8px 10px; font: inherit; font-size: 14px; background: #fff; color: var(--ink); } .pf-edit textarea { resize: vertical; line-height: 1.5; } .pf-edit input.r { text-align: right; }
.pf-edit :is(input, select, textarea):focus-visible { outline: 2px solid #f59e0b; outline-offset: 0; }
.pf-tw { overflow-x: auto; } .pf-et { width: 100%; border-collapse: collapse; } .pf-et th { font-size: 12px; font-weight: 700; color: var(--ink2); text-align: left; padding: 0 4px 4px 0; white-space: nowrap; } .pf-et td { padding: 0 4px 6px 0; vertical-align: middle; } .pf-et .calc { text-align: right; font-size: 13px; font-weight: 700; white-space: nowrap; padding-right: 8px; font-variant-numeric: tabular-nums; } .pf-x { min-width: 36px; min-height: 36px; font-size: 12px; font-weight: 700; color: var(--rose); background: none; border: 0; cursor: pointer; white-space: nowrap; }
.pf-bar { position: sticky; bottom: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; background: rgba(255,255,255,.96); border: 1px solid var(--line2); border-radius: 14px; padding: 10px 14px; } .pf-bar .grow { flex: 1; } .pf-edit [data-box] { margin-bottom: 12px; } .pf-edit select { -webkit-appearance: auto !important; appearance: auto !important; } .pf-msg { font-size: 13px; font-weight: 700; color: var(--rose); }
.pf-cks { display: flex; flex-wrap: wrap; gap: 6px 16px; } .pf-cks label { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; min-height: 32px; cursor: pointer; } .pf-cks input { width: 16px; height: 16px; min-height: 0; }
.pf-files { list-style: none; margin: 8px 0 0; padding: 0; } .pf-files li { display: flex; gap: 8px; align-items: center; font-size: 13px; padding: 4px 0; } .pf-files li span:first-child { flex: 1; min-width: 0; overflow-wrap: anywhere; }
@media (max-width: 720px) { body:has(#tabbar) .pf-bar { bottom: calc(66px + env(safe-area-inset-bottom, 0px)); } }
@media (max-width: 700px) { .pf-et.wide { min-width: 620px; } .pf-sec { padding: 12px; } }
#pfPrint { display: none; }
@media print { @page pf { size: A4 portrait; margin: 0; } body.pf-printing > *:not(#pfPrint) { display: none !important; } body.pf-printing { background: #fff !important; padding: 0 !important; margin: 0 !important; } body.pf-printing::after { display: none !important; }
body.pf-printing #pfPrint { display: block !important; page: pf; } #pfPrint .pf-doc { padding: 13mm 14mm; -webkit-box-decoration-break: clone; box-decoration-break: clone; font-size: 11pt; } #pfPrint .pf-doc table { font-size: 10pt; } #pfPrint .pf-doc .pf-scroll { overflow: visible; } #pfPrint .pf-doc h3, #pfPrint .pf-doc h4 { break-after: avoid; } #pfPrint tr, #pfPrint figure, #pfPrint .pf-sum { break-inside: avoid; } #pfPrint .pf-imgs { grid-template-columns: repeat(3, 1fr); } #pfPrint .pf-imgs img { height: 55mm; } #pfPrint * { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
`;
  const style = () => { if (!document.getElementById('pfStyle')) { const s = document.createElement('style'); s.id = 'pfStyle'; s.textContent = CSS; document.head.appendChild(s); } };

  // ---------- 계산 ----------
  // 원가표: 제품단가 'PK단위 원가표'와 같은 식. eaCost 를 직접 넣으면(세부를 모를 때) 그 값을 씀
  function cost(c) {
    if (!c) return null;
    const v = (k) => n0(c[k]), be = v('batchEa'), pk = v('pkEa'), mat = v('mat'), lab = v('labor'), rel = v('rel'), gon = v('gontran'), fac = v('factor') || 1, fx = v('fixed'), cm = v('comm');
    const bpk = v('batchPk') || (be && pk ? Math.round(be / pk * 10) / 10 : null), o = { be, pk, bpk, mat, lab, rel, gon, fac, fx, cm };
    o.pkMat = mat != null && bpk ? R(mat / bpk) : null; o.pkLab = lab != null && bpk ? R(lab / bpk * fac) : null; o.pkFix = rel && pk && fx != null ? R(rel * pk * fx / 100) : null;
    o.tot = o.pkMat != null && o.pkLab != null && o.pkFix != null ? o.pkMat + o.pkLab + o.pkFix : null;
    o.ea = o.tot != null ? R(o.tot / pk) : v('eaCost');
    o.mg = o.ea != null && rel ? rel - o.ea : null; o.mr = o.mg != null ? o.mg / rel : null; o.cr = o.ea != null && rel ? o.ea / rel : null;
    o.buy = rel && cm != null ? R(rel * (1 + cm / 100) * 1.1) : null; o.br = o.buy != null && gon ? o.buy / gon : null;
    return o;
  }
  const mkCalc = (r) => { const p = n0(r.p), q = n0(r.q), g = n0(r.g); return { ea: p != null && q ? p / q : null, g100: p != null && q && g ? p / q / g * 100 : null }; };
  const avg = (a) => { const x = a.filter((v) => v != null); return x.length ? x.reduce((s, v) => s + v, 0) / x.length : null; };
  const divG = (f) => n0(f.divG);

  // ---------- 보는 화면 ----------
  const tbl = (head, rows, cls) => `<div class="pf-scroll"><table${cls ? ` class="${cls}"` : ''}><thead><tr>${head.map((h) => `<th${h[1] ? ' class="r"' : ''}>${h[0]}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  const tr = (cells, cls) => `<tr${cls ? ` class="${cls}"` : ''}>${cells.map((c) => (Array.isArray(c) ? `<td class="r">${c[0]}</td>` : `<td>${c}</td>`)).join('')}</tr>`;
  const some = (rows) => (rows || []).filter((r) => Object.values(r).some((v) => v != null && String(v).trim() !== ''));
  const list = (s, tag) => { const l = lines(s); return l.length ? `<${tag}>${l.map((x) => `<li>${u(x)}</li>`).join('')}</${tag}>` : ''; };
  const para = (s) => (String(s || '').trim() ? `<p>${u(String(s).trim())}</p>` : '');
  function costHtml(f) {
    const c = f.cost, o = cost(c); if (!c || (o.ea == null && !o.rel)) return '';
    const rows = [], add = (a, b, v, d, cls) => { if (v !== '-') rows.push(tr([a, b, [v], d || ''], cls)); };
    add('1배합 기준', 'PK입수량', o.pk ? `${qty(o.pk)}개` : '-'); add('1배합 기준', '1배합 PK수', o.bpk ? `${qty(o.bpk)}PK` : '-', o.be && o.pk ? `${qty(o.be)}개 ÷ ${qty(o.pk)}개` : ''); add('1배합 기준', '원재료비용', won(o.mat)); add('1배합 기준', '인건비', won(o.lab), '공정별 작업 시간 × 분당 인건비');
    add('PK당 생산원가', '원재료', won(o.pkMat), `${won(o.mat)} ÷ ${qty(o.bpk)}PK`); add('PK당 생산원가', '인건비', won(o.pkLab), `${won(o.lab)} ÷ ${qty(o.bpk)}PK × ${qty(o.fac)}`); add('PK당 생산원가', '고정비', won(o.pkFix), o.pkFix != null ? `${won(o.rel * o.pk)} × ${pct(o.fx / 100)}` : '');
    add('PK당 생산원가', '총생산원가', won(o.tot), '원재료 + 인건비 + 고정비', 'sum'); add('1개당', '총생산원가', won(o.ea), o.tot != null ? `${won(o.tot)} ÷ ${qty(o.pk)}개` : ''); add('1개당', '바로가 출고가', won(o.rel));
    add('1개당', '예상 마진', o.mg == null ? '-' : `${won(o.mg)} (${pct(o.mr)})`, o.mg == null ? '' : `${won(o.rel)} - ${won(o.ea)}`, 'sum'); add('출고가 대비', '생산원가 비율', pct(o.cr));
    add('매장 마진', '매장 매입가 (부가세 포함)', won(o.buy), o.buy != null ? `출고가 + 수수료 ${qty(o.cm)}% + 부가세` : ''); add('매장 마진', '곤트란 판매가', won(o.gon)); add('매장 마진', '매입원가 비율', pct(o.br), o.br != null ? `${won(o.buy)} ÷ ${won(o.gon)}` : '');
    return `<h4>PK단위 원가표</h4><p class="pf-note">${c.src === 'erp' ? `바로가 ERP 제품단가의 ${esc(c.at || '')} 원가입니다.` : '작성자가 직접 넣은 값입니다.'} 부가세 제외(매장 매입가만 포함).</p>${tbl([['구분'], ['항목'], [u(c.name || '신제품'), 1], ['계산']], rows)}`;
  }
  function cmpHtml(f) {
    const l = (f.cmp || []).filter((c) => c && c.name), o0 = cost(f.cost); if (!l.length || !o0 || o0.ea == null) return '';
    const all = [[f.cost.name || '신제품', o0], ...l.map((c) => [c.name, cost(c)])], row = (t, g) => tr([t, ...all.map(([, o]) => [g(o)])]);
    return `<h4>기존 제품과 비교</h4>${tbl([['1개 기준'], ...all.map(([n]) => [u(n), 1])], [row('총생산원가', (o) => won(o.ea)), row('바로가 출고가', (o) => won(o.rel)), row('예상 마진', (o) => won(o.mg)), row('예상 마진율', (o) => pct(o.mr)), row('매장 매입가 (부가세 포함)', (o) => won(o.buy)), row('곤트란 판매가', (o) => won(o.gon)), row('매입원가 비율', (o) => pct(o.br))])}`;
  }
  const mixSum = (f) => some(f.mix).reduce((s, r) => s + (n0(r.kg) || 0), 0);
  function mixHtml(f) { const l = some(f.mix); return l.length ? tbl([['1배합 투입'], ['중량', 1], ['비고']], [...l.map((r) => tr([u(r.n), [n0(r.kg) == null ? '-' : `${qty(n0(r.kg))}kg`], u(r.memo)])), tr(['합계', [`${qty(mixSum(f))}kg`], ''], 'sum')]) : ''; }
  function mkHtml(f) {
    const l = some(f.mk); if (!l.length) return ''; const c = l.map(mkCalc), ea = avg(c.map((x) => x.ea)), g = avg(c.map((x) => x.g100)), o = cost(f.cost), w = divG(f), own = o && o.buy != null;
    const diff = own && ea ? (o.buy - ea) / ea : null;
    return `${ea != null ? `<p><b>${l.length}개 제품의 1개당 평균 판매가는 ${won(ea)}입니다.</b>${diff != null ? ` 매장 매입가 ${won(o.buy)}은 이보다 ${pct(Math.abs(diff))} ${diff > 0 ? '높습니다' : '낮습니다'}.` : ''}</p>` : ''}${tbl([['제품 (판매처)'], ['묶음', 1], ['판매가', 1], ['1개당', 1], ['100g당', 1]], [
      ...l.map((r, i) => { const url = /^https?:\/\//i.test(r.url || '') ? r.url : ''; return tr([url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${u(r.n || url)}</a>` : u(r.n), [`${n0(r.g) != null ? `${qty(n0(r.g))}g × ` : ''}${n0(r.q) != null ? `${qty(n0(r.q))}개` : '-'}`], [won(n0(r.p))], [won(c[i].ea)], [won(c[i].g100)]]); }),
      tr(['평균', [''], [''], [won(ea)], [won(g)]], 'sum'), ...(own ? [tr(['우리 제품 (매장 매입가)', [w ? `${qty(w)}g` : ''], [''], [won(o.buy)], [won(w ? o.buy / w * 100 : null)]], 'own')] : [])])}${f.mkDate ? `<p class="pf-note">${esc(f.mkDate)} 판매가 기준</p>` : ''}`;
  }
  function dmHtml(f) { const l = some(f.dm); if (!l.length) return ''; const q = l.reduce((s, r) => s + (n0(r.q) || 0), 0), pr = l.filter((r) => n0(r.q) && n0(r.p) != null), pq = pr.reduce((s, r) => s + n0(r.q), 0);
    return tbl([['매장'], ['판매', 1], ['평균 결제 단가', 1]], [...l.map((r) => tr([u(r.n), [n0(r.q) == null ? '-' : `${qty(n0(r.q))}개`], [won(n0(r.p))]])), tr(['합계', [`${qty(q)}개`], [won(pq ? pr.reduce((s, r) => s + n0(r.q) * n0(r.p), 0) / pq : null)]], 'sum')]); }
  const pairHtml = (l, a, b) => (some(l).length ? tbl([[a], [b]], some(l).map((r) => tr([`<b>${u(r.n)}</b>`, u(r.t)]))) : '');
  function bgTable(f) { const t = f.bgT; if (!t || !some(t.rows).length) return ''; const n = Math.max(1, t.cols || 3), hs = ['a', 'b', 'c', 'd', 'e'].slice(0, n), num = hs.map((k) => some(t.rows).every((r) => !r[k] || /^[+\-\d.,]+\s*[^\d\s]{0,4}$/.test(String(r[k]).trim())));
    return tbl(hs.map((k, i) => [u((t.head || {})[k] || ''), num[i] && i > 0]), some(t.rows).map((r) => tr(hs.map((k, i) => (num[i] && i > 0 ? [u(r[k])] : u(r[k])))))); }
  const STATE = { draft: ['작성 중', ''], wait: ['결재 중', 'warn'], ok: ['승인', 'ok'], no: ['반려', 'bad'] };
  const chip = (s) => { const x = STATE[s] || STATE.draft; return `<span class="jchip ${x[1]}">${x[0]}</span>`; };

  // d = { title, by, at, form(data), photos:[{name,url}], signs, state }
  function view(d, forPrint) {
    style(); const f = d.form || {}, sec = (t, h) => (h ? `<h3>${t}</h3>${h}` : '');
    const signs = (d.signs || []).length ? `<h3>결재</h3><div class="pf-scroll"><table class="pf-signs"><tbody><tr>${d.signs.map((s) => `<th>${u(s.name)}</th>`).join('')}</tr><tr>${d.signs.map((s) => `<td><b>${s.verdict === 'ok' ? '승인' : s.verdict === 'no' ? '반려' : '대기'}</b>${s.at ? `<br><span data-noi18n>${esc(String(s.at).slice(0, 16))}</span>` : ''}${s.memo ? `<br>${u(s.memo)}` : ''}</td>`).join('')}</tr></tbody></table></div>` : '';
    return `<article class="pf-doc">
      ${forPrint ? `<div class="pf-head"><div class="pf-kind">신제품 출시 양식</div><h2>${u(d.title)}</h2><div class="pf-note">${u(d.by)} · <span data-noi18n>${esc(String(d.at || '').slice(0, 10))}</span></div></div>${signs}` : ''}
      ${f.code || f.launch ? `<p class="pf-note">${f.code ? `품목코드 <span data-noi18n>${esc(f.code)}</span>` : ''}${f.code && f.launch ? ' · ' : ''}${f.launch ? `출시 희망일 <span data-noi18n>${esc(f.launch)}</span>` : ''}</p>` : ''}
      ${f.verdict || f.sum || lines(f.points).length ? `<div class="pf-sum"><b>${f.verdict ? `${VERDICT[f.verdict] || ''}${f.sum ? '. ' : ''}` : ''}${u(f.sum)}</b>${list(f.points, 'ul')}</div>` : ''}
      ${sec('개발 배경', para(f.bg) + bgTable(f))}
      ${sec('제품 개요', para(f.desc) + mixHtml(f) + (divG(f) ? `<p>분할 중량 ${qty(divG(f))}g</p>` : '') + (String(f.reason || '').trim() ? `<h4>이 제품을 선택한 이유</h4>${list(f.reason, 'ul')}` : ''))}
      ${sec('제품 테스트와 매장 준비물', (f.prep ? `<p><b>${f.prep === 'no' ? '매장에서 새로 준비할 것이 없습니다.' : '매장에서 새로 준비할 것이 있습니다.'}</b></p>` : '') + list(f.prepT, 'ul') + para(f.test) + ((d.photos || []).length ? `<div class="pf-imgs">${d.photos.map((p) => `<figure><img src="${esc(p.url)}" alt="${esc(p.name)}"><figcaption>${u(p.name.replace(/\.[^.]+$/, ''))}</figcaption></figure>`).join('')}</div>` : ''))}
      ${sec('수익성', costHtml(f) + cmpHtml(f) + para(f.costT))}
      ${sec('시중 판매가', mkHtml(f) + para(f.mkT))}
      ${sec('수요', para(f.dmB) + dmHtml(f) + list(f.dmT, 'ul'))}
      ${sec('위험 요인', pairHtml(f.risk, '위험', '내용과 대응'))}
      ${sec('진행안', list(f.plan, 'ol'))}
      ${sec('정식 생산 기준', pairHtml(f.crit, '항목', '기준'))}
      ${sec('자료 기준', list(f.basis, 'ul'))}
    </article>`;
  }
  function print(d) {
    style(); let a = document.getElementById('pfPrint'); if (!a) { a = document.createElement('div'); a.id = 'pfPrint'; a.className = 'ppx'; document.body.appendChild(a); }
    a.innerHTML = view(d, true); document.body.classList.add('pf-printing');
    const old = document.title; document.title = d.title;
    const done = () => { document.body.classList.remove('pf-printing'); a.innerHTML = ''; document.title = old; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    Promise.all([...a.querySelectorAll('img')].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = r; i.onerror = r; setTimeout(r, 8000); })))).then(() => window.print());
  }

  // ---------- 쓰는 화면 ----------
  const MANF = [['name', '제품명', 't'], ['batchEa', '1배합 생산 개수'], ['pkEa', '1PK 입수량'], ['mat', '1배합 원재료비 (원)'], ['labor', '1배합 인건비 (원)'], ['factor', '인건비 보정계수'], ['fixed', '고정비 비율 (%)'], ['eaCost', '1개당 총생산원가 (세부를 모를 때만)'], ['rel', '바로가 출고가 1개 (원)'], ['comm', '매장 수수료 (%)'], ['gontran', '곤트란 판매가 (원)']];
  const TABLES = { // 칸: [열쇠, 이름, 종류(t 글자·n 숫자·c 계산), 너비]
    mix: { cols: [['n', '재료', 't', 40], ['kg', '중량 (kg)', 'n', 20], ['memo', '비고', 't', 40]], add: '재료 추가' },
    mk: { wide: 1, cols: [['n', '제품 (판매처)', 't', 24], ['url', '상품 주소 (선택)', 't', 20], ['g', '1개 중량 (g)', 'n', 11], ['q', '묶음 개수', 'n', 11], ['p', '판매가 (원)', 'n', 12], ['ea', '1개당', 'c', 10], ['g100', '100g당', 'c', 10]], add: '제품 추가' },
    dm: { cols: [['n', '매장', 't', 44], ['q', '판매 개수', 'n', 24], ['p', '평균 결제 단가 (원)', 'n', 28]], add: '매장 추가' },
    risk: { cols: [['n', '위험', 't', 28], ['t', '내용과 대응', 'a', 72]], add: '위험 추가' }, crit: { cols: [['n', '항목', 't', 28], ['t', '기준', 't', 72]], add: '기준 추가' },
  };
  const get = (o, p) => p.split('.').reduce((x, k) => (x == null ? x : x[k]), o), set = (o, p, v) => { const ks = p.split('.'), l = ks.pop(); ks.reduce((x, k) => (x[k] == null ? (x[k] = {}) : x[k]), o)[l] = v; };
  const comma = (s) => { const m = String(s ?? '').replace(/[^\d.\-]/g, '').match(/^(-?)(\d*)(\.\d*)?/); return m ? m[1] + (m[2] ? Number(m[2]).toLocaleString('ko-KR') : '') + (m[3] || '') : ''; };
  const blank = () => ({ code: '', launch: '', verdict: '', sum: '', points: '', bg: '', bgT: { cols: 3, head: {}, rows: [] }, desc: '', mix: [{}, {}, {}], divG: null, reason: '', prep: '', prepT: '', test: '', cost: null, cmp: [], costT: '', mkDate: '', mk: [{}, {}, {}], mkT: '', dmB: '', dm: [{}], dmT: '', risk: [{ n: '품질' }, { n: '알레르기' }, { n: '포장 단위' }], plan: '', crit: [{ n: '판매' }, { n: '원가' }], basis: '' });

  /* o = { root, title(처음 제목), data(고칠 때), files, staff, author, target, signers, signed(이미 받은 결재 수), limit, canFiles, allNote, comm(매장 수수료 기본값),
           erp: null | { list() → [{code,name}], cost(code) → 원가, mix(code) → {divG, mix} }, fileUrl(f), size(b), toast(m,bad), save(payload) → 번호, upload(번호, f), drop(id), done(번호), cancel() } */
  function edit(o) {
    style(); const F = o.data ? JSON.parse(JSON.stringify(o.data)) : blank(), base = blank(); Object.keys(base).forEach((k) => { if (F[k] === undefined) F[k] = base[k]; });
    let title = o.title || '', all = !o.target || o.target === 'all'; const picked = new Set(all ? [] : o.target), signers = new Set(o.signers || []), files = (o.files || []).slice(), add = [], drop = new Set(), root = o.root;
    const fld = (k, l, t, x) => { const v = k === '$title' ? title : get(F, k), id = 'pf_' + k.replace(/[^\w]/g, '_');
      return `<div class="pf-f"><label for="${id}">${l}</label>${t === 'a' ? `<textarea id="${id}" data-k="${k}" rows="${x || 3}" maxlength="4000">${esc(v)}</textarea>` : `<input id="${id}" data-k="${k}" ${t === 'n' ? 'data-n="1" inputmode="decimal" class="r"' : ''} type="${t === 'd' ? 'date' : 'text'}" maxlength="${k === '$title' ? 100 : 500}" value="${esc(t === 'n' ? comma(v) : v)}">`}</div>`; };
    const cell = (k, c, v, i) => (c[2] === 'c' ? `<td class="calc" data-calc="${k}.${i}.${c[0]}">-</td>` : `<td>${c[2] === 'a' ? `<textarea rows="2" maxlength="4000" data-k="${k}.${i}.${c[0]}" aria-label="${c[1]}">${esc(v)}</textarea>` : `<input type="text" maxlength="500" data-k="${k}.${i}.${c[0]}" aria-label="${c[1]}" ${c[2] === 'n' ? 'data-n="1" inputmode="decimal" class="r"' : ''} value="${esc(c[2] === 'n' ? comma(v) : v)}">`}</td>`);
    const table = (k) => { const t = TABLES[k], rows = F[k] || (F[k] = []); return `<div class="pf-tw"><table class="pf-et${t.wide ? ' wide' : ''}"><thead><tr>${t.cols.map((c) => `<th style="width:${c[3]}%">${c[1]}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map((r, i) => `<tr>${t.cols.map((c) => cell(k, c, r[c[0]], i)).join('')}<td><button type="button" class="pf-x" data-rm="${k}.${i}">빼기</button></td></tr>`).join('')}</tbody></table></div><button type="button" class="btn sm" data-add="${k}">${t.add}</button>`; };
    const free = () => { const t = F.bgT, hs = ['a', 'b', 'c', 'd', 'e'].slice(0, t.cols || 3); if (!t.rows.length) return '<button type="button" class="btn sm" data-free="new">표 넣기</button>';
      return `<div class="pf-tw"><table class="pf-et"><thead><tr>${hs.map((k, i) => `<th><input type="text" maxlength="60" data-k="bgT.head.${k}" aria-label="${i + 1}번째 칸 이름" placeholder="칸 이름" value="${esc((t.head || {})[k])}"></th>`).join('')}<th></th></tr></thead><tbody>${t.rows.map((r, i) => `<tr>${hs.map((k) => cell('bgT.rows', [k, '값', 't'], r[k], i)).join('')}<td><button type="button" class="pf-x" data-rm="bgT.rows.${i}">빼기</button></td></tr>`).join('')}</tbody></table></div><button type="button" class="btn sm" data-add="bgT.rows">줄 추가</button> ${hs.length < 5 ? '<button type="button" class="btn sm" data-free="1">칸 추가</button>' : ''} ${hs.length > 2 ? '<button type="button" class="btn sm" data-free="-1">마지막 칸 빼기</button>' : ''}`; };
    const man = (k) => `<div class="pf-g">${MANF.map(([a, l, t]) => fld(`${k}.${a}`, l, t || 'n')).join('')}</div>`;
    const sel = (id, cur, first) => `<select id="${id}" data-noi18n><option value="">${first}</option>${o.erp.list().map((p) => `<option value="${esc(p.code)}"${p.code === cur ? ' selected' : ''}>${esc(p.code)} ${esc(p.name)}</option>`).join('')}</select>`;
    const costEd = () => { const c = F.cost, erp = c && c.src === 'erp';
      return `${o.erp ? `<div class="pf-f"><label for="pfItem">신제품 품목 (제품단가에 등록된 품목)</label>${sel('pfItem', erp ? c.code : '', o.erp.list().length ? '품목 선택' : '제품단가 자료를 불러오는 중입니다')}</div>` : ''}
        ${erp ? `<div class="pf-cks" style="margin-bottom:8px"><span class="sub"><span data-noi18n>${esc(c.at)}</span> 원가로 고정했습니다.</span>${o.erp ? '<button type="button" class="btn sm" id="pfRe">원가 다시 불러오기</button><button type="button" class="btn sm" id="pfMix">레시피에서 배합 불러오기</button>' : ''}<button type="button" class="btn sm" id="pfClr">원가 비우기</button></div>` : `${o.erp ? '<div class="sub" style="margin-bottom:8px">제품단가에 아직 없는 제품이면 아래 칸에 직접 넣으세요.</div>' : ''}${man('cost')}`}
        <div class="pf-doc" data-out="cost"></div>
        <div class="pf-l" style="font-size:12px;font-weight:700;margin:14px 0 6px">비교할 기존 제품 (3개까지)</div>
        ${(F.cmp || []).map((x, i) => `<div style="border-top:1px solid var(--line2);padding-top:10px;margin-bottom:6px">${x.src === 'erp' ? `<div class="pf-cks"><b data-noi18n>${esc(x.name)}</b><span class="sub" data-noi18n>${esc(x.at)}</span>` : `<div class="pf-g">${[['name', '제품명', 't'], ['eaCost', '1개당 총생산원가 (원)', 'n'], ['rel', '바로가 출고가 1개 (원)', 'n'], ['comm', '매장 수수료 (%)', 'n'], ['gontran', '곤트란 판매가 (원)', 'n']].map(([a, l, t]) => fld(`cmp.${i}.${a}`, l, t)).join('')}</div><div>`}<button type="button" class="pf-x" data-rm="cmp.${i}">빼기</button></div></div>`).join('')}
        ${(F.cmp || []).length < 3 ? (o.erp ? `<div class="pf-f">${sel('pfCmp', '', '비교할 품목 추가')}</div>` : '<button type="button" class="btn sm" id="pfCmpM">비교 제품 추가</button>') : ''}<div class="pf-doc" data-out="cmp"></div>`; };
    const fileRows = () => [...files.filter((f) => !drop.has(f.id)).map((f) => `<li><span data-noi18n>${esc(f.name)}</span><span class="sub">${o.size(f.size)}</span><button type="button" class="pf-x" data-fd="${esc(f.id)}">빼기</button></li>`), ...add.map((f, i) => `<li><span data-noi18n>${esc(f.name)}</span><span class="sub">${o.size(f.size)} · 새로 올림</span><button type="button" class="pf-x" data-fu="${i}">빼기</button></li>`)].join('');
    const cks = (cls, l, s) => `<div class="pf-cks" data-noi18n>${l.map((x) => `<label><input type="checkbox" class="${cls}" value="${esc(x.email)}"${s.has(x.email) ? ' checked' : ''}>${esc(x.name)}</label>`).join('')}</div>`;
    const box = (id, h) => `<div data-box="${id}">${h}</div>`;
    root.innerHTML = `<div class="pf-edit" id="pfEdit"><div class="bar"><div><h2 style="margin:0">신제품 출시 양식</h2><div class="sub">비운 항목은 문서에 나오지 않습니다. 제목만 있으면 저장할 수 있습니다.</div></div></div>
      <section class="pf-sec"><h3>기본 정보</h3>${fld('$title', '제목', 't')}<div class="pf-g">${fld('code', '품목코드', 't')}${fld('launch', '출시 희망일', 'd')}</div></section>
      <section class="pf-sec"><h3>결론</h3><div class="pf-f"><label for="pf_verdict">판단</label><select id="pf_verdict" data-k="verdict"><option value="">고르세요</option>${Object.entries(VERDICT).map(([k, v]) => `<option value="${k}"${F.verdict === k ? ' selected' : ''}>${v}</option>`).join('')}</select></div>${fld('sum', '한 줄 결론', 'a', 2)}${fld('points', '핵심 근거 (한 줄에 하나씩)', 'a', 5)}</section>
      <section class="pf-sec"><h3>개발 배경</h3>${fld('bg', '왜 만드는지 (예: 남는 재료 활용, 매장 요청)', 'a', 4)}${box('bgT', free())}</section>
      <section class="pf-sec"><h3>제품 개요</h3>${fld('desc', '어떤 제품인지', 'a', 2)}${box('mix', table('mix'))}<div class="sub" data-out="mixsum" style="margin:6px 0 10px"></div><div class="pf-g">${fld('divG', '분할 중량 1개 (g)', 'n')}</div>${fld('reason', '이 제품을 선택한 이유 (한 줄에 하나씩)', 'a', 3)}</section>
      <section class="pf-sec"><h3>제품 테스트와 매장 준비물</h3><div class="pf-f"><label for="pf_prep">매장에서 새로 준비할 것</label><select id="pf_prep" data-k="prep"><option value="">고르세요</option><option value="no"${F.prep === 'no' ? ' selected' : ''}>없음</option><option value="yes"${F.prep === 'yes' ? ' selected' : ''}>있음</option></select></div>${fld('prepT', '틀·도구·재료 설명 (한 줄에 하나씩)', 'a', 3)}${fld('test', '테스트 결과', 'a', 3)}
        <div class="pf-f"><div class="pf-l">사진과 첨부 파일 (하나에 ${o.limit.mb}MB까지, ${o.limit.files}개까지. 사진은 문서 안에 보입니다)</div>${o.canFiles ? `<input type="file" id="pfFile" multiple accept="${Object.keys(TYPES).map((x) => '.' + x).join(',')}" style="display:none"><button type="button" class="btn" id="pfPick">파일 업로드</button>` : '<div class="sub">파일 저장소가 연결되지 않아 파일을 올릴 수 없습니다.</div>'}<ul class="pf-files" id="pfFl"></ul></div></section>
      <section class="pf-sec"><h3>수익성</h3>${box('cost', costEd())}${fld('costT', '수익성 설명', 'a', 3)}</section>
      <section class="pf-sec"><h3>시중 판매가</h3><div class="pf-g">${fld('mkDate', '조사한 날', 'd')}</div>${box('mk', table('mk'))}<div class="sub" data-out="mkavg" style="margin:8px 0 10px"></div>${fld('mkT', '설명 (품절, 배송비 포함 여부 등)', 'a', 2)}</section>
      <section class="pf-sec"><h3>수요</h3>${fld('dmB', '자료 기준 (예: 운영팀 ERP 11월 POS)', 't')}${box('dm', table('dm'))}${fld('dmT', '수요에 대한 판단 (한 줄에 하나씩)', 'a', 3)}</section>
      <section class="pf-sec"><h3>위험 요인</h3>${box('risk', table('risk'))}</section>
      <section class="pf-sec"><h3>진행안</h3>${fld('plan', '할 일 (한 줄에 하나씩, 순서대로)', 'a', 4)}<div class="pf-l" style="font-size:12px;font-weight:700;margin-bottom:6px">정식 생산 기준</div>${box('crit', table('crit'))}</section>
      <section class="pf-sec"><h3>자료 기준</h3>${fld('basis', '숫자의 출처와 제외한 자료 (한 줄에 하나씩)', 'a', 3)}</section>
      <section class="pf-sec"><h3>결재와 확인</h3><div class="pf-f"><div class="pf-l">결재자 (5명까지. 고르지 않으면 '작성 중'으로 저장됩니다)</div>${cks('pfSg', o.staff.filter((s) => s.email !== o.author), signers)}</div>
        <div class="pf-f"><div class="pf-l">확인 대상</div><div class="seg"><button type="button" data-tg="all" class="${all ? 'on' : ''}">전체</button><button type="button" data-tg="pick" class="${all ? '' : 'on'}">확인 대상 선택</button></div><div class="sub" id="pfTn" style="margin:6px 0"></div><div id="pfTb"${all ? ' style="display:none"' : ''}>${cks('pfTg', o.staff, picked)}</div></div></section>
      <div class="pf-bar"><span class="pf-msg" id="pfMsg" role="status"></span><span class="grow"></span><button type="button" class="btn" id="pfCancel">취소</button><button type="button" class="btn" id="pfPrev">미리보기</button><button type="button" class="btn pri save" id="pfSave">저장</button></div></div><div id="pfPv" style="display:none"></div>`;
    const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)], ed = $('#pfEdit'), msg = (t) => { $('#pfMsg').textContent = t || ''; };
    const mark = () => { dirty = true; }, out = (k, h) => { const e = root.querySelector(`[data-out="${k}"]`); if (e) e.innerHTML = h; };
    const calc = () => { out('cost', costHtml(F)); out('cmp', cmpHtml(F)); out('mixsum', mixSum(F) ? `합계 ${qty(mixSum(F))}kg` : '');
      (F.mk || []).forEach((r, i) => { const c = mkCalc(r); [['ea', c.ea], ['g100', c.g100]].forEach(([k, v]) => { const e = root.querySelector(`[data-calc="mk.${i}.${k}"]`); if (e) e.textContent = won(v); }); });
      const a = avg(some(F.mk).map((r) => mkCalc(r).ea)); out('mkavg', a != null ? `1개당 평균 ${won(a)}` : ''); };
    const box2 = { cost: costEd, bgT: free }; const redraw = (k) => { root.querySelector(`[data-box="${k}"]`).innerHTML = (box2[k] || (() => table(k)))(); if (k === 'cost') bindCost(); calc(); };
    const put = (k, v) => { set(F, k, v); const e = root.querySelector(`[data-k="${k}"]`); if (e) e.value = v == null ? '' : e.dataset.n ? comma(v) : v; };
    const loadMix = (code, ask) => { const m = o.erp && o.erp.mix(code); if (!m || !m.mix.length) { if (ask) o.toast('이 품목의 레시피를 찾지 못했습니다', true); return; } if (ask && some(F.mix).length && !window.confirm('지금 적은 배합을 레시피의 배합으로 바꿀까요?')) return; F.mix = m.mix; if (m.divG) put('divG', m.divG); redraw('mix'); mark(); };
    const pull = (code) => { const c = o.erp.cost(code); if (!c) { o.toast('제품단가 자료를 아직 불러오지 못했습니다. 잠시 뒤 다시 해 주세요', true); return null; } return Object.assign(c, { src: 'erp' }); };
    function bindCost() {
      const on = (s, f, ev) => { const e = $(s); if (e) e[ev || 'onclick'] = f; };
      on('#pfItem', (e) => { const code = e.target.value; if (!code) return; const c = pull(code); if (!c) { e.target.value = ''; return; } F.cost = c; put('code', code); if (!title) { title = c.name; $('[data-k="$title"]').value = title; } if (!some(F.mix).length) loadMix(code); mark(); redraw('cost'); }, 'onchange');
      on('#pfRe', () => { const c = pull(F.cost.code); if (!c) return; F.cost = c; F.cmp = (F.cmp || []).map((x) => (x.src === 'erp' && o.erp.cost(x.code) ? pull(x.code) : x)); mark(); redraw('cost'); o.toast('지금 원가로 바꿨습니다. 저장해야 반영됩니다'); });
      on('#pfMix', () => loadMix(F.cost.code, true)); on('#pfClr', () => { F.cost = null; if (o.comm) F.cost = { comm: o.comm }; mark(); redraw('cost'); });
      on('#pfCmp', (e) => { const c = e.target.value && pull(e.target.value); if (c) { F.cmp = [...(F.cmp || []), c]; mark(); } redraw('cost'); }, 'onchange'); on('#pfCmpM', () => { F.cmp = [...(F.cmp || []), { comm: o.comm || null }]; mark(); redraw('cost'); });
    }
    if (!F.cost && o.comm) { F.cost = { comm: o.comm }; redraw('cost'); }
    ed.addEventListener('input', (e) => { const t = e.target, k = t.dataset.k; if (!k) return; mark();
      if (t.dataset.n) { const tail = t.value.length - t.selectionStart; t.value = comma(t.value); const p = Math.max(0, t.value.length - tail); t.setSelectionRange(p, p); set(F, k, n0(t.value.replace(/,/g, ''))); } else if (k === '$title') title = t.value; else set(F, k, t.value);
      calc(); });
    ed.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.add) { const l = get(F, d.add); if (l.length >= 60) { o.toast('표 하나에는 60줄까지 넣을 수 있습니다', true); return; } l.push({}); redraw(d.add.split('.')[0]); mark(); }
      else if (d.rm) { const p = d.rm.split('.'), i = Number(p.pop()); get(F, p.join('.')).splice(i, 1); redraw(p[0] === 'cmp' ? 'cost' : p[0]); mark(); }
      else if (d.free) { if (d.free === 'new') F.bgT.rows = [{}, {}]; else F.bgT.cols = (F.bgT.cols || 3) + Number(d.free); redraw('bgT'); mark(); }
      else if (d.tg) { all = d.tg === 'all'; $$('[data-tg]').forEach((x) => x.classList.toggle('on', x === b)); $('#pfTb').style.display = all ? 'none' : ''; tn(); mark(); }
      else if (d.fd) { drop.add(d.fd); fl(); mark(); } else if (d.fu) { add.splice(Number(d.fu), 1); fl(); mark(); } });
    ed.addEventListener('change', (e) => { const t = e.target; if (t.classList.contains('pfSg')) { if (t.checked && signers.size >= 5) { t.checked = false; o.toast('결재자는 5명까지 고를 수 있습니다', true); return; } t.checked ? signers.add(t.value) : signers.delete(t.value); mark(); } else if (t.classList.contains('pfTg')) { t.checked ? picked.add(t.value) : picked.delete(t.value); tn(); mark(); } });
    const tn = () => { $('#pfTn').textContent = all ? o.allNote : `고른 사람 ${picked.size}명에게만 확인을 받습니다.`; }, fl = () => { $('#pfFl').innerHTML = fileRows(); };
    if ($('#pfPick')) { $('#pfPick').onclick = () => $('#pfFile').click(); $('#pfFile').onchange = (e) => { const bad = [];
      [...e.target.files].forEach((f) => { const type = TYPES[extOf(f.name)]; if (!type) bad.push(`${f.name}: 올릴 수 없는 형식`); else if (f.size > o.limit.mb * 1048576) bad.push(`${f.name}: ${o.limit.mb}MB 초과`); else if (files.length - drop.size + add.length >= o.limit.files) bad.push(`${f.name}: ${o.limit.files}개 초과`); else add.push({ blob: f.slice(0, f.size, type), type, name: String(f.name).slice(0, 120), size: f.size }); });
      e.target.value = ''; fl(); mark(); msg(bad.length ? `올리지 않은 파일 — ${bad.join(' / ')}` : ''); }; }
    $('#pfCancel').onclick = () => { if (dirty && !window.confirm('저장하지 않은 내용이 있습니다. 닫을까요?')) return; dirty = false; o.cancel(); };
    $('#pfPrev').onclick = () => { const urls = add.filter((f) => isImg(f.type)).map((f) => ({ name: f.name, url: URL.createObjectURL(f.blob) })), pv = $('#pfPv');
      pv.innerHTML = `<div class="pf-edit"><div class="bar"><button type="button" class="btn" id="pfBk">‹ 계속 쓰기</button><span class="sub">미리보기입니다. 아직 저장되지 않았습니다.</span></div><div class="pf-sec"><h2 style="margin:0 0 10px">${u(title || '제목 없음')}</h2>${view({ form: F, photos: [...files.filter((f) => !drop.has(f.id) && isImg(f.type)).map((f) => ({ name: f.name, url: o.fileUrl(f) })), ...urls] })}</div></div>`;
      ed.style.display = 'none'; pv.style.display = ''; window.scrollTo(0, 0); $('#pfBk').onclick = () => { urls.forEach((x) => URL.revokeObjectURL(x.url)); pv.innerHTML = ''; pv.style.display = 'none'; ed.style.display = ''; }; };
    $('#pfSave').onclick = async () => { title = title.trim();
      if (!title) { msg('제목을 넣어 주세요'); $('[data-k="$title"]').focus(); return; } if (!all && !picked.size) { msg('확인 대상을 한 명 이상 고르거나 전체로 두세요'); return; }
      const keep = (l) => some(l), data = Object.assign({}, F, { mix: keep(F.mix), mk: keep(F.mk), dm: keep(F.dm), risk: some(F.risk).filter((r) => String(r.t || '').trim() || !['품질', '알레르기', '포장 단위'].includes(r.n)), crit: some(F.crit).filter((r) => String(r.t || '').trim() || !['판매', '원가'].includes(r.n)), cmp: (F.cmp || []).filter((c) => c.name), bgT: Object.assign({}, F.bgT, { rows: keep(F.bgT.rows) }) });
      if (o.signed && (add.length || drop.size || title !== o.title || JSON.stringify(data) !== JSON.stringify(o.data)) && !window.confirm('내용을 바꾸면 이미 받은 승인·반려가 지워지고 결재를 다시 받습니다. 저장할까요?')) return;
      const b = $('#pfSave'); b.disabled = true; msg('저장하는 중…');
      try { const id = await o.save({ title, target: all ? 'all' : [...picked], signers: [...signers], form: { kind: 'newproduct', data } }), failed = [];
        for (const x of drop) { try { await o.drop(x); } catch (e) { failed.push(`삭제 실패: ${e.message}`); } }
        for (let i = 0; i < add.length; i++) { msg(`파일 올리는 중 ${i + 1} / ${add.length}`); try { await o.upload(id, add[i]); } catch (e) { failed.push(`${add[i].name}: ${e.message}`); } }
        dirty = false; o.toast(failed.length ? `내용은 저장했지만 파일 ${failed.length}건을 처리하지 못했습니다. [수정]에서 다시 올려 주세요 (${failed[0]})` : '저장했습니다', !!failed.length); await o.done(id);
      } catch (e) { b.disabled = false; msg(e.message); } };
    bindCost(); tn(); fl(); calc(); dirty = false; window.scrollTo(0, 0);
    // 제품단가 자료가 아직 오지 않았으면, 오는 대로 품목 목록을 채움(칸에 쓰던 중이면 기다림)
    if (o.erp && !o.erp.list().length) { const tm = setInterval(() => { if (!ed.isConnected) { clearInterval(tm); return; } const bx = root.querySelector('[data-box="cost"]'); if (o.erp.list().length && !bx.contains(document.activeElement)) { clearInterval(tm); redraw('cost'); } }, 1000); }
  }
  window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  window.ProposalForm = { edit, view, print, chip, cost, isDirty: () => dirty && !!document.getElementById('pfEdit'), leave: () => { dirty = false; } };
})();
