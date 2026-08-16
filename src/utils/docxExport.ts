import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  convertInchesToTwip,
  BorderStyle,
} from 'docx';
import { SupportedLanguage } from '../types';

export interface DocxExportOptions {
  language?: SupportedLanguage;
  fontFamily?: string;
  jobTitle?: string;
  marginInches?: number;
}

export interface RunStyleOverride {
  defaultBold?: boolean;
  defaultItalic?: boolean;
  size?: number;
  color?: string;
}

/**
 * Parses markdown inline formatting (bold **text**, italic *text* or _text_, and plain text)
 * into an array of docx TextRun objects.
 */
export function parseInlineMarkdownRuns(
  text: string,
  fontFamily: string = 'Calibri',
  overrides?: RunStyleOverride
): TextRun[] {
  const runs: TextRun[] = [];
  const defaultSize = overrides?.size ?? 21;
  const defaultColor = overrides?.color ?? '334155';
  const defaultBold = overrides?.defaultBold ?? false;
  const defaultItalic = overrides?.defaultItalic ?? false;

  // Tokenize bold (**text**) and italic (*text* or _text_)
  const regex = /(\*\*.*?\*\*|\*[^*]+?\*|_[^_]+?_)/g;
  const parts = text.split(regex);

  for (const part of parts) {
    if (!part) continue;

    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      // Bold text
      runs.push(
        new TextRun({
          text: part.slice(2, -2),
          bold: true,
          italics: defaultItalic,
          font: fontFamily,
          size: defaultSize,
          color: overrides?.color ?? '0F172A',
        })
      );
    } else if (
      (part.startsWith('*') && part.endsWith('*') && part.length >= 2) ||
      (part.startsWith('_') && part.endsWith('_') && part.length >= 2)
    ) {
      // Italic text
      runs.push(
        new TextRun({
          text: part.slice(1, -1),
          bold: defaultBold,
          italics: true,
          font: fontFamily,
          size: defaultSize,
          color: defaultColor,
        })
      );
    } else {
      // Standard regular text
      runs.push(
        new TextRun({
          text: part,
          bold: defaultBold,
          italics: defaultItalic,
          font: fontFamily,
          size: defaultSize,
          color: defaultColor,
        })
      );
    }
  }

  return runs.length > 0
    ? runs
    : [
        new TextRun({
          text,
          bold: defaultBold,
          italics: defaultItalic,
          font: fontFamily,
          size: defaultSize,
          color: defaultColor,
        }),
      ];
}

/**
 * Generates a fully-structured, ATS-compliant docx Document from a Markdown resume string.
 * Uses standard headings, bullet levels, border rules, and semantic typography.
 */
export function generateDocx(
  markdownContent: string,
  options: DocxExportOptions = {}
): Document {
  const {
    language = 'fr',
    fontFamily = language === 'ar' ? 'Arial' : 'Calibri',
    marginInches = 0.6,
  } = options;

  const isRtl = language === 'ar';
  const lines = markdownContent.split('\n');
  const docChildren: Paragraph[] = [];

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i].trim();

    if (!rawLine) {
      docChildren.push(new Paragraph({ spacing: { after: 100 } }));
      continue;
    }

    // Main Candidate Name (# Name)
    if (rawLine.startsWith('# ')) {
      const text = rawLine.replace(/^#\s+/, '').toUpperCase();
      docChildren.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 0, after: 120 },
          children: [
            new TextRun({
              text,
              bold: true,
              size: 32, // 16pt
              font: fontFamily,
              color: '020617',
            }),
          ],
        })
      );
    }
    // Section Header (## Experience, ## Education, ## Skills, etc.)
    else if (rawLine.startsWith('## ')) {
      const text = rawLine.replace(/^##\s+/, '').toUpperCase();
      docChildren.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          alignment: isRtl ? AlignmentType.RIGHT : AlignmentType.LEFT,
          spacing: { before: 240, after: 80 },
          border: {
            bottom: {
              color: '94A3B8',
              space: 1,
              style: BorderStyle.SINGLE,
              size: 8,
            },
          },
          children: [
            new TextRun({
              text,
              bold: true,
              size: 24, // 12pt
              font: fontFamily,
              color: '0F172A',
            }),
          ],
        })
      );
    }
    // Sub-header (### Role | Company | Dates)
    else if (rawLine.startsWith('### ')) {
      const text = rawLine.replace(/^###\s+/, '');
      const parsedRuns = parseInlineMarkdownRuns(text, fontFamily, {
        defaultBold: true,
        size: 22,
        color: '1E293B',
      });

      docChildren.push(
        new Paragraph({
          alignment: isRtl ? AlignmentType.RIGHT : AlignmentType.LEFT,
          spacing: { before: 140, after: 60 },
          children: parsedRuns,
        })
      );
    }
    // Horizontal Rule Divider (--- or ***)
    else if (rawLine === '---' || rawLine === '***') {
      docChildren.push(
        new Paragraph({
          spacing: { before: 80, after: 80 },
          border: {
            bottom: {
              color: 'E2E8F0',
              space: 1,
              style: BorderStyle.SINGLE,
              size: 4,
            },
          },
        })
      );
    }
    // Bullet list item (- or *)
    else if (rawLine.startsWith('- ') || rawLine.startsWith('* ')) {
      const text = rawLine.replace(/^[-*]\s+/, '');
      const parsedRuns = parseInlineMarkdownRuns(text, fontFamily);

      docChildren.push(
        new Paragraph({
          bullet: { level: 0 },
          alignment: isRtl ? AlignmentType.RIGHT : AlignmentType.LEFT,
          spacing: { before: 30, after: 40, line: 260 },
          children: parsedRuns,
        })
      );
    }
    // Regular text paragraph or contact/meta row
    else {
      const isContactLine =
        rawLine.includes('@') ||
        rawLine.includes('|') ||
        rawLine.includes('+') ||
        rawLine.includes('linkedin.com') ||
        rawLine.includes('github.com');

      const parsedRuns = parseInlineMarkdownRuns(rawLine, fontFamily);

      docChildren.push(
        new Paragraph({
          alignment: isContactLine
            ? AlignmentType.CENTER
            : isRtl
            ? AlignmentType.RIGHT
            : AlignmentType.LEFT,
          spacing: { before: 40, after: 60, line: 260 },
          children: parsedRuns,
        })
      );
    }
  }

  return new Document({
    styles: {
      default: {
        document: {
          run: {
            font: fontFamily,
            size: 21,
            color: '334155',
          },
          paragraph: {
            spacing: { line: 260 },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(marginInches),
              bottom: convertInchesToTwip(marginInches),
              left: convertInchesToTwip(marginInches),
              right: convertInchesToTwip(marginInches),
            },
          },
        },
        children: docChildren,
      },
    ],
  });
}

/**
 * Generates and triggers a direct browser download of a styled .docx file.
 */
export async function exportToDocx(
  markdownContent: string,
  fileName: string = 'CV_Optimise_ATS.docx',
  options: DocxExportOptions = {}
): Promise<void> {
  const doc = generateDocx(markdownContent, options);
  const blob = await Packer.toBlob(doc);

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName.endsWith('.docx') ? fileName : `${fileName}.docx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
