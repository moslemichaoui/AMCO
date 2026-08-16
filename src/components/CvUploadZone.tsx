import React, { useState, useRef } from 'react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../lib/translations';
import { extractTextFromFile } from '../utils/fileParser';
import { LinkedInImportModal } from './LinkedInImportModal';
import { UploadCloud, FileText, CheckCircle, RefreshCw, Trash2, Sparkles, Linkedin } from 'lucide-react';

interface CvUploadZoneProps {
  cvText: string;
  onCvTextChange: (text: string) => void;
  language: SupportedLanguage;
  onLoadSample: () => void;
}

export const CvUploadZone: React.FC<CvUploadZoneProps> = ({
  cvText,
  onCvTextChange,
  language,
  onLoadSample,
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<'upload' | 'text'>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isLinkedInModalOpen, setIsLinkedInModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const wordCount = cvText.trim() ? cvText.trim().split(/\s+/).length : 0;

  const handleFile = async (file: File) => {
    try {
      setIsExtracting(true);
      setUploadedFileName(file.name);
      const text = await extractTextFromFile(file);
      onCvTextChange(text);
      setActiveTab('text'); // Switch to review extracted text
    } catch (err) {
      console.error('Error reading file:', err);
    } finally {
      setIsExtracting(false);
    }
  };

  const handleLinkedInImportSuccess = (extractedMarkdown: string, profileName: string) => {
    onCvTextChange(extractedMarkdown);
    setUploadedFileName(`LinkedIn: ${profileName}`);
    setActiveTab('text');
  };

  const handleDropzoneClick = (e: React.MouseEvent) => {
    // Avoid triggering file picker when clicking on explicit buttons or links inside
    if ((e.target as HTMLElement).closest('button, a, input')) {
      return;
    }
    fileInputRef.current?.click();
  };

  const handleLoadSampleAndSwitch = () => {
    onLoadSample();
    setActiveTab('text');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5 shadow-xs flex flex-col h-full">
      {/* Top Header & Tab Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-3 mb-4">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white text-xs font-bold shadow-xs">
              1
            </span>
            {t.step1Title}
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">{t.step1Desc}</p>
        </div>

        {/* Action Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* LinkedIn Import Button */}
          <button
            type="button"
            onClick={() => setIsLinkedInModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-blue-600/40 bg-blue-950/40 px-2.5 py-1 text-xs font-medium text-blue-300 hover:bg-blue-900/50 hover:text-white hover:border-blue-500 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
            title={t.importLinkedIn}
          >
            <Linkedin className="h-3.5 w-3.5 text-blue-400" />
            <span>{t.importLinkedIn}</span>
          </button>

          <button
            type="button"
            onClick={handleLoadSampleAndSwitch}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            title="Charger un exemple de CV pour tester immédiatement"
          >
            <Sparkles className="h-3 w-3 text-indigo-400" />
            <span>{t.loadSampleCv}</span>
          </button>

          {cvText && (
            <button
              type="button"
              onClick={() => {
                onCvTextChange('');
                setUploadedFileName(null);
              }}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
              title="Effacer le texte du CV"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 rounded-lg bg-zinc-950 p-1 mb-3 text-xs font-medium border border-zinc-850">
        <button
          type="button"
          onClick={() => setActiveTab('upload')}
          className={`flex-1 rounded-md py-1.5 transition-all text-center ${
            activeTab === 'upload'
              ? 'bg-zinc-800 font-semibold text-white shadow-xs'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          {t.uploadCvTab}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('text')}
          className={`flex-1 rounded-md py-1.5 transition-all text-center flex items-center justify-center gap-1.5 ${
            activeTab === 'text'
              ? 'bg-zinc-800 font-semibold text-white shadow-xs'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <span>{t.pasteCvTab}</span>
          {wordCount > 0 && (
            <span className="rounded-full bg-zinc-700 px-1.5 py-0.2 text-[10px] text-zinc-200 font-bold">
              {wordCount} mots
            </span>
          )}
        </button>
      </div>

      {/* Main Upload / Text Body */}
      <div className="flex-1 min-h-[260px] flex flex-col">
        {activeTab === 'upload' ? (
          <div
            onClick={handleDropzoneClick}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`flex-1 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors cursor-pointer ${
              isDragging
                ? 'border-indigo-500 bg-indigo-950/20'
                : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileInputChange}
              accept=".pdf,.docx,.txt"
              className="hidden"
            />

            {isExtracting ? (
              <div className="flex flex-col items-center">
                <RefreshCw className="h-8 w-8 text-indigo-400 animate-spin mb-2" />
                <p className="text-xs font-semibold text-zinc-200">Extraction du contenu textuel...</p>
              </div>
            ) : uploadedFileName ? (
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-2">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold text-white">{uploadedFileName}</p>
                <p className="text-[11px] text-emerald-400 font-medium mt-1">
                  Document importé ({wordCount} mots extraits)
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-[11px] text-indigo-400 hover:underline cursor-pointer"
                  >
                    Remplacer fichier
                  </button>
                  <span className="text-zinc-600">•</span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('text')}
                    className="text-[11px] text-zinc-400 hover:text-zinc-200 hover:underline cursor-pointer"
                  >
                    Modifier le texte
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-800/80 text-indigo-400 mb-3 border border-zinc-750 cursor-pointer hover:bg-zinc-750 transition-colors"
                >
                  <UploadCloud className="h-6 w-6" />
                </div>
                <p className="text-xs font-semibold text-zinc-300">
                  {t.dragCvText}{' '}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-indigo-400 font-bold underline underline-offset-2 hover:text-indigo-300 cursor-pointer"
                  >
                    {t.browseFiles}
                  </button>
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">{t.supportedFormats}</p>

                {/* Direct LinkedIn Shortcut */}
                <div className="mt-4 pt-3 border-t border-zinc-800/60 w-full flex items-center justify-center gap-1.5 text-xs text-zinc-400">
                  <span>ou</span>
                  <button
                    type="button"
                    onClick={() => setIsLinkedInModalOpen(true)}
                    className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 hover:underline font-semibold cursor-pointer"
                  >
                    <Linkedin className="h-3 w-3" />
                    <span>{t.importLinkedIn}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <textarea
              value={cvText}
              onChange={(e) => onCvTextChange(e.target.value)}
              placeholder={t.cvPlaceholder}
              className="w-full flex-1 min-h-[260px] resize-none rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs leading-relaxed text-zinc-200 placeholder-zinc-600 focus:border-indigo-500 focus:outline-hidden font-mono"
            />
            <div className="flex justify-between items-center mt-2 text-[11px] text-zinc-500 px-1">
              <span>{wordCount} mots</span>
              <span>Min. conseillé: ~150 mots</span>
            </div>
          </div>
        )}
      </div>

      {/* LinkedIn Import Modal */}
      <LinkedInImportModal
        isOpen={isLinkedInModalOpen}
        onClose={() => setIsLinkedInModalOpen(false)}
        onImportSuccess={handleLinkedInImportSuccess}
        language={language}
      />
    </div>
  );
};

