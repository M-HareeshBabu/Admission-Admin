import React from 'react';
import { NavTab, University } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  onNewApplicationClick?: () => void;
  selectedUniversity?: University | null;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  mobileOpen,
  setMobileOpen,
  onNewApplicationClick,
  selectedUniversity,
}) => {
  const { t } = useLanguage();

  const navItems: { id: NavTab; label: string; icon: string }[] = [
    { id: 'dashboard', label: t.nav.dashboard, icon: 'dashboard' },
    { id: 'universities', label: t.nav.universities, icon: 'domain' },
    { id: 'applications', label: t.nav.applications, icon: 'description' },
    { id: 'programmes', label: t.nav.programmes, icon: 'school' },
    { id: 'fees', label: t.nav.fees, icon: 'payments' },
    { id: 'merit-seats', label: t.nav.meritSeats, icon: 'format_list_numbered' },
    { id: 'helpdesk', label: t.nav.helpdesk, icon: 'support_agent' },
    { id: 'reports', label: t.nav.reports, icon: 'bar_chart' },
    { id: 'content', label: t.nav.content, icon: 'edit_note' },
    { id: 'settings', label: t.nav.settings, icon: 'settings' },
  ];

  const handleSelect = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* SideNavBar Container */}
      <aside
        className={`fixed left-0 top-0 h-screen w-[260px] bg-[#f1f5f9] border-r border-[#cbd5e1] flex flex-col p-4 z-50 transition-transform duration-200 ease-in-out md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="px-3 py-2 mb-3 flex flex-col items-start gap-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#022448] flex items-center justify-center text-white shrink-0 shadow-sm">
              <span className="material-symbols-outlined text-[22px]">admin_panel_settings</span>
            </div>
            <div className="min-w-0">
              <h1 className="text-[17px] font-bold leading-tight text-[#022448] truncate">
                {t.common.appName}
              </h1>
              <p className="text-[11px] font-medium text-[#475569] truncate">
                {t.common.appSubtitle}
              </p>
            </div>
          </div>
          {/* Active Tenant Badge */}
          <div className="mt-2.5 w-full bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 animate-pulse"></span>
              <span className="text-[12px] font-semibold text-slate-800 truncate">
                {selectedUniversity ? selectedUniversity.name : t.common.allUniversities}
              </span>
            </div>
            {selectedUniversity && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 font-mono">
                {selectedUniversity.code}
              </span>
            )}
          </div>
        </div>

        {/* CTA Button */}
        <div className="px-1 mb-4">
          <button
            onClick={() => {
              if (onNewApplicationClick) onNewApplicationClick();
              else handleSelect('applications');
            }}
            className="w-full bg-[#022448] hover:bg-[#1e3a5f] text-white py-2.5 px-4 rounded-lg text-[12px] font-bold tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            {t.common.newApplication}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 flex flex-col gap-1 overflow-y-auto scrollbar-hide">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`flex items-center gap-3 px-4 py-2.5 w-full rounded-lg text-left transition-all duration-150 ${
                  isActive
                    ? 'bg-[#022448] text-white font-bold shadow-sm scale-[0.99]'
                    : 'text-[#334155] hover:bg-[#e2e8f0] font-semibold'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
                <span className="text-[13px] truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Actions & Profile */}
        <div className="mt-auto border-t border-[#cbd5e1] pt-3 flex flex-col gap-1">
          <a
            href="#help"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('content');
            }}
            className="flex items-center gap-3 px-4 py-2 text-[#334155] hover:bg-[#e2e8f0] rounded-lg transition-colors text-[13px] font-semibold"
          >
            <span className="material-symbols-outlined text-[20px]">help</span>
            {t.common.helpCenter}
          </a>
          <a
            href="#logout"
            onClick={(e) => {
              e.preventDefault();
              alert(t.common.logout + ' - Session Closed.');
            }}
            className="flex items-center gap-3 px-4 py-2 text-[#b91c1c] hover:bg-[#fee2e2] rounded-lg transition-colors text-[13px] font-semibold"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            {t.common.logout}
          </a>

          <div className="mt-2 px-3 py-2 flex items-center gap-3 bg-white rounded-lg border border-[#cbd5e1] shadow-xs">
            <img
              className="w-8 h-8 rounded-full border border-[#cbd5e1] object-cover shrink-0"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzXnDs_kCbx1HHnviuwDE5h3qas_boM7eG_pzN1Nf8nThQZom8LzDptxKt6iWm4piwGdCvJVJ9HQmsMoZtkJC4-RwSvB3dlhFT55LTcaCindDzh72AVp0k9sFPlgnefFnXCAjCgFZ5v7RhTyYHh71E8zt2AbdrdBLshP4NOos0itPzGyflmypEklKLgTKOztomTqBshZxjtIYCiE3vOj0fy9hRILAE2IkT9oIozlILmRsXhyikC2812Q"
              alt="Admin Avatar"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold text-[#0f172a] truncate">
                {t.common.adminUser}
              </p>
              <p className="text-[11px] text-[#475569] font-medium truncate">
                {t.common.superAdminRole}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
