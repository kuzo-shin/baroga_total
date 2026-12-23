// [VERSION: proposal_approve.js(서버) v1.0 - 2026-12-23 신규: 대표 승인. 바로가 ERP와 운영팀 ERP가 같은 파일을 씀 — 고치면 두 저장소에 똑같이 넣을 것]
// ============================================================================
// 제안서의 '대표 승인' (proposal.js 가 불러 씀)
//  - 대표 계정은 한 명. 코드에 적지 않고 DB(proposal_settings 의 ceo)에 두며 관리자가 제안서 화면에서 지정
//  - 대표는 모든 제안서에 [승인완료]를 누를 수 있음(확인 대상·결재자가 아니어도, 작성 중인 양식도). 확인·결재와 따로 남고 취소할 수 있음
//  - 승인한 뒤 제목·설명·내용·파일이 바뀌면 '승인 후 내용이 바뀜'으로 보이고 다시 승인받음. 확인 대상만 바꾼 것은 해당 없음
// ============================================================================
export const APPROVE_SCHEMA = [
  'CREATE TABLE IF NOT EXISTS proposal_approvals (proposal_id INTEGER PRIMARY KEY, email TEXT NOT NULL, at TEXT NOT NULL, title TEXT NOT NULL, note TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS proposal_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)',
];
export function approveStore({ DB, fail, nowKst, email, log }) {
  const ceo = async () => { const r = await DB.prepare("SELECT value FROM proposal_settings WHERE key = 'ceo'").first(); return r ? r.value : ''; };
  const out = (p, a) => (a ? { email: a.email, at: a.at, stale: (p.files_at || p.created_at) > a.at || a.title !== p.title || a.note !== (p.note || '') } : null);
  const needCeo = async () => { if (!email || (await ceo()) !== email) throw fail(403, '승인은 대표 계정만 할 수 있습니다'); };
  const old = (pid) => DB.prepare('SELECT * FROM proposal_approvals WHERE proposal_id = ?').bind(pid).first();
  return {
    ceo, out,
    async all() { const o = {}; (await DB.prepare('SELECT * FROM proposal_approvals').all()).results.forEach((a) => { o[a.proposal_id] = a; }); return o; },
    one: old,
    async approve(p, b) {
      await needCeo();
      if (Number(b.rev) !== p.rev || String(b.files_at || '') !== String(p.files_at || p.created_at)) throw fail(409, '보시는 동안 내용이 바뀌었습니다. 다시 열어 확인한 뒤 승인해 주세요');
      const a = await old(p.id), at = nowKst();
      if (a && !out(p, a).stale) return { ok: true, at: a.at, already: true };
      await DB.batch([DB.prepare('INSERT OR REPLACE INTO proposal_approvals (proposal_id, email, at, title, note) VALUES (?, ?, ?, ?, ?)').bind(p.id, email, at, p.title, p.note || ''), log('proposal.approve', `proposal|${p.id}`, a ? { at: a.at } : null, { at, title: p.title })]);
      return { ok: true, at };
    },
    async cancel(p) {
      await needCeo(); const a = await old(p.id); if (!a) return { ok: true, none: true };
      await DB.batch([DB.prepare('DELETE FROM proposal_approvals WHERE proposal_id = ?').bind(p.id), log('proposal.approve.cancel', `proposal|${p.id}`, { at: a.at, title: p.title }, null)]);
      return { ok: true };
    },
    async setCeo(v, known) {
      const e = String(v || '').trim().toLowerCase(), before = await ceo();
      if (e && !known.has(e)) throw fail(400, '목록에 있는 계정만 대표로 지정할 수 있습니다');
      if (e !== before) await DB.batch([e ? DB.prepare("INSERT OR REPLACE INTO proposal_settings (key, value) VALUES ('ceo', ?)").bind(e) : DB.prepare("DELETE FROM proposal_settings WHERE key = 'ceo'"), log('proposal.ceo', '대표 계정', { email: before }, { email: e })]);
      return { ok: true, email: e };
    },
    deleteStmts: (pid) => [DB.prepare('DELETE FROM proposal_approvals WHERE proposal_id = ?').bind(pid)],
  };
}
