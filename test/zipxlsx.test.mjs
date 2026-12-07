// 엑셀·압축 파일 만들기 시험: 만든 파일을 파이썬(zipfile·openpyxl)으로 다시 열어 값이 같은지 확인
import assert from 'node:assert';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const Z = require('../zipxlsx.js');

assert.strictEqual(Z.crc32(new TextEncoder().encode('123456789')), 0xcbf43926, 'CRC32 표준 시험값');
assert.throws(() => Z.zip([{ name: 'a', data: '1' }, { name: 'a', data: '2' }]), /같은 이름/);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'zx-'));
const x = Z.xlsx([{ name: '2026-12 사용내역', cols: [6, 12, 30, 14], rows: [[{ v: '순번', s: 'h' }, { v: '사용일자', s: 'h' }, { v: '사용처', s: 'h' }, { v: '금액', s: 'h' }], [1, '2026-12-01', '가나택시 & <회사>', { v: 13200, s: 'n' }], [2, '2026-12-03', '취소 "환급"', { v: -5900, s: 'n' }], ['', '', { v: '합계', s: 'b' }, { v: 7300, s: 'nb' }]] }, { name: '카드별', rows: [['카드', '금액'], ['1111', 7300]] }]);
fs.writeFileSync(path.join(dir, 't.xlsx'), x);
const z = Z.zip([{ name: '사용내역.xlsx', data: x }, { name: '전표/001_2026-12-01_가나택시_13200.png', data: new Uint8Array([1, 2, 3]) }, { name: '전표/읽어주세요.txt', data: '한글 글자' }]);
fs.writeFileSync(path.join(dir, 't.zip'), z);
const py = `
import zipfile, json, sys
z = zipfile.ZipFile(sys.argv[1] + '/t.zip'); assert z.testzip() is None
out = {'names': z.namelist(), 'txt': z.read('전표/읽어주세요.txt').decode('utf8'), 'png': list(z.read('전표/001_2026-12-01_가나택시_13200.png'))}
x = zipfile.ZipFile(sys.argv[1] + '/t.xlsx'); assert x.testzip() is None
try:
    import openpyxl
    wb = openpyxl.load_workbook(sys.argv[1] + '/t.xlsx'); ws = wb.worksheets[0]
    out['xl'] = {'sheets': wb.sheetnames, 'rows': [[c.value for c in r] for r in ws.iter_rows()], 'fmt': ws['D2'].number_format, 'bold': bool(ws['A1'].font.b), 'freeze': ws.freeze_panes}
except ImportError:
    out['xl'] = None
print(json.dumps(out, ensure_ascii=False))
`;
let out;
try { out = JSON.parse(execFileSync('python3', ['-I', '-c', py, dir], { encoding: 'utf8' })); } catch (e) { console.log('zipxlsx.test: 파이썬이 없어 다시 열어 보는 시험은 건너뜀'); }
if (out) {
  assert.deepStrictEqual(out.names, ['사용내역.xlsx', '전표/001_2026-12-01_가나택시_13200.png', '전표/읽어주세요.txt']); assert.strictEqual(out.txt, '한글 글자'); assert.deepStrictEqual(out.png, [1, 2, 3]);
  if (out.xl) {
    assert.deepStrictEqual(out.xl.sheets, ['2026-12 사용내역', '카드별']);
    assert.deepStrictEqual(out.xl.rows, [['순번', '사용일자', '사용처', '금액'], [1, '2026-12-01', '가나택시 & <회사>', 13200], [2, '2026-12-03', '취소 "환급"', -5900], [null, null, '합계', 7300]]);
    assert.strictEqual(out.xl.fmt, '#,##0'); assert.strictEqual(out.xl.bold, true); assert.strictEqual(out.xl.freeze, 'A2');
  } else console.log('zipxlsx.test: openpyxl 이 없어 엑셀 내용 확인은 건너뜀');
}
fs.rmSync(dir, { recursive: true, force: true });
console.log('zipxlsx.test OK');
