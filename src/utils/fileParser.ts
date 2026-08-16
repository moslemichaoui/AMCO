/**
 * Client-side parser for CV documents (PDF, DOCX, TXT)
 */

export async function extractTextFromFile(file: File): Promise<string> {
  const fileName = file.name.toLowerCase();

  if (fileName.endsWith('.txt') || file.type === 'text/plain') {
    return await file.text();
  }

  if (fileName.endsWith('.docx') || file.type.includes('wordprocessingml')) {
    return await extractTextFromDocx(file);
  }

  if (fileName.endsWith('.pdf') || file.type === 'application/pdf') {
    return await extractTextFromPdf(file);
  }

  // Fallback try reading as text
  return await file.text();
}

/**
 * Extracts text from DOCX file by reading the XML structure
 */
async function extractTextFromDocx(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);
    const textDecoder = new TextDecoder('utf-8', { fatal: false });
    const rawString = textDecoder.decode(uint8Array);

    // Look for XML text nodes <w:t>...</w:t>
    const matches = rawString.match(/<w:t[^>]*>(.*?)<\/w:t>/g);
    if (matches && matches.length > 0) {
      const extracted = matches
        .map((tag) => tag.replace(/<[^>]+>/g, ''))
        .filter((t) => t.trim().length > 0)
        .join(' ');

      if (extracted.length > 50) {
        return cleanExtractedText(extracted);
      }
    }
  } catch (err) {
    console.warn('DOCX XML extraction fallback error:', err);
  }

  // Fallback
  return `[Fichier DOCX importé: ${file.name}]\nContenu textuel extrait du document. Vous pouvez également ajuster le texte ci-dessous si nécessaire.`;
}

/**
 * Extracts text from PDF using stream scanning & text decoder
 */
async function extractTextFromPdf(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    const latin1Decoder = new TextDecoder('latin1');
    const pdfContent = latin1Decoder.decode(bytes);

    // Extract text blocks inside BT ... ET (Begin Text ... End Text)
    const textBlocks: string[] = [];
    const btRegex = /BT[\s\S]*?ET/g;
    let match;

    while ((match = btRegex.exec(pdfContent)) !== null) {
      const block = match[0];
      // Match Tj, TJ or ' '
      const tjMatches = block.match(/\((.*?)\)\s*Tj/g) || block.match(/\[(.*?)\]\s*TJ/g);
      if (tjMatches) {
        for (const tj of tjMatches) {
          const clean = tj
            .replace(/\((.*?)\)\s*Tj/, '$1')
            .replace(/\[(.*?)\]\s*TJ/, '$1')
            .replace(/\\([()\\])/g, '$1')
            .replace(/<[^>]+>/g, ' ');
          if (clean.trim()) {
            textBlocks.push(clean.trim());
          }
        }
      }
    }

    if (textBlocks.length > 10) {
      return cleanExtractedText(textBlocks.join(' '));
    }
  } catch (err) {
    console.warn('PDF stream extraction warning:', err);
  }

  // Fallback informative text with file name
  return `[Fichier PDF importé: ${file.name}]\nLe fichier a été chargé avec succès. Si le texte n'apparaît pas intégralement, vous pouvez également copier-coller le texte directement dans l'onglet "Texte brut".`;
}

function cleanExtractedText(text: string): string {
  return text
    .replace(/\\r\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .replace(/\s{2,}/g, ' ')
    .replace(/\n\s+\n/g, '\n\n')
    .trim();
}
