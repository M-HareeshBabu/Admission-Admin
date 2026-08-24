import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onActionClick?: (actionType: string) => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  onActionClick
}) => {
  const { t, language } = useLanguage();
  if (!isOpen) return null;

  const notifications = [
    {
      id: '1',
      title: language === 'bn' ? 'HDFC গেটওয়েতে ফি সিঙ্ক বিলম্ব' : 'Fee Synchronization Delay Detected',
      desc: language === 'bn' ? 'HDFC গেটওয়েতে ১৪টি ট্রানজ্যাকশনের স্বয়ংক্রিয় যাচাইকরণ বাকি আছে।' : 'HDFC gateway reported a temporary response latency for 14 transactions.',
      time: language === 'bn' ? '১০ মিনিট আগে' : '10 mins ago',
      type: 'warning',
      action: language === 'bn' ? 'ফি কনফিগারেশন' : 'Configure Fees'
    },
    {
      id: '2',
      title: language === 'bn' ? 'নতুন প্রার্থী নিবন্ধনে তীব্র বৃদ্ধি' : 'New Candidate Registration Spike',
      desc: language === 'bn' ? 'বিগত ২ ঘণ্টায় বি.টেক কম্পিউটার সায়েন্সে ৪৫০+ নতুন আবেদন জমা পড়েছে।' : 'Over 450 new registrations recorded in B.Tech Computer Science in the last 2 hours.',
      time: language === 'bn' ? '৪৫ মিনিট আগে' : '45 mins ago',
      type: 'info',
      action: language === 'bn' ? 'আবেদনপত্র দেখুন' : 'View Applications'
    },
    {
      id: '3',
      title: language === 'bn' ? 'ল্যাটেরাল এন্ট্রি সময়সূচি ওভারল্যাপ' : 'Lateral Entry Date Overlap Warning',
      desc: language === 'bn' ? 'লেট ফি সময়সীমা নথি যাচাইকরণ পর্বের সাথে ওভারল্যাপ করছে।' : 'Late Fee period overlaps with Document Verification phase.',
      time: language === 'bn' ? '২ ঘণ্টা আগে' : '2 hours ago',
      type: 'alert',
      action: language === 'bn' ? 'ভর্তি ক্যালেন্ডার' : 'Registration Schedule'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4 sm:p-6 bg-black/30 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-[#2f3033] border border-[#c4c6cf] rounded-xl shadow-xl overflow-hidden mt-12 animate-in fade-in slide-in-from-top-4 duration-200">
        <div className="p-4 bg-[#f4f3f7] dark:bg-[#1a1c1e] border-b border-[#c4c6cf] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#022448] text-[20px]">notifications</span>
            <h3 className="text-[16px] font-semibold text-[#1a1c1e] dark:text-white">
              {t.modals.notificationTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#74777f] hover:bg-[#e9e7eb] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="divide-y divide-[#c4c6cf]/60 max-h-[380px] overflow-y-auto">
          {notifications.map((n) => (
            <div key={n.id} className="p-4 hover:bg-[#faf9fc] transition-colors">
              <div className="flex justify-between items-start gap-2 mb-1">
                <span className="text-[13px] font-semibold text-[#1a1c1e] dark:text-white">
                  {n.title}
                </span>
                <span className="text-[11px] text-[#74777f] whitespace-nowrap font-mono">{n.time}</span>
              </div>
              <p className="text-[12px] text-[#43474e] mb-3 leading-snug">{n.desc}</p>
              <button
                onClick={() => {
                  if (onActionClick) onActionClick(n.action);
                  onClose();
                }}
                className="text-[12px] font-semibold text-[#022448] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {n.action}
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>

        <div className="p-3 bg-[#f4f3f7] border-t border-[#c4c6cf] text-center">
          <button
            onClick={onClose}
            className="text-[12px] font-semibold text-[#74777f] hover:text-[#1a1c1e] cursor-pointer"
          >
            {t.modals.markAllRead}
          </button>
        </div>
      </div>
    </div>
  );
};
