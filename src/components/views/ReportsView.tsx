import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const ReportsView: React.FC = () => {
  const { t, formatNumber } = useLanguage();
  const [migratingSLC, setMigratingSLC] = useState(false);
  const [slcMigrated, setSlcMigrated] = useState(false);

  const reportsList = [
    {
      title: 'UGC / Statutory Category Enrollment Report',
      description: 'Program-wise category enrollment breakup (UR, OBC-A, OBC-B, SC, ST, EWS, PwD) for UGC statutory audit compliance.',
      fileFormat: 'CSV / EXCEL',
      lastGenerated: 'Today, 09:30 AM'
    },
    {
      title: 'Payment Gateway Settlement & Refund Reconciliation Log',
      description: 'Transaction-level log mapping SBI ePay and ICICI gateway callbacks, fee credits, and pending refunds.',
      fileFormat: 'CSV',
      lastGenerated: 'Yesterday'
    },
    {
      title: 'WBJEE / CUET Entrance Score & Merit Cut-Off Analysis',
      description: 'Minimum and maximum percentile scores for Round 1 & Round 2 allotments across all engineering and arts departments.',
      fileFormat: 'PDF Report',
      lastGenerated: '11 May 2026'
    },
    {
      title: 'Geographic & Domicile Distribution Summary',
      description: 'District-wise breakdown of West Bengal applicants for Ministry of Education AISHE portal reporting.',
      fileFormat: 'EXCEL',
      lastGenerated: '08 May 2026'
    }
  ];

  const ugcAdherenceData = [
    { category: 'General / Unreserved (UR)', quota: '50.0%', sanctioned: 2500, filled: 2420, adherence: '96.8%', status: 'Compliant' },
    { category: 'Scheduled Caste (SC)', quota: '22.0%', sanctioned: 1100, filled: 1040, adherence: '94.5%', status: 'Compliant' },
    { category: 'Scheduled Tribe (ST)', quota: '6.0%', sanctioned: 300, filled: 270, adherence: '90.0%', status: 'Compliant' },
    { category: 'OBC-A (Minority / Backward)', quota: '10.0%', sanctioned: 500, filled: 480, adherence: '96.0%', status: 'Compliant' },
    { category: 'OBC-B (More Backward)', quota: '7.0%', sanctioned: 350, filled: 335, adherence: '95.7%', status: 'Compliant' },
    { category: 'Economically Weaker Section (EWS)', quota: '10.0%', sanctioned: 500, filled: 450, adherence: '90.0%', status: 'Compliant' },
  ];

  const handleMigrateSLC = () => {
    setMigratingSLC(true);
    setTimeout(() => {
      setMigratingSLC(false);
      setSlcMigrated(true);
      alert('Success! All 198 fee-paid admitted applicants migrated to University Student Lifecycle System (SLC) with permanent roll numbers generated.');
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-800 text-[11px] font-bold rounded-md uppercase tracking-wider">
              {t.reports.title}
            </span>
            <span className="text-[12px] font-medium text-[#64748b] font-mono">{t.common.session}</span>
          </div>
          <h2 className="text-[20px] font-bold text-[#022448]">
            {t.reports.title}
          </h2>
          <p className="text-[13px] font-medium text-[#475569]">
            {t.reports.subtitle}
          </p>
        </div>

        <button
          onClick={() => alert('Generating full Master Admission Consolidated Audit Zip...')}
          className="px-4 py-2.5 bg-[#022448] text-white text-[12px] font-bold rounded-xl hover:bg-[#1e3a5f] shadow-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-center"
        >
          <span className="material-symbols-outlined text-[18px]">download</span>
          {t.reports.exportAllAudits}
        </button>
      </div>

      {/* Student Lifecycle System (SLC) Migration Panel */}
      <div className="bg-gradient-to-r from-slate-900 via-[#022448] to-slate-900 text-white rounded-xl p-5 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-white/10 rounded-xl text-indigo-300">
            <span className="material-symbols-outlined text-[28px]">school</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[16px] font-bold">{t.reports.slcTitle}</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {t.reports.slcActive}
              </span>
            </div>
            <p className="text-[12px] text-slate-300 mt-1 max-w-2xl">
              {t.reports.slcDesc}
            </p>
          </div>
        </div>

        <button
          onClick={handleMigrateSLC}
          disabled={migratingSLC}
          className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-[12px] rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">
            {migratingSLC ? 'sync' : slcMigrated ? 'check_circle' : 'cloud_upload'}
          </span>
          {migratingSLC ? t.reports.migrating : slcMigrated ? t.reports.migratedDone : t.reports.migrateToSlc}
        </button>
      </div>

      {/* NEW: UGC Category Reservation Adherence Audit Table & Chart */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#cbd5e1] pb-3">
          <div>
            <h3 className="text-[16px] font-bold text-[#022448] flex items-center gap-2">
              <span className="material-symbols-outlined text-indigo-600">verified</span>
              {t.reports.ugcAdherenceTable}
            </h3>
            <p className="text-[12px] font-medium text-[#475569]">
              {t.reports.ugcAdherenceDesc}
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-emerald-50 border border-emerald-200 text-emerald-800 px-2.5 py-1 rounded-lg">
            100% Statutory Adherence
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px] border-collapse min-w-[700px]">
            <thead className="bg-[#f8fafc] text-slate-700 uppercase text-[10px] font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Reservation Category</th>
                <th className="p-3 text-center">Statutory Quota %</th>
                <th className="p-3 text-right">Sanctioned Seats</th>
                <th className="p-3 text-right">Filled / Allotted</th>
                <th className="p-3 text-center">Adherence Rate</th>
                <th className="p-3 text-center">Compliance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ugcAdherenceData.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-bold text-slate-900">{item.category}</td>
                  <td className="p-3 text-center font-mono font-bold text-slate-700">{formatNumber(item.quota)}</td>
                  <td className="p-3 text-right font-mono text-slate-700">{formatNumber(item.sanctioned)}</td>
                  <td className="p-3 text-right font-mono font-bold text-[#022448]">{formatNumber(item.filled)}</td>
                  <td className="p-3">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                        <div className="h-full bg-emerald-600 rounded-full" style={{ width: item.adherence }} />
                      </div>
                      <span className="font-mono font-bold text-[11px] text-slate-800">{formatNumber(item.adherence)}</span>
                    </div>
                  </td>
                  <td className="p-3 text-center">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operational Bulk Downloads Desk */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
          <div>
            <h3 className="text-[15px] font-bold text-[#022448]">{t.reports.bulkDownloadsDesk}</h3>
            <p className="text-[12px] font-medium text-[#64748b]">{t.reports.bulkDownloadsDesc}</p>
          </div>
          <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md font-mono">
            Zip Archiver Online
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 border border-[#cbd5e1] rounded-xl bg-[#f8fafc] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-indigo-600 text-[24px]">photo_library</span>
              <div>
                <div className="text-[13px] font-bold text-[#0f172a]">{t.reports.candidatePhotos}</div>
                <div className="text-[11px] text-[#64748b] font-medium">{t.reports.verifiedPhotosDesc}</div>
              </div>
            </div>
            <button
              onClick={() => alert('Downloading Candidate Photos Zip Archive (142 MB)...')}
              className="p-2 bg-white border border-[#cbd5e1] hover:bg-indigo-50 text-[#022448] rounded-lg shadow-2xs cursor-pointer"
              title="Download Zip"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
            </button>
          </div>

          <div className="p-4 border border-[#cbd5e1] rounded-xl bg-[#f8fafc] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-indigo-600 text-[24px]">draw</span>
              <div>
                <div className="text-[13px] font-bold text-[#0f172a]">{t.reports.candidateSignatures}</div>
                <div className="text-[11px] text-[#64748b] font-medium">{t.reports.signaturesDesc}</div>
              </div>
            </div>
            <button
              onClick={() => alert('Downloading Candidate Signatures Zip Archive (88 MB)...')}
              className="p-2 bg-white border border-[#cbd5e1] hover:bg-indigo-50 text-[#022448] rounded-lg shadow-2xs cursor-pointer"
              title="Download Zip"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
            </button>
          </div>

          <div className="p-4 border border-[#cbd5e1] rounded-xl bg-[#f8fafc] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-indigo-600 text-[24px]">dataset</span>
              <div>
                <div className="text-[13px] font-bold text-[#0f172a]">{t.reports.masterDbDump}</div>
                <div className="text-[11px] text-[#64748b] font-medium">{t.reports.masterDbDesc}</div>
              </div>
            </div>
            <button
              onClick={() => alert('Downloading Master Application Database CSV (14 MB)...')}
              className="p-2 bg-white border border-[#cbd5e1] hover:bg-indigo-50 text-[#022448] rounded-lg shadow-2xs cursor-pointer"
              title="Download CSV"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
            </button>
          </div>
        </div>
      </div>

      {/* Statutory Exporter Cards */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
        <h3 className="text-[16px] font-bold text-[#022448] border-b border-[#cbd5e1] pb-3">
          {t.reports.statutoryModules}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reportsList.map((report, idx) => (
            <div
              key={idx}
              className="p-4 border border-[#cbd5e1] rounded-xl bg-[#f8fafc] hover:bg-white transition-colors flex flex-col justify-between gap-3 shadow-2xs"
            >
              <div>
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-bold text-[#022448] text-[14px]">
                    {report.title}
                  </h4>
                  <span className="px-2 py-0.5 text-[10px] font-extrabold rounded-md bg-[#e2e8f0] text-[#022448] shrink-0 font-mono">
                    {report.fileFormat}
                  </span>
                </div>
                <p className="text-[12px] font-medium text-[#475569] mt-1">
                  {report.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#cbd5e1] pt-3 text-[11px]">
                <span className="font-medium text-[#64748b]">
                  {t.reports.lastSynced} {report.lastGenerated}
                </span>
                <button
                  onClick={() => alert(`Downloading ${report.title}...`)}
                  className="px-3 py-1 bg-[#022448] text-white font-bold text-[11px] rounded-lg hover:bg-[#1e3a5f] shadow-xs cursor-pointer flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[14px]">file_download</span>
                  {t.common.download}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
