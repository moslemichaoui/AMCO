import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { SupportedLanguage } from '../types';

interface PdfExportOptions {
  fileName?: string;
  language?: SupportedLanguage;
  jobTitle?: string;
}

/**
 * Creates a clean, styled offscreen DOM element from Markdown CV text to ensure
 * reliable rendering even when the UI tab is set to raw Markdown.
 */
function createStyledResumeElement(markdownText: string, language: SupportedLanguage = 'fr'): HTMLDivElement {
  const isRtl = language === 'ar';
  const container = document.createElement('div');
  container.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
  container.style.position = 'fixed';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '794px'; // Exactly A4 width at 96 DPI (210mm)
  container.style.backgroundColor = '#ffffff';
  container.style.color = '#0f172a';
  container.style.padding = '40px 48px';
  container.style.fontFamily = isRtl
    ? 'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif'
    : 'Calibri, "Segoe UI", Arial, Helvetica, sans-serif';
  container.style.fontSize = '12px';
  container.style.lineHeight = '1.5';
  container.style.boxSizing = 'border-box';
  container.style.textAlign = isRtl ? 'right' : 'left';

  const lines = markdownText.split('\n');

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      const spacer = document.createElement('div');
      spacer.style.height = '10px';
      container.appendChild(spacer);
      return;
    }

    // Main Header (# Name)
    if (trimmed.startsWith('# ')) {
      const h1 = document.createElement('h1');
      h1.textContent = trimmed.replace(/^#\s+/, '').toUpperCase();
      h1.style.fontSize = '22px';
      h1.style.fontWeight = 'bold';
      h1.style.textAlign = 'center';
      h1.style.margin = '0 0 6px 0';
      h1.style.letterSpacing = '0.5px';
      h1.style.color = '#020617';
      container.appendChild(h1);
      return;
    }

    // Section Header (## Experience, ## Education, etc.)
    if (trimmed.startsWith('## ')) {
      const section = document.createElement('h2');
      section.textContent = trimmed.replace(/^##\s+/, '').toUpperCase();
      section.style.fontSize = '13px';
      section.style.fontWeight = 'bold';
      section.style.color = '#0f172a';
      section.style.borderBottom = '1.5px solid #cbd5e1';
      section.style.paddingBottom = '3px';
      section.style.margin = '16px 0 8px 0';
      section.style.letterSpacing = '0.5px';
      container.appendChild(section);
      return;
    }

    // Subheader (### Role | Company | Dates)
    if (trimmed.startsWith('### ')) {
      const sub = document.createElement('h3');
      sub.textContent = trimmed.replace(/^###\s+/, '');
      sub.style.fontSize = '12px';
      sub.style.fontWeight = 'bold';
      sub.style.color = '#1e293b';
      sub.style.margin = '10px 0 4px 0';
      container.appendChild(sub);
      return;
    }

    // Horizontal Divider
    if (trimmed === '---' || trimmed === '***') {
      const hr = document.createElement('hr');
      hr.style.border = 'none';
      hr.style.borderTop = '1px solid #e2e8f0';
      hr.style.margin = '12px 0';
      container.appendChild(hr);
      return;
    }

    // Bullet point (- or *)
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const bulletRow = document.createElement('div');
      bulletRow.style.display = 'flex';
      bulletRow.style.alignItems = 'flex-start';
      bulletRow.style.gap = '8px';
      bulletRow.style.margin = '3px 0';
      bulletRow.style.fontSize = '11.5px';
      bulletRow.style.color = '#334155';

      const dot = document.createElement('span');
      dot.textContent = '•';
      dot.style.fontWeight = 'bold';
      dot.style.color = '#64748b';
      dot.style.flexShrink = '0';

      const content = document.createElement('span');
      content.style.flex = '1';
      content.innerHTML = trimmed.replace(/^[-*]\s+/, '').replace(/\*\*(.*?)\*\*/g, '<strong style="color:#0f172a;">$1</strong>');

      if (isRtl) {
        bulletRow.appendChild(content);
        bulletRow.appendChild(dot);
      } else {
        bulletRow.appendChild(dot);
        bulletRow.appendChild(content);
      }

      container.appendChild(bulletRow);
      return;
    }

    // Contact info line or regular paragraph
    const isContact = trimmed.includes('@') || trimmed.includes('|') || trimmed.includes('+');
    const p = document.createElement('p');
    p.style.margin = '4px 0';
    p.style.fontSize = isContact ? '11px' : '11.5px';
    p.style.color = isContact ? '#475569' : '#334155';
    if (isContact) {
      p.style.textAlign = 'center';
      p.style.fontWeight = '500';
    }
    p.innerHTML = trimmed.replace(/\*\*(.*?)\*\*/g, '<strong style="color:#0f172a;">$1</strong>');
    container.appendChild(p);
  });

  return container;
}

/**
 * Exports markdown CV content into a high-resolution, professionally styled PDF
 * using html2canvas and jsPDF.
 */
export async function exportMarkdownCvToPdf(
  markdownText: string,
  options: PdfExportOptions = {}
): Promise<void> {
  const {
    fileName = 'CV_Optimise_ATS.pdf',
    language = 'fr',
  } = options;

  // Build offscreen element styled for clean A4 printing
  const element = createStyledResumeElement(markdownText, language);
  document.body.appendChild(element);

  try {
    // Render high-res canvas (scale 2.5 for crisp fonts)
    const canvas = await html2canvas(element, {
      scale: 2.5,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 794,
    });

    const imgData = canvas.toDataURL('image/png', 1.0);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidth = pdf.internal.pageSize.getWidth(); // 210mm
    const pdfHeight = pdf.internal.pageSize.getHeight(); // 297mm
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pdfHeight;

    // Multi-page handling if content exceeds single page
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pdfHeight;
    }

    const cleanFileName = fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`;
    pdf.save(cleanFileName);
  } finally {
    // Cleanup offscreen DOM node
    if (element.parentNode) {
      element.parentNode.removeChild(element);
    }
  }
}

/**
 * Direct element capture utility if an existing DOM node is provided
 */
export async function exportElementToPdf(
  element: HTMLElement,
  fileName: string = 'CV_Optimise_ATS.pdf'
): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2.5,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
  });

  const imgData = canvas.toDataURL('image/png', 1.0);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * pdfWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
  heightLeft -= pdfHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pdfHeight;
  }

  const cleanFileName = fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`;
  pdf.save(cleanFileName);
}
