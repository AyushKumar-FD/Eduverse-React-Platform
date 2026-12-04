// Dependency-free single-page PDF (A4 landscape) for the certificate download.
const W = 842, H = 595;
const esc = (s) => String(s).replace(/[^\x20-\x7e]/g, '').replace(/([()\\])/g, '\\$1');

function centered(text, y, size, font, rgb) {
  const approx = text.length * size * (font === 'F2' ? 0.56 : 0.5);
  const x = Math.max(40, (W - approx) / 2);
  return `BT /${font} ${size} Tf ${rgb} rg 1 0 0 1 ${x.toFixed(1)} ${y} Tm (${esc(text)}) Tj ET`;
}

export function buildCertificatePdf({ name, course, issued, id }) {
  const content = [
    '0.118 0.251 0.686 RG 5 w 28 28 786 539 re S',
    '0.31 0.275 0.898 RG 1 w 40 40 762 515 re S',
    centered('EDUVERSE', 500, 16, 'F2', '0.31 0.275 0.898'),
    centered('CERTIFICATE OF COMPLETION', 455, 30, 'F2', '0.075 0.106 0.18'),
    centered('This certifies that', 410, 14, 'F1', '0.27 0.275 0.325'),
    centered(name, 360, 40, 'F2', '0.0 0.157 0.557'),
    centered('has successfully mastered the specialization', 318, 14, 'F1', '0.27 0.275 0.325'),
    centered(course, 280, 24, 'F2', '0.075 0.106 0.18'),
    centered(`Issue Date: ${issued}`, 190, 12, 'F1', '0.27 0.275 0.325'),
    centered(`Credential ID: ${id}`, 170, 12, 'F1', '0.27 0.275 0.325'),
    centered('Verify at eduverse.example/verify/' + id, 120, 10, 'F1', '0.46 0.46 0.52'),
  ].join('\n');

  const objs = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>`,
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objs.forEach((o, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((o) => { pdf += `${String(o).padStart(10, '0')} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadCertificatePdf(info) {
  const url = URL.createObjectURL(buildCertificatePdf(info));
  const a = document.createElement('a');
  a.href = url;
  a.download = `EduVerse-Certificate-${info.id}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
