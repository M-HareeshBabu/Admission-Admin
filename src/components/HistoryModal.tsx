import React from 'react';
import { ActivityLogItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  activities: ActivityLogItem[];
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose, activities }) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-white dark:bg-[#2f3033] border border-[#c4c6cf] rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="p-4 bg-[#f4f3f7] dark:bg-[#1a1c1e] border-b border-[#c4c6cf] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#022448]">history</span>
            <h3 className="text-[16px] font-semibold text-[#1a1c1e] dark:text-white">
              {t.modals.historyTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#74777f] hover:bg-[#e9e7eb] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-4 max-h-[420px] overflow-y-auto space-y-4">
          {activities.map((item) => (
            <div key={item.id} className="flex items-start gap-3 relative pb-1">
              <div className="w-8 h-8 rounded-full bg-[#e0e3e5] flex items-center justify-center shrink-0 z-10 text-[#022448]">
                <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <p className="text-[13px] font-semibold text-[#1a1c1e] dark:text-white">
                    {item.title}
                  </p>
                  <span className="text-[10px] text-[#74777f] font-mono whitespace-nowrap ml-2">
                    {item.timeAgo}
                  </span>
                </div>
                <p className="text-[12px] text-[#43474e]">{item.subtitle}</p>
                {item.universityName && (
                  <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded mt-1 inline-block">
                    {item.universityName}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 bg-[#f4f3f7] border-t border-[#c4c6cf] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#022448] text-white text-[12px] font-semibold rounded-lg hover:bg-[#1e3a5f] transition-colors cursor-pointer"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
