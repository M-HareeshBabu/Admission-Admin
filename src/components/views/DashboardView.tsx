import React, { useState } from 'react';
import { NavTab, ActivityLogItem, University } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface DashboardViewProps {
  setActiveTab: (tab: NavTab) => void;
  activities: ActivityLogItem[];
  onOpenNoticeModal: () => void;
  universities?: University[];
  selectedUniversityId?: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  setActiveTab,
  activities,
  onOpenNoticeModal,
  universities = [],
  selectedUniversityId = 'all',
}) => {
  const { t, formatNumber, formatCurrency, language } = useLanguage();
  const [trendView, setTrendView] = useState<'daily' | 'weekly'>('daily');
  const [syncingGateway, setSyncingGateway] = useState(false);
  const [gatewaySynced, setGatewaySynced] = useState(false);

  const selectedUniv = universities.find((u) => u.id === selectedUniversityId);

  const funnelSteps = [
    { label: t.dashboard.registered, count: 18420, percent: 100, color: 'bg-[#022448]' },
    { label: t.common.applied, count: 12847, percent: 69.7, conversion: '-30.3%', color: 'bg-[#1e3a5f]' },
    { label: t.dashboard.docsSubmitted, count: 9200, percent: 49.9, conversion: '-28.4%', color: 'bg-[#375378]' },
    { label: t.common.shortlisted, count: 6100, percent: 33.1, conversion: '-33.7%', color: 'bg-[#506d93]' },
    { label: t.dashboard.feePaid, count: 4900, percent: 26.6, conversion: '-19.7%', color: 'bg-[#6a87af]' },
    { label: t.common.admitted, count: 4512, percent: 24.5, conversion: '-7.9%', color: 'bg-[#8aa4cf]' }
  ];

  const programChartData = [
    { name: language === 'bn' ? 'বি.টেক কম্পিউটার সায়েন্স (CU)' : 'B.Tech CS & Engg (CU)', applied: 4500, admitted: 1500, code: 'CU' },
    { name: language === 'bn' ? 'বি.টেক মেকানিক্যাল (JU)' : 'B.Tech Mechanical (JU)', applied: 3800, admitted: 1200, code: 'JU' },
    { name: language === 'bn' ? 'এম.এসসি ডেটা সায়েন্স (MAKAUT)' : 'M.Sc Data Science (MAKAUT)', applied: 2800, admitted: 920, code: 'MAKAUT' },
    { name: language === 'bn' ? 'বি.এ. অর্থনীতি (CU/Presidency)' : 'B.A. Economics (Presidency)', applied: 2100, admitted: 850, code: 'PU' },
    { name: language === 'bn' ? 'বি.এ. চারুকলা (বিশ্বভারতী)' : 'B.A. Fine Arts (Visva-Bharati)', applied: 1600, admitted: 540, code: 'VBU' },
    { name: language === 'bn' ? 'এম.টেক এআই (কল্যাণী)' : 'M.Tech AI (Kalyani)', applied: 1007, admitted: 392, code: 'KU' }
  ];

  const universityPerformance = [
    { id: 'univ-1', name: 'University of Calcutta', bnName: 'কলিকাতা বিশ্ববিদ্যালয়', code: 'CU', applied: 18450, intake: 12000, admitted: 9840, fillPct: 82.0, revenue: 18500000 },
    { id: 'univ-2', name: 'Jadavpur University', bnName: 'যাদবপুর বিশ্ববিদ্যালয়', code: 'JU', applied: 14820, intake: 9500, admitted: 8200, fillPct: 86.3, revenue: 14200000 },
    { id: 'univ-5', name: 'MAKAUT WB', bnName: 'মৌলানা আবুল কালাম আজাদ প্রযুক্তি বিশ্ববিদ্যালয়', code: 'MAKAUT', applied: 12150, intake: 8000, admitted: 6540, fillPct: 81.7, revenue: 11200000 },
    { id: 'univ-3', name: 'Visva-Bharati University', bnName: 'বিশ্বভারতী বিশ্ববিদ্যালয়', code: 'VBU', applied: 9340, intake: 6000, admitted: 4890, fillPct: 81.5, revenue: 8600000 },
    { id: 'univ-4', name: 'Presidency University', bnName: 'প্রেসিডেন্সি বিশ্ববিদ্যালয়', code: 'PU', applied: 8760, intake: 5000, admitted: 4210, fillPct: 84.2, revenue: 7900000 },
    { id: 'univ-6', name: 'University of Kalyani', bnName: 'কল্যাণী বিশ্ববিদ্যালয়', code: 'KU', applied: 7290, intake: 4500, admitted: 3620, fillPct: 80.4, revenue: 5800000 },
  ];

  const categoryBreakdown = [
    { label: language === 'bn' ? 'সাধারণ (UR / General)' : 'General (UR)', count: 5820, share: '45.3%', color: 'bg-blue-600' },
    { label: language === 'bn' ? 'তফশিলি জাতি (SC)' : 'Scheduled Caste (SC)', count: 2840, share: '22.1%', color: 'bg-indigo-600' },
    { label: language === 'bn' ? 'ওবিসি-এ (OBC-A)' : 'OBC-A (Minority / Backward)', count: 1420, share: '11.1%', color: 'bg-emerald-600' },
    { label: language === 'bn' ? 'ওবিসি-বি (OBC-B)' : 'OBC-B (More Backward)', count: 1210, share: '9.4%', color: 'bg-teal-600' },
    { label: language === 'bn' ? 'তফশিলি উপজাতি (ST)' : 'Scheduled Tribe (ST)', count: 850, share: '6.6%', color: 'bg-purple-600' },
    { label: language === 'bn' ? 'ইডব্লিউএস (EWS)' : 'Economically Weaker (EWS)', count: 707, share: '5.5%', color: 'bg-amber-600' },
  ];

  const topDepartmentsRanking = [
    { name: 'Computer Science & Engineering', faculty: 'Calcutta University (Salt Lake Campus)', intake: 120, applied: 2450, ratio: '20.4x', cutoff: 'WBJEE Rank ≤ 380', fillPct: 92 },
    { name: 'Mechanical Engineering', faculty: 'Jadavpur University (FET Main)', intake: 100, applied: 1890, ratio: '18.9x', cutoff: 'WBJEE Rank ≤ 520', fillPct: 88 },
    { name: 'Data Science & AI', faculty: 'MAKAUT (Central Campus)', intake: 60, applied: 980, ratio: '16.3x', cutoff: 'JECA / PGET Score ≥ 82%', fillPct: 80 },
    { name: 'Economics (Honours)', faculty: 'Presidency University (College St)', intake: 80, applied: 1240, ratio: '15.5x', cutoff: '10+2 Merit ≥ 94.5%', fillPct: 85 },
    { name: 'Fine Arts & Painting', faculty: 'Visva-Bharati (Kala Bhavana)', intake: 50, applied: 650, ratio: '13.0x', cutoff: 'Practical Portfolio Test', fillPct: 76 }
  ];

  const dailyTrend = [
    { day: language === 'bn' ? '১ মে' : 'May 01', count: 320 },
    { day: language === 'bn' ? '৫ মে' : 'May 05', count: 410 },
    { day: language === 'bn' ? '১০ মে' : 'May 10', count: 580 },
    { day: language === 'bn' ? '১৫ মে' : 'May 15', count: 890 },
    { day: language === 'bn' ? '২০ মে' : 'May 20', count: 1240 },
    { day: language === 'bn' ? '২৫ মে' : 'May 25', count: 980 },
    { day: language === 'bn' ? '৩০ মে' : 'May 30', count: 1450 }
  ];

  const handleGatewaySync = () => {
    setSyncingGateway(true);
    setTimeout(() => {
      setSyncingGateway(false);
      setGatewaySynced(true);
    }, 1200);
  };

  const filteredActivities = activities.filter(
    (act) => selectedUniversityId === 'all' || act.universityId === selectedUniversityId
  );

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Banner / Headline */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-[#e2e8f0] text-[#022448] text-[11px] font-bold rounded-md uppercase tracking-wider">
              {selectedUniv ? selectedUniv.name : t.common.allUniversities}
            </span>
            <span className="text-[12px] font-medium text-[#64748b] font-mono">{t.common.session}</span>
          </div>
          <h2 className="text-[20px] font-bold text-[#022448] tracking-tight">
            {selectedUniv ? `${selectedUniv.name} (${selectedUniv.code}) ${t.nav.dashboard}` : t.dashboard.headerTitle}
          </h2>
          <p className="text-[13px] font-medium text-[#475569]">
            {selectedUniv
              ? `${t.dashboard.tenantHeaderDesc} ${selectedUniv.location}.`
              : t.dashboard.headerDesc}
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-2.5">
          <button
            onClick={() => setActiveTab('universities')}
            className="px-3.5 py-2 bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 text-[12px] font-bold rounded-lg transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">domain</span>
            {t.dashboard.manageTenants} ({formatNumber(universities.length)})
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className="px-3.5 py-2 bg-[#022448] hover:bg-[#1e3a5f] text-white text-[12px] font-bold rounded-lg transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <span className="material-symbols-outlined text-[16px]">description</span>
            {t.dashboard.reviewApplications}
          </button>
          <button
            onClick={() => setActiveTab('fees')}
            className="px-3.5 py-2 bg-white border border-[#cbd5e1] text-[#022448] hover:bg-[#f8fafc] text-[12px] font-bold rounded-lg transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">payments</span>
            {t.dashboard.feeMatrix}
          </button>
        </div>
      </div>

      {/* KPI Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Applications */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-xs hover:border-[#022448] transition-colors">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[12px] font-bold text-[#334155]">{t.dashboard.totalApplications}</span>
            <span className="px-2 py-0.5 bg-[#dcfce7] text-[#166534] text-[11px] font-bold rounded-full flex items-center gap-0.5 font-mono">
              <span className="material-symbols-outlined text-[12px]">trending_up</span>
              +12%
            </span>
          </div>
          <div className="text-[26px] font-extrabold text-[#022448] tracking-tight font-mono">
            {formatNumber(12847)}
          </div>
          <div className="mt-3 space-y-1">
            <div className="flex justify-between text-[11px] font-medium text-[#475569]">
              <span>{t.dashboard.target}: {formatNumber(15000)}</span>
              <span className="font-bold text-[#0f172a] font-mono">{formatNumber('85.6')}%</span>
            </div>
            <div className="w-full h-2 bg-[#f1f5f9] rounded-full overflow-hidden border border-[#cbd5e1]/40">
              <div className="h-full bg-[#022448] rounded-full w-[85.6%]" />
            </div>
          </div>
        </div>

        {/* Under Review */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-xs hover:border-[#022448] transition-colors">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[12px] font-bold text-[#334155]">{t.dashboard.underReview}</span>
            <span className="px-2 py-0.5 bg-[#fee2e2] text-[#991b1b] text-[11px] font-bold rounded-full flex items-center gap-0.5 font-mono">
              <span className="material-symbols-outlined text-[12px]">trending_down</span>
              -5%
            </span>
          </div>
          <div className="text-[26px] font-extrabold text-[#022448] tracking-tight font-mono">
            {formatNumber(3241)}
          </div>
          <div className="mt-3 space-y-1">
            <div className="flex justify-between text-[11px] font-medium text-[#475569]">
              <span>{t.dashboard.pendingDocs}</span>
              <span className="font-bold text-[#0f172a] font-mono">{formatNumber('25.2')}%</span>
            </div>
            <div className="w-full h-2 bg-[#f1f5f9] rounded-full overflow-hidden border border-[#cbd5e1]/40">
              <div className="h-full bg-amber-500 rounded-full w-[25.2%]" />
            </div>
          </div>
        </div>

        {/* Admitted */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-xs hover:border-[#022448] transition-colors">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[12px] font-bold text-[#334155]">{t.dashboard.totalAdmitted}</span>
            <span className="px-2 py-0.5 bg-[#dcfce7] text-[#166534] text-[11px] font-bold rounded-full flex items-center gap-0.5 font-mono">
              <span className="material-symbols-outlined text-[12px]">trending_up</span>
              +8%
            </span>
          </div>
          <div className="text-[26px] font-extrabold text-[#022448] tracking-tight font-mono">
            {formatNumber(4512)}
          </div>
          <div className="mt-3 space-y-1">
            <div className="flex justify-between text-[11px] font-medium text-[#475569]">
              <span>{t.dashboard.seatFilled}</span>
              <span className="font-bold text-[#0f172a] font-mono">{formatNumber('65.0')}%</span>
            </div>
            <div className="w-full h-2 bg-[#f1f5f9] rounded-full overflow-hidden border border-[#cbd5e1]/40">
              <div className="h-full bg-emerald-600 rounded-full w-[65%]" />
            </div>
          </div>
        </div>

        {/* Fee Collected */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-xs hover:border-[#022448] transition-colors">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[12px] font-bold text-[#334155]">{t.dashboard.feeCollected}</span>
            <span className="px-2 py-0.5 bg-[#dcfce7] text-[#166534] text-[11px] font-bold rounded-full flex items-center gap-0.5 font-mono">
              <span className="material-symbols-outlined text-[12px]">trending_up</span>
              +20%
            </span>
          </div>
          <div className="text-[26px] font-extrabold text-[#022448] tracking-tight">
            {formatCurrency('2.4 Cr')}
          </div>
          <div className="mt-3 space-y-1">
            <div className="flex justify-between text-[11px] font-medium text-[#475569]">
              <span>{t.dashboard.invoiced}: {formatCurrency('3.2 Cr')}</span>
              <span className="font-bold text-[#0f172a] font-mono">{formatNumber('75.0')}%</span>
            </div>
            <div className="w-full h-2 bg-[#f1f5f9] rounded-full overflow-hidden border border-[#cbd5e1]/40">
              <div className="h-full bg-[#022448] rounded-full w-[75%]" />
            </div>
          </div>
        </div>
      </div>

      {/* NEW: Multi-University Enrollment & Revenue Comparison Matrix Table & Chart */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#cbd5e1] pb-3">
          <div>
            <h3 className="text-[16px] font-bold text-[#022448] flex items-center gap-2">
              <span className="material-symbols-outlined text-indigo-600">apartment</span>
              {t.dashboard.universityComparison}
            </h3>
            <p className="text-[12px] font-medium text-[#475569]">
              {t.dashboard.universityComparisonDesc}
            </p>
          </div>
          <button
            onClick={() => setActiveTab('universities')}
            className="text-[12px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 self-start sm:self-center"
          >
            {t.universities.title} →
          </button>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px] border-collapse min-w-[700px]">
            <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3">{t.applications.institution}</th>
                <th className="p-3 text-right">{t.universities.applicationsCount}</th>
                <th className="p-3 text-right">{t.dashboard.intakeCapacity}</th>
                <th className="p-3 text-right">{t.common.admitted}</th>
                <th className="p-3 text-center">{t.dashboard.seatFilled}</th>
                <th className="p-3 text-right">{t.universities.revenue}</th>
                <th className="p-3 text-center">{t.common.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {universityPerformance.map((univ) => {
                const isSelected = selectedUniversityId === univ.id;
                return (
                  <tr
                    key={univ.id}
                    className={`hover:bg-slate-50 transition-colors ${
                      isSelected ? 'bg-indigo-50/50 font-bold' : ''
                    }`}
                  >
                    <td className="p-3 flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-md bg-[#022448] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                        {univ.code}
                      </span>
                      <div>
                        <div className="font-bold text-[#0f172a]">
                          {language === 'bn' ? univ.bnName : univ.name}
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono">Code: {univ.code}</div>
                      </div>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-slate-800">
                      {formatNumber(univ.applied)}
                    </td>
                    <td className="p-3 text-right font-mono text-slate-600">
                      {formatNumber(univ.intake)}
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-emerald-700">
                      {formatNumber(univ.admitted)}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                          <div
                            className="h-full bg-emerald-600 rounded-full"
                            style={{ width: `${univ.fillPct}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-mono font-bold text-slate-700">
                          {formatNumber(univ.fillPct)}%
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-indigo-900">
                      {formatCurrency(univ.revenue)}
                    </td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {t.common.active}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admission Funnel & Social Category Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Admission Funnel Analytics Section */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-[15px] font-bold text-[#022448]">
                  {t.dashboard.conversionFunnel}
                </h3>
                <p className="text-[11px] font-medium text-[#475569]">
                  {t.dashboard.funnelDesc}
                </p>
              </div>
              <button
                onClick={() => alert('Generating Admission Funnel Analytics PDF Report...')}
                className="px-2.5 py-1 border border-[#cbd5e1] text-[#022448] text-[11px] font-bold rounded-lg hover:bg-[#f8fafc] flex items-center gap-1 self-start cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">download</span>
                {t.dashboard.exportFunnel}
              </button>
            </div>

            <div className="space-y-3">
              {funnelSteps.map((step, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-[12px]">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#022448] w-28 truncate">{step.label}</span>
                      <span className="font-extrabold text-[#0f172a] font-mono">{formatNumber(step.count)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {step.conversion && (
                        <span className="text-[11px] font-bold text-rose-600 font-mono">
                          {t.dashboard.drop}: {step.conversion}
                        </span>
                      )}
                      <span className="font-bold text-[#334155] font-mono">{formatNumber(step.percent)}%</span>
                    </div>
                  </div>
                  <div className="w-full h-3 bg-[#f1f5f9] rounded-md overflow-hidden relative border border-[#cbd5e1]">
                    <div
                      className={`h-full ${step.color} transition-all duration-500 rounded-r-md`}
                      style={{ width: `${step.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Category Reservation Quota Distribution Chart */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-[15px] font-bold text-[#022448]">
                  {t.dashboard.socialCategoryBreakdown}
                </h3>
                <p className="text-[11px] font-medium text-[#475569]">
                  {t.dashboard.socialCategoryDesc}
                </p>
              </div>
              <span className="text-[11px] font-mono font-bold bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md border border-indigo-200">
                UGC Quota Active
              </span>
            </div>

            <div className="space-y-3 pt-1">
              {categoryBreakdown.map((cat, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between items-center text-[12px] font-bold text-[#0f172a]">
                    <span>{cat.label}</span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-slate-600">{formatNumber(cat.count)}</span>
                      <span className="text-indigo-700 font-extrabold">{formatNumber(cat.share)}</span>
                    </div>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div
                      className={`h-full ${cat.color} rounded-full transition-all duration-500`}
                      style={{ width: cat.share }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#cbd5e1] flex justify-between items-center text-[12px]">
            <span className="text-[11px] font-medium text-slate-500">
              West Bengal Higher Education Statutory Norms Compliant
            </span>
            <button
              onClick={() => setActiveTab('merit-seats')}
              className="text-indigo-600 font-bold hover:underline"
            >
              {t.nav.meritSeats} →
            </button>
          </div>
        </div>
      </div>

      {/* Grid Section: Program Bar Chart & 30-Day Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Program Bar Chart */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-[15px] font-bold text-[#022448]">
                  {t.dashboard.appliedVsAdmitted}
                </h3>
                <p className="text-[12px] font-medium text-[#475569]">{t.dashboard.distributionAcross}</p>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-bold text-[#334155]">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-[#022448] rounded-xs" />
                  <span>{t.common.applied}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-[#8aa4cf] rounded-xs" />
                  <span>{t.common.admitted}</span>
                </div>
              </div>
            </div>

            {/* Custom SVG / HTML Bar Chart */}
            <div className="space-y-3 pt-2">
              {programChartData.map((item, i) => {
                const maxVal = 5000;
                const appliedWidth = (item.applied / maxVal) * 100;
                const admittedWidth = (item.admitted / maxVal) * 100;
                return (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold text-[#0f172a]">
                      <span>{item.name}</span>
                      <span className="text-[#475569] font-mono">
                        {formatNumber(item.applied)} / {formatNumber(item.admitted)}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="w-full h-2 bg-[#f1f5f9] rounded-full overflow-hidden border border-[#cbd5e1]/40">
                        <div
                          className="h-full bg-[#022448] rounded-full"
                          style={{ width: `${appliedWidth}%` }}
                        />
                      </div>
                      <div className="w-full h-2 bg-[#f1f5f9] rounded-full overflow-hidden border border-[#cbd5e1]/40">
                        <div
                          className="h-full bg-[#8aa4cf] rounded-full"
                          style={{ width: `${admittedWidth}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#cbd5e1] flex justify-between items-center text-[12px]">
            <span className="font-medium text-[#475569]">
              {t.dashboard.topFaculty}: B.Tech Computer Science (CU)
            </span>
            <button
              onClick={() => setActiveTab('programmes')}
              className="text-[#022448] font-bold hover:underline cursor-pointer"
            >
              {t.dashboard.configureCutoffs}
            </button>
          </div>
        </div>

        {/* 30-Day Trends Chart */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-[15px] font-bold text-[#022448]">
                  {t.dashboard.volumeTrend}
                </h3>
                <p className="text-[12px] font-medium text-[#475569]">{t.dashboard.dailySubmissionSpikes}</p>
              </div>
              <div className="flex bg-[#e2e8f0] p-0.5 rounded-lg text-[11px] font-bold">
                <button
                  onClick={() => setTrendView('daily')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    trendView === 'daily'
                      ? 'bg-white text-[#022448] shadow-xs'
                      : 'text-[#475569] hover:text-black'
                  }`}
                >
                  {t.dashboard.daily}
                </button>
                <button
                  onClick={() => setTrendView('weekly')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    trendView === 'weekly'
                      ? 'bg-white text-[#022448] shadow-xs'
                      : 'text-[#475569] hover:text-black'
                  }`}
                >
                  {t.dashboard.weekly}
                </button>
              </div>
            </div>

            {/* Sparkline / Bar visualization */}
            <div className="h-44 flex items-end justify-between gap-2 pt-6 px-2 border-b border-[#cbd5e1]">
              {dailyTrend.map((pt, idx) => {
                const heightPct = (pt.count / 1500) * 100;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                    <span className="text-[10px] font-mono font-bold text-[#334155] opacity-0 group-hover:opacity-100 transition-opacity">
                      {formatNumber(pt.count)}
                    </span>
                    <div
                      className="w-full bg-[#022448] hover:bg-indigo-600 rounded-t-sm transition-all duration-300"
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-[10px] font-bold text-[#475569] truncate font-mono">{pt.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 flex justify-between items-center text-[12px]">
            <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
              <span className="material-symbols-outlined text-[16px]">show_chart</span>
              {t.dashboard.peakDay}
            </div>
            <button
              onClick={() => setActiveTab('applications')}
              className="text-[#022448] font-bold hover:underline cursor-pointer"
            >
              {t.dashboard.viewDetailedApps}
            </button>
          </div>
        </div>
      </div>

      {/* Top Academic Programmes Ranking Table */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#cbd5e1] pb-3">
          <div>
            <h3 className="text-[16px] font-bold text-[#022448] flex items-center gap-2">
              <span className="material-symbols-outlined text-indigo-600">military_tech</span>
              {t.dashboard.topProgrammesRanking}
            </h3>
            <p className="text-[12px] font-medium text-[#475569]">
              {t.dashboard.topProgrammesDesc}
            </p>
          </div>
          <button
            onClick={() => setActiveTab('programmes')}
            className="text-[12px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 self-start sm:self-center"
          >
            {t.nav.programmes} →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px] border-collapse min-w-[700px]">
            <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3">{t.programmes.programName}</th>
                <th className="p-3">{t.applications.institution}</th>
                <th className="p-3 text-right">{t.dashboard.intakeCapacity}</th>
                <th className="p-3 text-right">{t.universities.applicationsCount}</th>
                <th className="p-3 text-center">{t.dashboard.demandRatio}</th>
                <th className="p-3">{t.programmes.minPercentage}</th>
                <th className="p-3 text-center">{t.dashboard.seatFilled}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {topDepartmentsRanking.map((dep, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-100 border border-slate-300 text-slate-700 flex items-center justify-center text-[10px] font-bold">
                      {formatNumber(idx + 1)}
                    </span>
                    {dep.name}
                  </td>
                  <td className="p-3 text-slate-600 font-medium">{dep.faculty}</td>
                  <td className="p-3 text-right font-mono font-bold text-slate-700">{formatNumber(dep.intake)}</td>
                  <td className="p-3 text-right font-mono font-bold text-[#022448]">{formatNumber(dep.applied)}</td>
                  <td className="p-3 text-center">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-800 font-mono font-bold text-[11px]">
                      {dep.ratio}
                    </span>
                  </td>
                  <td className="p-3 text-slate-700 font-medium font-mono text-[11px]">{dep.cutoff}</td>
                  <td className="p-3">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                        <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${dep.fillPct}%` }} />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-slate-700">{formatNumber(dep.fillPct)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Gateway Alert & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Activity Feed */}
        <div className="lg:col-span-2 bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          {/* Warning Banner */}
          {!gatewaySynced ? (
            <div className="bg-[#fef3c7] border border-[#fde68a] text-[#92400e] p-4 rounded-xl flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-amber-700 text-[24px]">warning</span>
                <div>
                  <h4 className="text-[13px] font-bold">{t.dashboard.warningGateway}</h4>
                  <p className="text-[12px] font-medium opacity-90">{t.dashboard.warningGatewayDesc}</p>
                </div>
              </div>
              <button
                onClick={handleGatewaySync}
                disabled={syncingGateway}
                className="px-3 py-1.5 bg-[#b45309] hover:bg-[#92400e] text-white text-[12px] font-bold rounded-lg shrink-0 transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
              >
                {syncingGateway ? (
                  <>
                    <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
                    {t.dashboard.syncing}
                  </>
                ) : (
                  t.dashboard.syncGateway
                )}
              </button>
            </div>
          ) : (
            <div className="bg-[#dcfce7] border border-[#bbf7d0] text-[#166534] p-3 rounded-xl flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">check_circle</span>
              <span className="text-[12px] font-bold">{t.dashboard.syncedSuccess}</span>
            </div>
          )}

          <div className="flex justify-between items-center border-b border-[#cbd5e1] pb-2">
            <h3 className="text-[15px] font-bold text-[#022448]">
              {t.dashboard.recentActivity}
            </h3>
            <span className="text-[11px] font-medium text-[#475569]">{t.dashboard.liveStream}</span>
          </div>

          <div className="divide-y divide-[#cbd5e1]">
            {filteredActivities.map((act) => (
              <div key={act.id} className="py-3 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#f1f5f9] border border-[#cbd5e1] flex items-center justify-center shrink-0 text-[#022448]">
                  <span className="material-symbols-outlined text-[18px]">{act.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <div className="flex items-center gap-2">
                      <h4 className="text-[13px] font-bold text-[#0f172a]">
                        {act.title}
                      </h4>
                      {act.universityName && (
                        <span className="text-[10px] bg-slate-100 border border-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-medium">
                          {act.universityName}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#64748b] font-mono font-medium">{act.timeAgo}</span>
                  </div>
                  <p className="text-[12px] font-medium text-[#475569]">{act.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Quick Actions */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-[15px] font-bold text-[#022448] mb-1">
              {t.dashboard.quickActions}
            </h3>
            <p className="text-[12px] font-medium text-[#475569] mb-4">
              {t.dashboard.quickActionsDesc}
            </p>

            <div className="space-y-2.5">
              <button
                onClick={onOpenNoticeModal}
                className="w-full p-3 border border-[#cbd5e1] hover:border-[#022448] bg-[#f8fafc] hover:bg-white rounded-lg text-left transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#022448]">add_alert</span>
                  <div>
                    <div className="text-[13px] font-bold text-[#0f172a]">{t.dashboard.publishNotice}</div>
                    <div className="text-[11px] font-medium text-[#475569]">{t.dashboard.postNoticeDesc}</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[18px] text-[#64748b] group-hover:translate-x-0.5 transition-transform">
                  chevron_right
                </span>
              </button>

              <button
                onClick={() => setActiveTab('programmes')}
                className="w-full p-3 border border-[#cbd5e1] hover:border-[#022448] bg-[#f8fafc] hover:bg-white rounded-lg text-left transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#022448]">event_repeat</span>
                  <div>
                    <div className="text-[13px] font-bold text-[#0f172a]">{t.dashboard.setSchedule}</div>
                    <div className="text-[11px] font-medium text-[#475569]">{t.dashboard.setScheduleDesc}</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[18px] text-[#64748b] group-hover:translate-x-0.5 transition-transform">
                  chevron_right
                </span>
              </button>

              <button
                onClick={() => setActiveTab('fees')}
                className="w-full p-3 border border-[#cbd5e1] hover:border-[#022448] bg-[#f8fafc] hover:bg-white rounded-lg text-left transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#022448]">calculate</span>
                  <div>
                    <div className="text-[13px] font-bold text-[#0f172a]">{t.dashboard.configFees}</div>
                    <div className="text-[11px] font-medium text-[#475569]">{t.dashboard.configFeesDesc}</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[18px] text-[#64748b] group-hover:translate-x-0.5 transition-transform">
                  chevron_right
                </span>
              </button>

              <button
                onClick={() => setActiveTab('content')}
                className="w-full p-3 border border-[#cbd5e1] hover:border-[#022448] bg-[#f8fafc] hover:bg-white rounded-lg text-left transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#022448]">live_help</span>
                  <div>
                    <div className="text-[13px] font-bold text-[#0f172a]">{t.dashboard.manageFaqs}</div>
                    <div className="text-[11px] font-medium text-[#475569]">{t.dashboard.manageFaqsDesc}</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[18px] text-[#64748b] group-hover:translate-x-0.5 transition-transform">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#cbd5e1] text-center">
            <span className="text-[11px] font-medium text-[#64748b] font-mono">
              System Version 4.2.0 • Session 2026-27
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
