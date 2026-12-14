// Pure JavaScript Multi-Page PDF 1.4 Generator (Zero External Dependencies)
// Matches the clean corporate Task Specification PDF format (Asset Management System style):
// White A4 pages, crisp black typography, horizontal section dividers, bullet lists, and centered page numbers.

function sanitizePdfText(str) {
  return String(str || '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '*')
    .replace(/\u2192/g, '->')
    .replace(/\u20B9/g, 'Rs.')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text, maxChars) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    if (!word) continue;
    if (!current) {
      current = word;
    } else if ((current + ' ' + word).length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

export function buildTaskPdfBytes(project) {
  const PAGE_W = 595.28; // A4 width in pt
  const PAGE_H = 841.89; // A4 height in pt
  const MARGIN_X = 62;
  const TOP_Y = PAGE_H - 64;
  const BOTTOM_LIMIT = 74;

  const pages = [[]];
  let currentOps = pages[0];
  let y = TOP_Y;

  const newPage = () => {
    currentOps = [];
    pages.push(currentOps);
    y = TOP_Y;
  };

  const ensureSpace = (neededHeight) => {
    if (y - neededHeight < BOTTOM_LIMIT) {
      newPage();
    }
  };

  const drawText = (x, yPos, text, font = 'F1', size = 10.5, gray = 0.1) => {
    currentOps.push(`${gray} ${gray} ${gray} rg`);
    currentOps.push(`BT /${font} ${size} Tf ${x.toFixed(2)} ${yPos.toFixed(2)} Td (${sanitizePdfText(text)}) Tj ET`);
  };

  const drawBulletLine = (x, yPos, text, size = 10.5) => {
    // Draw clean filled bullet circle (vector dot) + crisp text so bullets render identically on every PDF viewer
    currentOps.push('0.12 0.12 0.12 rg');
    const r = 1.8;
    const cx = x;
    const cy = yPos + 3.4;
    currentOps.push(`${(cx - r).toFixed(2)} ${(cy - r).toFixed(2)} ${(r * 2).toFixed(2)} ${(r * 2).toFixed(2)} re f`);
    drawText(x + 9, yPos, text, 'F1', size, 0.12);
  };

  const drawDivider = () => {
    ensureSpace(22);
    y -= 6;
    currentOps.push('0.82 0.82 0.82 RG 0.75 w');
    currentOps.push(`${MARGIN_X} ${y.toFixed(2)} m ${(PAGE_W - MARGIN_X).toFixed(2)} ${y.toFixed(2)} l S`);
    y -= 24;
  };

  const drawMajorHeading = (heading) => {
    ensureSpace(44);
    drawText(MARGIN_X, y, heading, 'F2', 17, 0.05);
    y -= 24;
  };

  const drawSubHeading = (heading) => {
    ensureSpace(32);
    drawText(MARGIN_X, y, heading, 'F2', 12.5, 0.08);
    y -= 18;
  };

  const drawParagraph = (text) => {
    const lines = wrapText(text, 78);
    for (const line of lines) {
      ensureSpace(16);
      drawText(MARGIN_X, y, line, 'F1', 10.5, 0.14);
      y -= 15.5;
    }
    y -= 6;
  };

  const drawBulletList = (items = []) => {
    const bulletX = MARGIN_X + 22;
    for (const item of items) {
      const wrapped = wrapText(item, 72);
      wrapped.forEach((line, idx) => {
        ensureSpace(16);
        if (idx === 0) {
          drawBulletLine(bulletX, y, line, 10.5);
        } else {
          drawText(bulletX + 9, y, line, 'F1', 10.5, 0.14);
        }
        y -= 15.5;
      });
    }
    y -= 8;
  };

  // ==========================================================
  // DOCUMENT CONTENT (Exact Asset Management System PDF Format)
  // ==========================================================

  // 1. Main Title: Task - <Project Title>
  const titleLines = wrapText(`Task - ${project.title}`, 44);
  for (const line of titleLines) {
    drawText(MARGIN_X, y, line, 'F2', 19.5, 0.04);
    y -= 24;
  }
  drawText(
    MARGIN_X,
    y + 4,
    `${project.moduleTitle || `Module ${project.moduleNumber}`}   |   ${project.level} Level Project`,
    'F1',
    9.5,
    0.42
  );
  y -= 22;

  // 2. Technology
  drawSubHeading('Technology');
  drawBulletList(
    project.technology || ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js (Vite)']
  );

  drawDivider();

  // 3. Objective
  drawMajorHeading('Objective');
  drawParagraph(
    project.objective ||
      `Develop ${project.title} to practice core React concepts from ${project.moduleTitle}.`
  );

  drawDivider();

  // 4. Problem Statement
  drawMajorHeading('Problem Statement');
  drawParagraph(
    project.problemStatement || project.description || ''
  );

  drawDivider();

  // 5. Registration / Form & Data Specification + Categories + Status
  drawMajorHeading(project.registrationTitle || 'Core Component & Form Fields');
  if (project.registrationIntro) {
    drawParagraph(project.registrationIntro);
  }
  if (project.formFields && project.formFields.length) {
    drawBulletList(project.formFields);
  }

  if (project.categories && project.categories.length) {
    drawSubHeading('Categories');
    drawBulletList(project.categories);
  }

  if (project.statuses && project.statuses.length) {
    drawSubHeading('Status Options');
    drawBulletList(project.statuses);
  }

  drawDivider();

  // 6. Functional Requirements (with Bold Subsections)
  drawMajorHeading('Functional Requirements');
  const reqGroups = project.functionalRequirements || [
    { heading: 'Implementation Steps', items: project.steps || [] },
    { heading: 'Expected Deliverables', items: project.deliverables || [] }
  ];
  for (const group of reqGroups) {
    drawSubHeading(group.heading);
    drawBulletList(group.items);
  }

  drawDivider();

  // 7. Validation Rules
  drawMajorHeading('Validation Rules');
  drawBulletList(
    project.validationRules || [
      'All required form fields must be validated before submission.',
      'Unique IDs must be used for every record and list item.',
      'Invalid or negative numeric values must show a clear error message.'
    ]
  );

  drawDivider();

  // 8. Bonus Features
  drawMajorHeading('Bonus Features');
  drawBulletList(
    project.bonusFeatures || [
      'Persist application data in browser localStorage',
      'Export Data (JSON)',
      'Print Summary Report',
      'Dark / Light Theme'
    ]
  );

  // Add centered page numbers (1, 2, 3...) at bottom of every page
  pages.forEach((pageOps, idx) => {
    const pageNumStr = String(idx + 1);
    const numX = PAGE_W / 2 - 3;
    pageOps.push('0.4 0.4 0.4 rg');
    pageOps.push(`BT /F1 10 Tf ${numX.toFixed(2)} 34 Td (${pageNumStr}) Tj ET`);
  });

  // ==========================================================
  // ASSEMBLE VALID MULTI-PAGE PDF 1.4 BINARY
  // ==========================================================
  const encoder = new TextEncoder();
  const objects = [];

  // Object 1: Catalog
  // Object 2: Pages
  // Object 3: Font F1 (Helvetica)
  // Object 4: Font F2 (Helvetica-Bold)
  // Objects 5..: alternating Page obj and Content stream obj
  const pageObjNums = [];
  const pageAndStreamObjects = [];
  let nextObjNum = 5;

  for (const pageOps of pages) {
    const pageObjNum = nextObjNum++;
    const streamObjNum = nextObjNum++;
    pageObjNums.push(pageObjNum);

    const streamText = pageOps.join('\n');
    const streamLen = encoder.encode(streamText).length;

    pageAndStreamObjects.push(
      `${pageObjNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${streamObjNum} 0 R >>\nendobj\n`
    );
    pageAndStreamObjects.push(
      `${streamObjNum} 0 obj\n<< /Length ${streamLen} >>\nstream\n${streamText}\nendstream\nendobj\n`
    );
  }

  const kidsRef = pageObjNums.map((n) => `${n} 0 R`).join(' ');
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${kidsRef}] /Count ${pages.length} >>\nendobj\n`);
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');
  objects.push(...pageAndStreamObjects);

  const chunks = [];
  const header = '%PDF-1.4\n';
  chunks.push(encoder.encode(header));
  let offset = encoder.encode(header).length;

  const offsets = [0];
  for (const objStr of objects) {
    offsets.push(offset);
    const bytes = encoder.encode(objStr);
    chunks.push(bytes);
    offset += bytes.length;
  }

  const xrefOffset = offset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    xref += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  chunks.push(encoder.encode(xref + trailer));

  const totalLen = chunks.reduce((sum, c) => sum + c.length, 0);
  const result = new Uint8Array(totalLen);
  let pos = 0;
  for (const chunk of chunks) {
    result.set(chunk, pos);
    pos += chunk.length;
  }
  return result;
}

export function downloadTaskPdf(project) {
  const pdfBytes = buildTaskPdfBytes(project);
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);

  const safeSlug = String(project.title || 'Project')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  const filename = `Task_${project.level}_${safeSlug}.pdf`;

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
