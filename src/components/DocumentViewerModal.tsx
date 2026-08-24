import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface DocumentViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentName: string;
  applicantName: string;
  appNo: string;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({
  isOpen,
  onClose,
  documentName,
  applicantName,
  appNo
}) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white dark:bg-[#2f3033] border border-[#c4c6cf] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="p-4 bg-[#f4f3f7] dark:bg-[#1a1c1e] border-b border-[#c4c6cf] flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#022448]">description</span>
              <h3 className="text-[16px] font-semibold text-[#1a1c1e] dark:text-white">
                {documentName}
              </h3>
            </div>
            <p className="text-[12px] text-[#43474e] mt-0.5">
              {t.modals.applicantName} <span className="font-semibold text-slate-900">{applicantName}</span> ({appNo})
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#74777f] hover:bg-[#e9e7eb] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 p-6 bg-[#faf9fc] dark:bg-[#1a1c1e] overflow-y-auto flex flex-col items-center justify-center min-h-[300px]">
          {/* Simulated Document Sheet */}
          <div className="w-full max-w-md bg-white dark:bg-[#2f3033] border border-[#c4c6cf] p-8 shadow-md rounded-lg relative">
            <div className="absolute top-4 right-4 px-3 py-1 bg-[#d4edda] border border-[#c3e6cb] text-[#155724] text-[10px] font-bold uppercase rounded-md tracking-wider flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">verified</span>
              Digital Verification Seal
            </div>

            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-[#e0e3e5] mx-auto flex items-center justify-center text-[#022448] font-bold mb-2">
                <span className="material-symbols-outlined text-[24px]">school</span>
              </div>
              <h4 className="text-[14px] font-bold text-[#022448]">Academic Record & Certificate</h4>
              <p className="text-[11px] text-[#74777f]">State Admission Scrutiny Repository</p>
            </div>

            <div className="space-y-3 border-t border-b border-[#c4c6cf]/60 py-4 text-[12px] text-[#1a1c1e]">
              <div className="flex justify-between">
                <span className="text-[#74777f]">Document:</span>
                <span className="font-semibold">{documentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#74777f]">Document ID:</span>
                <span className="font-mono font-semibold">WB-DOC-2026-9938</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#74777f]">Verification Status:</span>
                <span className="text-[#155724] font-semibold font-mono">Digital Signature Valid</span>
              </div>
            </div>

            <div className="mt-6 text-center text-[11px] text-[#74777f]">
              Timestamped by University Directorate of Admissions.
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#f4f3f7] border-t border-[#c4c6cf] flex justify-between items-center">
          <button
            onClick={() => alert(`Downloading ${documentName}...`)}
            className="px-4 py-2 border border-[#c4c6cf] bg-white text-[#022448] text-[12px] font-semibold rounded-lg hover:bg-[#e9e7eb] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            {t.common.download}
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#022448] text-white text-[12px] font-semibold rounded-lg hover:bg-[#1e3a5f] transition-colors cursor-pointer"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
