import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface AcademicYearModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedYear: string;
  onSelectYear: (year: string) => void;
}

export const AcademicYearModal: React.FC<AcademicYearModalProps> = ({
  isOpen,
  onClose,
  selectedYear,
  onSelectYear,
}) => {
  const { t, formatNumber, language } = useLanguage();
  const [selectedMonth, setSelectedMonth] = useState(4); // May (0-indexed)
  const [activeSemester, setActiveSemester] = useState<'autumn' | 'spring'>('autumn');

  if (!isOpen) return null;

  const academicYears = [
    { year: '2023-24', label: language === 'bn' ? '২০২৩-২৪ (আর্কাইভ)' : '2023-24 (Archived)', status: 'Archived', badgeColor: 'bg-slate-100 text-slate-600' },
    { year: '2024-25', label: language === 'bn' ? '২০২৪-২৫ (বিগত সেশন)' : '2024-25 (Concluded)', status: 'Concluded', badgeColor: 'bg-slate-100 text-slate-700' },
    { year: '2025-26', label: language === 'bn' ? '২০২৫-২৬ (সমাপ্ত)' : '2025-26 (Completed)', status: 'Completed', badgeColor: 'bg-slate-100 text-slate-700' },
    { year: '2026-27', label: language === 'bn' ? '২০২৬-২৭ (বর্তমান সক্রিয়)' : '2026-27 (Current Active)', status: 'Active', badgeColor: 'bg-emerald-100 text-emerald-800' },
    { year: '2027-28', label: language === 'bn' ? '২০২৭-২৮ (আসন্ন)' : '2027-28 (Upcoming)', status: 'Upcoming', badgeColor: 'bg-blue-100 text-blue-800' },
    { year: '2028-29', label: language === 'bn' ? '২০২৮-২৯ (পরিকল্পিত)' : '2028-29 (Planned)', status: 'Planned', badgeColor: 'bg-purple-100 text-purple-800' },
  ];

  const months = language === 'bn'
    ? ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const daysOfWeek = language === 'bn'
    ? ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Dummy milestones for calendar dates
  const milestones: { [key: number]: { title: string; type: 'start' | 'exam' | 'merit' | 'fee' } } = {
    1: { title: 'UG Form Release', type: 'start' },
    12: { title: 'WBJEE Rank Cutoffs', type: 'merit' },
    18: { title: 'Document Verification', type: 'exam' },
    24: { title: 'Round 1 Seat Allotment', type: 'merit' },
    30: { title: 'Fee Payment Deadline', type: 'fee' }
  };

  const handleYearPick = (year: string) => {
    onSelectYear(year);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 bg-gradient-to-r from-[#022448] to-[#1e3a5f] text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/10 rounded-xl">
              <span className="material-symbols-outlined text-[24px]">calendar_month</span>
            </div>
            <div>
              <h3 className="text-[17px] font-bold">
                {language === 'bn' ? 'একাডেমিক ক্যালেন্ডার ও শিক্ষাবর্ষ নির্বাচন' : 'Academic Year & Admission Calendar'}
              </h3>
              <p className="text-[12px] text-slate-300">
                {language === 'bn'
                  ? 'ভর্তি সেশনের শিক্ষাবর্ষ পরিবর্তন করুন এবং একাডেমিক মাইলস্টোন ক্যালেন্ডার পর্যবেক্ষণ করুন।'
                  : 'Switch admission session year and view active semester calendar milestones.'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Section 1: Academic Year Selector Cards */}
          <div>
            <label className="text-[12px] font-bold text-slate-700 uppercase tracking-wider block mb-2.5">
              {language === 'bn' ? '১. শিক্ষাবর্ষ নির্বাচন করুন (Select Academic Session):' : '1. Select Academic Session:'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {academicYears.map((ay) => {
                const isSelected = selectedYear === ay.year;
                return (
                  <button
                    key={ay.year}
                    onClick={() => handleYearPick(ay.year)}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-1.5 ${
                      isSelected
                        ? 'bg-[#022448] text-white border-[#022448] shadow-md scale-105 ring-2 ring-indigo-300'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    <span className="text-[14px] font-extrabold font-mono">{ay.year}</span>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        isSelected ? 'bg-white/20 text-white' : ay.badgeColor
                      }`}
                    >
                      {ay.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Interactive Dummy Calendar Grid */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-bold text-[#022448]">
                  {language === 'bn' ? `সেশন ${selectedYear} একাডেমিক ক্যালেন্ডার` : `Session ${selectedYear} Academic Calendar`}
                </span>
                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 font-bold text-[10px] rounded-md font-mono">
                  {months[selectedMonth]} {selectedYear.split('-')[0]}
                </span>
              </div>

              {/* Month Switcher Controls */}
              <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
                <button
                  onClick={() => setSelectedMonth((prev) => (prev > 0 ? prev - 1 : 11))}
                  className="p-1 hover:bg-slate-100 rounded text-slate-600 cursor-pointer"
                  title="Previous Month"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                </button>
                <span className="px-2 text-xs font-bold text-slate-800 min-w-[80px] text-center font-mono">
                  {months[selectedMonth]}
                </span>
                <button
                  onClick={() => setSelectedMonth((prev) => (prev < 11 ? prev + 1 : 0))}
                  className="p-1 hover:bg-slate-100 rounded text-slate-600 cursor-pointer"
                  title="Next Month"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Calendar Days Table */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {daysOfWeek.map((day, idx) => (
                <div key={idx} className="text-[10px] font-bold text-slate-500 uppercase py-1">
                  {day}
                </div>
              ))}

              {/* Calendar Grid (Days 1 to 31) */}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((dayNum) => {
                const milestone = milestones[dayNum];
                const isHighlighted = !!milestone;
                return (
                  <div
                    key={dayNum}
                    className={`min-h-[44px] p-1 rounded-lg border flex flex-col justify-between items-center transition-all ${
                      isHighlighted
                        ? milestone.type === 'start'
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                          : milestone.type === 'merit'
                          ? 'bg-blue-50 border-blue-300 text-blue-900 font-bold'
                          : 'bg-amber-50 border-amber-300 text-amber-900 font-bold'
                        : 'bg-white border-slate-100 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-[11px] font-mono font-semibold">{formatNumber(dayNum)}</span>
                    {isHighlighted && (
                      <span className="text-[8px] font-bold px-1 rounded bg-white/80 truncate w-full text-center leading-tight">
                        {milestone.title}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Calendar Legend */}
            <div className="flex flex-wrap items-center gap-4 text-[11px] pt-2 border-t border-slate-200">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-slate-600 font-medium">{language === 'bn' ? 'আবেদন শুরু' : 'Admissions Open'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span className="text-slate-600 font-medium">{language === 'bn' ? 'মেধা তালিকা ও আসন বরাদ্দ' : 'Merit List & Allotment'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="text-slate-600 font-medium">{language === 'bn' ? 'ফি পরিশোধের শেষ দিন' : 'Fee Settlement Due'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <div className="text-[12px] font-medium text-slate-600">
            {language === 'bn' ? 'নির্বাচিত শিক্ষাবর্ষ:' : 'Active Session:'}{' '}
            <span className="font-mono font-bold text-[#022448]">AY {selectedYear}</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#022448] hover:bg-[#1e3a5f] text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
          >
            {language === 'bn' ? 'শিক্ষাবর্ষ প্রয়োগ করুন' : 'Apply Academic Year'}
          </button>
        </div>
      </div>
    </div>
  );
};
