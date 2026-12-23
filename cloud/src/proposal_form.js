// [VERSION: proposal_form.js(서버) v1.1 - 2026-12-23 결재를 양식이 아닌 일반 제안서에도 씀(결재자를 고른 문서만) / proposal_form.js(서버) v1.0 - 2026-12-23 신규: 신제품 출시 양식 저장 + 결재(승인·반려). 바로가 ERP와 운영팀 ERP가 같은 파일을 씀 — 고치면 두 저장소에 똑같이 넣을 것]
// ============================================================================
// 제안서 메뉴의 '신제품 출시 양식' (proposal.js 가 불러 씀)
//  - 양식 내용은 JSON 한 덩어리(proposal_forms). 화면이 계산에 쓰는 값만 담고, 원가는 저장할 때의 값으로 고정됨
//  - 결재: 작성자가 고른 결재자(최대 5명)가 승인 또는 반려. 결재자가 없으면 '작성 중', 한 명이라도 반려면 '반려', 모두 승인하면 '승인'
//  - 내용·파일이 바뀌면 받은 결재는 지워지고 다시 받음(이전 결재는 결재 기록에 남음). 본 내용과 지금 내용이 다르면 결재를 막음(409)
// ============================================================================
export const FORM_SCHEMA = [
  'CREATE TABLE IF NOT EXISTS proposal_forms (proposal_id INTEGER PRIMARY KEY, kind TEXT NOT NULL, data TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS proposal_signs (proposal_id INTEGER NOT NULL, email TEXT NOT NULL, ord INTEGER NOT NULL DEFAULT 0, verdict TEXT, memo TEXT, at TEXT, PRIMARY KEY (proposal_id, email))',
  'CREATE TABLE IF NOT EXISTS proposal_sign_log (id INTEGER PRIMARY KEY AUTOINCREMENT, proposal_id INTEGER NOT NULL, email TEXT NOT NULL, verdict TEXT NOT NULL, memo TEXT, at TEXT NOT NULL)',
  'CREATE INDEX IF NOT EXISTS proposal_sign_log_p ON proposal_sign_log (proposal_id)',
];
export const MAX_SIGNERS = 5;
const KINDS = ['newproduct'], MAX = { bytes: 100_000, str: 4000, arr: 60, keys: 60, depth: 6 };
// 결재 상태: draft 작성 중 · wait 결재 중 · ok 승인 · no 반려
export const signState = (signs) => (!signs.length ? 'draft' : signs.some((s) => s.verdict === 'no') ? 'no' : signs.every((s) => s.verdict === 'ok') ? 'ok' : 'wait');

// 모양만 검사: 글자·숫자·참거짓·배열·객체. 칸 이름은 영문 짧은 이름만
export function cleanForm(b, fail) {
  if (!b || typeof b !== 'object' || !KINDS.includes(b.kind) || !b.data || typeof b.data !== 'object' || Array.isArray(b.data)) throw fail(400, '양식 내용이 올바르지 않습니다');
  const walk = (v, d) => {
    if (v == null || typeof v === 'boolean') return v ?? null;
    if (typeof v === 'number') { if (!Number.isFinite(v)) throw fail(400, '양식의 숫자가 올바르지 않습니다'); return v; }
    if (typeof v === 'string') { if (v.length > MAX.str) throw fail(400, `한 칸에는 ${MAX.str}자까지 넣을 수 있습니다`); return v.replace(/\r\n/g, '\n'); }
    if (typeof v !== 'object' || d >= MAX.depth) throw fail(400, '양식 내용이 올바르지 않습니다');
    if (Array.isArray(v)) { if (v.length > MAX.arr) throw fail(400, `표 하나에는 ${MAX.arr}줄까지 넣을 수 있습니다`); return v.map((x) => walk(x, d + 1)); }
    const ks = Object.keys(v); if (ks.length > MAX.keys || ks.some((k) => !/^[A-Za-z][A-Za-z0-9]{0,19}$/.test(k))) throw fail(400, '양식 내용이 올바르지 않습니다');
    return Object.fromEntries(ks.map((k) => [k, walk(v[k], d + 1)]));
  };
  const data = JSON.stringify(walk(b.data, 0));
  if (new TextEncoder().encode(data).length > MAX.bytes) throw fail(413, '양식 내용이 너무 깁니다');
  return { kind: b.kind, data };
}

export function formStore({ DB, fail, nowKst, email, log }) {
  const signLog = (pid, who, verdict, memo, at) => DB.prepare('INSERT INTO proposal_sign_log (proposal_id, email, verdict, memo, at) VALUES (?, ?, ?, ?, ?)').bind(pid, who, verdict, memo || null, at);
  // 받은 결재를 지우고 다시 받게 함(지운 사실은 결재 기록에 남음)
  const resetStmts = (pid, at) => [
    DB.prepare("INSERT INTO proposal_sign_log (proposal_id, email, verdict, memo, at) SELECT proposal_id, ?, 'reset', NULL, ? FROM proposal_signs WHERE proposal_id = ? AND verdict IS NOT NULL LIMIT 1").bind(email, at, pid),
    DB.prepare('UPDATE proposal_signs SET verdict = NULL, memo = NULL, at = NULL WHERE proposal_id = ?').bind(pid),
  ];
  return {
    resetStmts,
    // 목록용: { 제안서 번호: { kind(양식이 아니면 null), signs } } — 양식이거나 결재자가 있는 제안서만
    async all() {
      const [f, s] = await Promise.all([DB.prepare('SELECT proposal_id, kind FROM proposal_forms').all(), DB.prepare('SELECT proposal_id, email, verdict FROM proposal_signs ORDER BY ord').all()]);
      const o = {}; f.results.forEach((x) => { o[x.proposal_id] = { kind: x.kind, signs: [] }; }); s.results.forEach((x) => { (o[x.proposal_id] || (o[x.proposal_id] = { kind: null, signs: [] })).signs.push(x); });
      return o;
    },
    async one(pid) {
      const [f, s, l] = await Promise.all([DB.prepare('SELECT kind, data FROM proposal_forms WHERE proposal_id = ?').bind(pid).first(),
        DB.prepare('SELECT email, verdict, memo, at FROM proposal_signs WHERE proposal_id = ? ORDER BY ord').bind(pid).all(), DB.prepare('SELECT email, verdict, memo, at FROM proposal_sign_log WHERE proposal_id = ? ORDER BY id').bind(pid).all()]);
      if (!f && !s.results.length && !l.results.length) return null;
      return { kind: f ? f.kind : null, data: f ? JSON.parse(f.data) : null, raw: f ? f.data : null, signs: s.results, log: l.results, state: signState(s.results) };
    },
    // 결재자 명단 검사. known = 고를 수 있는 이메일, author = 작성자(본인은 결재할 수 없음)
    signers(list, known, author) {
      if (list == null) return [];
      if (!Array.isArray(list)) throw fail(400, '결재자가 올바르지 않습니다');
      const out = [...new Set(list.map((e) => String(e || '').trim().toLowerCase()).filter(Boolean))];
      if (out.length > MAX_SIGNERS) throw fail(400, `결재자는 ${MAX_SIGNERS}명까지 고를 수 있습니다`);
      if (out.includes(author)) throw fail(400, '작성자 본인은 결재자가 될 수 없습니다');
      const bad = out.filter((e) => !known.has(e)); if (bad.length) throw fail(400, `결재자로 고를 수 없는 계정입니다: ${bad.slice(0, 3).join(', ')}`);
      return out;
    },
    // 저장 문장. changed = 내용이 바뀜(결재를 다시 받음)
    saveStmts(pid, form, signers, changed, at) {
      const keep = signers.length ? ` AND email NOT IN (${signers.map(() => '?').join(', ')})` : '';
      return [
        ...(form ? [DB.prepare('INSERT INTO proposal_forms (proposal_id, kind, data) VALUES (?, ?, ?) ON CONFLICT(proposal_id) DO UPDATE SET data = excluded.data').bind(pid, form.kind, form.data)] : []),
        ...(changed ? resetStmts(pid, at) : []),
        DB.prepare(`DELETE FROM proposal_signs WHERE proposal_id = ?${keep}`).bind(pid, ...signers),
        ...signers.map((e, i) => DB.prepare('INSERT INTO proposal_signs (proposal_id, email, ord) VALUES (?, ?, ?) ON CONFLICT(proposal_id, email) DO UPDATE SET ord = excluded.ord').bind(pid, e, i)),
      ];
    },
    deleteStmts: (pid) => ['proposal_sign_log', 'proposal_signs', 'proposal_forms'].map((t) => DB.prepare(`DELETE FROM ${t} WHERE proposal_id = ?`).bind(pid)),
    // 승인·반려(verdict ok/no) · 내 결재 취소(null)
    async sign(cur, b) {
      const pid = cur.id, mine = await DB.prepare('SELECT * FROM proposal_signs WHERE proposal_id = ? AND email = ?').bind(pid, email).first(), at = nowKst();
      if (!mine) throw fail(403, '이 문서의 결재자가 아닙니다');
      if (b.verdict == null) {
        if (!mine.verdict) return { ok: true, none: true };
        await DB.batch([DB.prepare('UPDATE proposal_signs SET verdict = NULL, memo = NULL, at = NULL WHERE proposal_id = ? AND email = ?').bind(pid, email), signLog(pid, email, 'cancel', null, at), log('proposal.sign.cancel', `proposal|${pid}`, { verdict: mine.verdict, memo: mine.memo, at: mine.at }, null)]);
        return { ok: true };
      }
      if (!['ok', 'no'].includes(b.verdict)) throw fail(400, '승인 또는 반려를 골라 주세요');
      if (Number(b.rev) !== cur.rev || String(b.files_at || '') !== String(cur.files_at || cur.created_at)) throw fail(409, '보시는 동안 내용이 바뀌었습니다. 다시 열어 확인한 뒤 결재해 주세요');
      const memo = String(b.memo || '').replace(/\r\n/g, '\n').trim().slice(0, 1000);
      if (b.verdict === 'no' && !memo) throw fail(400, '반려 사유를 적어 주세요');
      await DB.batch([
        DB.prepare('UPDATE proposal_signs SET verdict = ?, memo = ?, at = ? WHERE proposal_id = ? AND email = ?').bind(b.verdict, memo || null, at, pid, email), signLog(pid, email, b.verdict, memo, at),
        DB.prepare('INSERT OR REPLACE INTO proposal_acks (proposal_id, email, at) VALUES (?, ?, ?)').bind(pid, email, at), // 결재하면 확인도 한 것으로
        log(b.verdict === 'ok' ? 'proposal.sign.ok' : 'proposal.sign.no', `proposal|${pid}`, null, { title: cur.title, memo }),
      ]);
      return { ok: true, at };
    },
  };
}
