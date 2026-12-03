const d = require('docx');
const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, ShadingType, BorderStyle, LevelFormat, PageBreak } = d;
const FONT = 'Times New Roman';
const W = 9638; // A4, 2 cm margins

function runs(text, base = {}) {
  const out = [];
  text.split(/(\*\*[^*]+\*\*)/).forEach(s => {
    if (!s) return;
    if (s.startsWith('**') && s.endsWith('**')) out.push(new TextRun({ text: s.slice(2, -2), bold: true, font: FONT, ...base }));
    else out.push(new TextRun({ text: s, font: FONT, ...base }));
  });
  return out;
}
const P = (t, o = {}) => new Paragraph({ children: runs(t, o.run || {}), alignment: o.align || AlignmentType.JUSTIFIED, spacing: { before: o.before || 0, after: o.after ?? 60 }, keepNext: o.keepNext });
const C = (t, o = {}) => new Paragraph({ children: runs(t, o.run || {}), alignment: AlignmentType.CENTER, spacing: { before: o.before || 120, after: 120 }, keepNext: true });
const H = t => new Paragraph({ children: runs(t, { bold: true }), spacing: { before: 140, after: 60 }, keepNext: true });
const SUB = t => new Paragraph({ children: runs(t, { bold: true, italics: true }), spacing: { before: 120, after: 80 }, keepNext: true });
const STAGE = t => new Paragraph({ children: runs(t, { bold: true, size: 26, color: '1F3864' }), spacing: { before: 200, after: 80 }, keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: '1F3864', space: 2 } } });
const B = t => new Paragraph({ children: runs(t), numbering: { reference: 'bul', level: 0 }, alignment: AlignmentType.JUSTIFIED, spacing: { after: 60 } });
let nlId = 0;
const NL = items => { const ref = 'n' + (nlId++); NUMS.push(ref); return items.map(t => new Paragraph({ children: runs(t), numbering: { reference: ref, level: 0 }, alignment: AlignmentType.JUSTIFIED, spacing: { after: 60 } })); };
const NUMS = [];
const box = (label, t, fill, color) => new Paragraph({
  children: [new TextRun({ text: label + ' ', bold: true, font: FONT, color }), ...runs(t)],
  shading: { type: ShadingType.CLEAR, fill, color: 'auto' }, alignment: AlignmentType.JUSTIFIED,
  border: { left: { style: BorderStyle.SINGLE, size: 24, color, space: 6 } },
  spacing: { before: 60, after: 100 }, indent: { left: 120 } });
const VALUE = t => box('Құндылықтарды кіріктіру:', t, 'EAF4EA', '2E7D32');
const WEAK = t => box('Саралап оқыту:', t, 'FFF4E0', 'C77700');
const IDEA = t => box('Қызықты сәт:', t, 'E8F0FB', '1F5FBF');
const CODE = lines => lines.map((l, i) => new Paragraph({
  children: [new TextRun({ text: l || ' ', font: 'Courier New', size: 17 })],
  shading: { type: ShadingType.CLEAR, fill: 'F2F2F2', color: 'auto' }, spacing: { after: 0, before: i === 0 ? 80 : 0 }, keepLines: true,
  border: { left: { style: BorderStyle.SINGLE, size: 6, color: '999999', space: 4 } } })).concat([new Paragraph({ children: [], spacing: { after: 80 } })]);
const bd = { style: BorderStyle.SINGLE, size: 4, color: '808080' };
function T(head, rows, widths, opt = {}) {
  const tot = widths.reduce((a, b) => a + b, 0);
  const keep = rows.length <= 8;
  let last = false;
  const cell = (t, i, h) => new TableCell({ width: { size: widths[i], type: WidthType.DXA },
    borders: { top: bd, bottom: bd, left: bd, right: bd }, margins: { top: 30, bottom: 30, left: 70, right: 70 },
    shading: h ? { type: ShadingType.CLEAR, fill: 'D9E2F3', color: 'auto' } : undefined,
    children: String(t).split('\n').map(x => new Paragraph({ children: runs(x, h ? { size: 20, bold: true } : { size: 20 }), alignment: h ? AlignmentType.CENTER : AlignmentType.LEFT, keepNext: keep && !last, spacing: { after: 20 } })) });
  const trs = [];
  if (head) trs.push(new TableRow({ tableHeader: true, cantSplit: true, children: head.map((t, i) => cell(t, i, true)) }));
  rows.forEach((r, k) => { last = k === rows.length - 1; trs.push(new TableRow({ cantSplit: true, children: r.map((t, i) => cell(t, i, false)) })); });
  return [new Table({ width: { size: tot, type: WidthType.DXA }, columnWidths: widths, rows: trs }), new Paragraph({ children: [], spacing: { after: 100 } })];
}
const BR = () => new Paragraph({ children: [new PageBreak()] });

function build(children, file) {
  const doc = new d.Document({
    styles: { default: { document: { run: { font: FONT, size: 24 } } } },
    numbering: { config: [
      { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 500, hanging: 280 } } } }] },
      ...NUMS.map(r => ({ reference: r, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 500, hanging: 320 } } } }] })) ] },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
      footers: { default: new d.Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [d.PageNumber.CURRENT], font: FONT, size: 20 })] })] }) },
      children }] });
  return d.Packer.toBuffer(doc).then(b => require('fs').writeFileSync(file, b));
}
module.exports = { P, C, H, SUB, STAGE, B, NL, VALUE, WEAK, IDEA, CODE, T, BR, build, runs, d, FONT, W };
