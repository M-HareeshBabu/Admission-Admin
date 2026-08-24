import React from 'react';
import { University } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface TopHeaderProps {
  onToggleMobileMenu: () => void;
  onOpenNotifications: () => void;
  onOpenHistory: () => void;
  onOpenYearCalendar?: () => void;
  academicYear?: string;
  unreadCount?: number;
  portalLive?: boolean;
  universities?: University[];
  selectedUniversityId?: string;
  onSelectUniversity?: (id: string) => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onToggleMobileMenu,
  onOpenNotifications,
  onOpenHistory,
  onOpenYearCalendar,
  academicYear = '2026-27',
  unreadCount = 3,
  portalLive = true,
  universities = [],
  selectedUniversityId = 'all',
  onSelectUniversity,
}) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 h-16 w-full bg-white border-b border-[#cbd5e1] px-4 md:px-6 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-2 rounded-lg text-[#334155] hover:bg-[#f1f5f9] transition-colors"
          aria-label="Toggle Navigation"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <h1 className="text-[16px] md:text-[18px] font-bold text-[#022448] tracking-tight truncate hidden lg:block">
          {t.common.appName}
        </h1>

        {/* University Switcher Selector */}
        {universities.length > 0 && onSelectUniversity && (
          <div className="flex items-center gap-2 bg-[#f8fafc] border border-slate-300 rounded-xl px-3 py-1.5 shadow-2xs">
            <span className="material-symbols-outlined text-[18px] text-indigo-600">domain</span>
            <select
              value={selectedUniversityId}
              onChange={(e) => onSelectUniversity(e.target.value)}
              className="bg-transparent text-xs md:text-sm font-bold text-slate-800 focus:outline-none cursor-pointer pr-1"
            >
              <option value="all">🌐 {t.common.allUniversities}</option>
              {universities.map((univ) => (
                <option key={univ.id} value={univ.id}>
                  🏛️ {univ.name} ({univ.code})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-[#dcfce7] border border-[#bbf7d0] rounded-full text-[#166534] text-[12px] font-bold">
          <div className={`w-2 h-2 rounded-full ${portalLive ? 'bg-[#166534] animate-pulse' : 'bg-amber-600'}`} />
          <span>{portalLive ? t.common.portalLive : t.common.maintenanceMode}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Language Switcher Button Group */}
        <div className="flex items-center bg-[#f1f5f9] p-1 rounded-xl border border-[#cbd5e1] shadow-2xs">
          <div className="flex items-center px-1.5 text-slate-500">
            <span className="material-symbols-outlined text-[16px]">translate</span>
          </div>
          <button
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
              language === 'en'
                ? 'bg-[#022448] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
            title="Switch interface to English"
          >
            English
          </button>
          <button
            onClick={() => setLanguage('bn')}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
              language === 'bn'
                ? 'bg-[#022448] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
            title="বাংলায় ইন্টারফেস পরিবর্তন করুন"
          >
            বাংলা
          </button>
        </div>

        {/* Interactive Academic Year Selector Button with Calendar icon */}
        <button
          onClick={onOpenYearCalendar}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#f8fafc] hover:bg-indigo-50 border border-slate-300 hover:border-indigo-300 rounded-xl text-[#022448] text-[12px] font-bold shadow-2xs transition-all cursor-pointer group"
          title="Click to open Academic Year & Calendar Picker"
        >
          <span className="material-symbols-outlined text-[16px] text-indigo-600 group-hover:scale-110 transition-transform">
            calendar_month
          </span>
          <span className="font-mono">AY {academicYear}</span>
          <span className="material-symbols-outlined text-[14px] text-slate-400">
            expand_more
          </span>
        </button>

        <button
          onClick={onOpenHistory}
          className="p-2 rounded-full text-[#334155] hover:text-[#022448] hover:bg-[#f1f5f9] transition-colors relative cursor-pointer"
          title={t.common.auditHistory}
        >
          <span className="material-symbols-outlined text-[22px]">history</span>
        </button>

        <button
          onClick={onOpenNotifications}
          className="p-2 rounded-full text-[#334155] hover:text-[#022448] hover:bg-[#f1f5f9] transition-colors relative cursor-pointer"
          title={t.common.notifications}
        >
          <span className="material-symbols-outlined text-[22px]">notifications</span>
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#b91c1c] rounded-full ring-2 ring-white" />
          )}
        </button>

        <div className="w-8 h-8 rounded-full border border-[#cbd5e1] overflow-hidden bg-[#e2e8f0] shrink-0 ml-1">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2RP3oxhqKtvw5BK0TKb2IEF96Ru0xS5gzwxOSjV2FziOBbVzsIRKhdcXYxKeJMjloTOyAKNCt8lee0hfjtN0Q8QqFsjYsZO1nTtEdJb8ajRnLM9itKLkhVE45ne-qOIFNz4f04Nylk8dAZAJnm3f0ZaNAgQIDjjO-sjd4Bsx10l5GkROXfStSmRHouUMR_fT2aSt-UDUSPxOOJSha05LeUd2CHPsy2BtlY2W29dGnTLTaqqw-_0SBCA"
            alt="Admin Profile"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};
