import React, { useState, useRef } from 'react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../lib/translations';
import { exportToDocx } from '../utils/docxExport';
import { exportMarkdownCvToPdf, exportElementToPdf } from '../utils/pdfExport';
import { FileDown, FileText, Copy, Check, Eye, Code, Download, Loader2 } from 'lucide-react';

interface OptimizedCvViewerProps {
  markdownCv: string;
  onMarkdownCvChange: (text: string) => void;
  language: SupportedLanguage;
  jobTitle?: string;
  companyName?: string;
}

export const OptimizedCvViewer: React.FC<OptimizedCvViewerProps> = ({
  markdownCv,
  onMarkdownCvChange,
  language,
  jobTitle,
  companyName,
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<'preview' | 'markdown'>('preview');
  const [copied, setCopied] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const paperRef = useRef<HTMLDivElement>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(markdownCv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadDocx = async () => {
    try {
      setIsExportingDocx(true);
      const safeJobTitle = jobTitle ? jobTitle.replace(/[^a-zA-Z0-9]/g, '_') : 'Pro';
      const fileName = `CV_Optimise_ATS_${safeJobTitle}.docx`;
      await exportToDocx(markdownCv, fileName, {
        language,
        jobTitle,
      });
    } catch (e) {
      console.error('DOCX Export error:', e);
    } finally {
      setIsExportingDocx(false);
    }
  };

  const handleDownloadPdf = async () => {
    try {
      setIsExportingPdf(true);
      const safeJobTitle = jobTitle ? jobTitle.replace(/[^a-zA-Z0-9]/g, '_') : 'Pro';
      const fileName = `CV_Optimise_ATS_${safeJobTitle}.pdf`;

      if (activeTab === 'preview' && paperRef.current) {
        await exportElementToPdf(paperRef.current, fileName);
      } else {
        await exportMarkdownCvToPdf(markdownCv, {
          fileName,
          language,
          jobTitle,
        });
      }
    } catch (e) {
      console.error('PDF Export error:', e);
      // Fallback
      await exportMarkdownCvToPdf(markdownCv, {
        fileName: 'CV_Optimise_ATS.pdf',
        language,
      });
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Convert markdown to clean HTML structure for ATS paper preview
  const renderFormattedAtsResume = () => {
    const lines = markdownCv.split('\n');
    return (
      <div
        ref={paperRef}
        id="printable-cv-paper"
        className="w-full max-w-[800px] mx-auto bg-white p-8 sm:p-12 shadow-md border border-slate-200 rounded-sm text-slate-900 leading-relaxed print:shadow-none print:border-none print:p-0"
        style={{ minHeight: '1050px', fontFamily: 'Calibri, Arial, sans-serif' }}
      >
        {lines.map((line, i) => {
          const trimmed = line.trim();
          if (!trimmed) {
            return <div key={i} className="h-3" />;
          }

          // Main Header (# Name)
          if (trimmed.startsWith('# ')) {
            const title = trimmed.replace(/^#\s+/, '');
            return (
              <h1
                key={i}
                className="text-2xl font-bold tracking-tight text-slate-950 text-center uppercase border-b-0 pb-1"
              >
                {title}
              </h1>
            );
          }

          // Section Header (## Experience, ## Education)
          if (trimmed.startsWith('## ')) {
            const section = trimmed.replace(/^##\s+/, '');
            return (
              <div key={i} className="mt-5 mb-2">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
                  {section}
                </h2>
              </div>
            );
          }

          // Sub-Header (### Role, Company, Dates)
          if (trimmed.startsWith('### ')) {
            const sub = trimmed.replace(/^###\s+/, '');
            return (
              <h3 key={i} className="text-xs font-bold text-slate-800 mt-2 mb-1">
                {sub}
              </h3>
            );
          }

          // Bullet point
          if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            const text = trimmed.replace(/^[-*]\s+/, '');
            return (
              <div key={i} className="flex items-start gap-2 pl-2 text-xs text-slate-800 my-1 leading-normal">
                <span className="text-slate-400 font-bold">•</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(text) }} />
              </div>
            );
          }

          // Contact line or regular paragraph
          const isContact = trimmed.includes('@') || trimmed.includes('|') || trimmed.includes('+');
          return (
            <p
              key={i}
              className={`text-xs text-slate-700 my-1 ${
                isContact ? 'text-center font-medium text-slate-600' : ''
              }`}
              dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5 shadow-xs">
      {/* Header & Export Actions Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800/80 pb-4 mb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText className="h-4 w-4 text-indigo-400" />
            <span>{t.optimizedCvTitle}</span>
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Format 100% conforme aux parseurs ATS (Workday, Taleo, Greenhouse) & prêt à l'emploi.
          </p>
        </div>

        {/* Action Controls: Tabs & Export Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Tab Selector */}
          <div className="flex items-center rounded-lg bg-zinc-950 border border-zinc-800 p-0.5 text-xs font-medium mr-2">
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-all ${
                activeTab === 'preview'
                  ? 'bg-zinc-800 font-semibold text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{t.tabFormatted}</span>
            </button>
            <button
              onClick={() => setActiveTab('markdown')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-all ${
                activeTab === 'markdown'
                  ? 'bg-zinc-800 font-semibold text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Code className="h-3.5 w-3.5" />
              <span>{t.tabMarkdown}</span>
            </button>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors whitespace-nowrap"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-zinc-400" />}
            <span>{copied ? t.copied : t.copyMarkdown}</span>
          </button>

          {/* Download DOCX */}
          <button
            onClick={handleDownloadDocx}
            disabled={isExportingDocx}
            className="flex items-center gap-1.5 rounded-lg border border-indigo-600/30 bg-indigo-600/20 px-3 py-1.5 text-xs font-semibold text-indigo-300 hover:bg-indigo-600/30 disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
          >
            {isExportingDocx ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
                <span>{language === 'ar' ? 'جارٍ التجهيز...' : language === 'en' ? 'Generating DOCX...' : 'Génération DOCX...'}</span>
              </>
            ) : (
              <>
                <FileDown className="h-3.5 w-3.5 text-indigo-400" />
                <span>{t.downloadDocx}</span>
              </>
            )}
          </button>

          {/* Download PDF */}
          <button
            onClick={handleDownloadPdf}
            disabled={isExportingPdf}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-60 transition-colors whitespace-nowrap shadow-lg shadow-indigo-950/40 cursor-pointer"
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-white" />
                <span>{language === 'ar' ? 'جارٍ التصدير...' : language === 'en' ? 'Exporting PDF...' : 'Export PDF...'}</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5 text-white" />
                <span>{t.downloadPdf}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'preview' ? (
        <div className="bg-zinc-950/90 border border-zinc-800/80 p-4 sm:p-6 rounded-xl overflow-x-auto">
          {renderFormattedAtsResume()}
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-center mb-2 px-1 text-xs text-zinc-400">
            <span>Vous pouvez modifier directement le texte ci-dessous :</span>
            <span className="font-mono text-zinc-500">Syntaxes : # Titre, ## Section, - Puce, **Gras**</span>
          </div>
          <textarea
            value={markdownCv}
            onChange={(e) => onMarkdownCvChange(e.target.value)}
            className="w-full min-h-[500px] resize-y rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
      )}
    </div>
  );
};

function formatInlineMarkdown(text: string): string {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}
