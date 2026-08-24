import React, { useState } from 'react';
import { SeatMatrixItem, MeritCandidate, University } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface MeritSeatsViewProps {
  seatMatrix: SeatMatrixItem[];
  setSeatMatrix: React.Dispatch<React.SetStateAction<SeatMatrixItem[]>>;
  meritCandidates: MeritCandidate[];
  setMeritCandidates: React.Dispatch<React.SetStateAction<MeritCandidate[]>>;
  selectedUniversityId?: string;
  universities?: University[];
}

export const MeritSeatsView: React.FC<MeritSeatsViewProps> = ({
  seatMatrix,
  setSeatMatrix,
  meritCandidates,
  setMeritCandidates,
  selectedUniversityId = 'all',
  universities = [],
}) => {
  const { t, formatNumber, language } = useLanguage();
  const [subTab, setSubTab] = useState<'matrix' | 'merit'>('matrix');
  const [filterCategory, setFilterCategory] = useState('All');

  const handlePublishRound = (id: string) => {
    setSeatMatrix((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'Published' } : item))
    );
  };

  const filteredSeatMatrix = seatMatrix.filter(
    (item) => selectedUniversityId === 'all' || item.universityId === selectedUniversityId
  );

  const filteredCandidates = meritCandidates.filter((cand) => {
    if (selectedUniversityId !== 'all' && cand.universityId !== selectedUniversityId) return false;
    if (filterCategory !== 'All' && cand.category !== filterCategory) return false;
    return true;
  });

  const quotaGauges = [
    { name: 'General / Unreserved (50%)', quota: 50, filled: 88, color: 'bg-blue-600' },
    { name: 'OBC-A & OBC-B (17%)', quota: 17, filled: 74, color: 'bg-emerald-600' },
    { name: 'Scheduled Caste - SC (22%)', quota: 22, filled: 82, color: 'bg-indigo-600' },
    { name: 'Scheduled Tribe - ST (6%)', quota: 6, filled: 60, color: 'bg-purple-600' },
    { name: 'Economically Weaker - EWS (10%)', quota: 10, filled: 70, color: 'bg-amber-600' },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-[#e2e8f0] text-[#022448] text-[11px] font-bold rounded-md uppercase tracking-wider">
              {t.nav.meritSeats}
            </span>
            <span className="text-[12px] font-medium text-[#64748b] font-mono">{t.common.session}</span>
          </div>
          <h2 className="text-[20px] font-bold text-[#022448]">
            {t.meritSeats.title}
          </h2>
          <p className="text-[13px] font-medium text-[#475569]">
            {t.meritSeats.subtitle}
          </p>
        </div>

        <button
          onClick={() => {
            alert('Applying West Bengal statutory reservation formula (UR 50%, SC 22%, ST 6%, OBC-A 10%, OBC-B 7%, EWS 10%)...');
          }}
          className="px-3.5 py-2 bg-[#022448] hover:bg-[#1e3a5f] text-white text-[12px] font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-center"
        >
          <span className="material-symbols-outlined text-[16px]">calculate</span>
          {t.meritSeats.applyStatutoryFormula}
        </button>
      </div>

      {/* NEW: Quota Utilization Visual Gauges */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-3">
        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
          <h3 className="font-bold text-[#022448] text-[15px] flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-600">pie_chart</span>
            {t.meritSeats.quotaGauges}
          </h3>
          <span className="text-[11px] font-mono font-bold text-slate-500">Statutory Quota Allotment</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
          {quotaGauges.map((q, idx) => (
            <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
              <div className="text-[11px] font-bold text-slate-800 truncate">{q.name}</div>
              <div className="flex justify-between items-center text-[12px]">
                <span className="text-slate-500 font-medium">Allotment:</span>
                <span className="font-mono font-extrabold text-[#022448]">{formatNumber(q.filled)}%</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className={`h-full ${q.color} rounded-full`} style={{ width: `${q.filled}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sub-Tabs Switcher */}
      <div className="flex border-b border-[#cbd5e1]">
        <button
          onClick={() => setSubTab('matrix')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            subTab === 'matrix'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">event_seat</span>
          {t.meritSeats.tabMatrix}
        </button>
        <button
          onClick={() => setSubTab('merit')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            subTab === 'merit'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">format_list_numbered</span>
          {t.meritSeats.tabMerit} ({formatNumber(filteredCandidates.length)})
        </button>
      </div>

      {subTab === 'matrix' ? (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[800px]">
              <thead className="bg-[#f8fafc] text-slate-700 uppercase text-[10px] font-bold border-b border-[#cbd5e1]">
                <tr>
                  <th className="p-3">{t.meritSeats.programme}</th>
                  <th className="p-3">{t.applications.institution}</th>
                  <th className="p-3 text-right">{t.meritSeats.totalSeats}</th>
                  <th className="p-3 text-right">{t.meritSeats.generalSeats}</th>
                  <th className="p-3 text-right">{t.meritSeats.obcSeats}</th>
                  <th className="p-3 text-right">{t.meritSeats.scSeats}</th>
                  <th className="p-3 text-right">{t.meritSeats.stSeats}</th>
                  <th className="p-3 text-right">{t.meritSeats.ewsSeats}</th>
                  <th className="p-3 text-right">{t.meritSeats.filled}</th>
                  <th className="p-3">{t.meritSeats.round}</th>
                  <th className="p-3 text-center">{t.common.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredSeatMatrix.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-slate-900">{item.programme}</td>
                    <td className="p-3 text-[11px] font-semibold text-slate-600">{item.universityName || 'University of Calcutta'}</td>
                    <td className="p-3 text-right font-mono font-bold text-slate-900">{formatNumber(item.totalSeats)}</td>
                    <td className="p-3 text-right font-mono text-slate-700">{formatNumber(item.generalSeats)}</td>
                    <td className="p-3 text-right font-mono text-slate-700">{formatNumber(item.obcSeats)}</td>
                    <td className="p-3 text-right font-mono text-slate-700">{formatNumber(item.scSeats)}</td>
                    <td className="p-3 text-right font-mono text-slate-700">{formatNumber(item.stSeats)}</td>
                    <td className="p-3 text-right font-mono text-slate-700">{formatNumber(item.ewsSeats)}</td>
                    <td className="p-3 text-right font-mono font-bold text-emerald-700">{formatNumber(item.filledSeats)}</td>
                    <td className="p-3 font-medium text-slate-700 text-[11px]">{item.round}</td>
                    <td className="p-3 text-center">
                      {item.status === 'Published' ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {t.common.published || 'Published'}
                        </span>
                      ) : (
                        <button
                          onClick={() => handlePublishRound(item.id)}
                          className="px-2.5 py-1 bg-[#022448] text-white text-[10px] font-bold rounded-lg cursor-pointer hover:bg-indigo-700"
                        >
                          {t.meritSeats.publishRound}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase">{t.applications.categoryFilter}</span>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="All">{t.common.all}</option>
                <option value="General">General (UR)</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="OBC">OBC</option>
              </select>
            </div>
            <span className="text-[11px] font-mono text-slate-500">Official Provisional Rank Allotment</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[700px]">
              <thead className="bg-[#f8fafc] text-slate-700 uppercase text-[10px] font-bold border-b border-[#cbd5e1]">
                <tr>
                  <th className="p-3 text-center">{t.meritSeats.rank}</th>
                  <th className="p-3">{t.applications.appNo}</th>
                  <th className="p-3">{t.meritSeats.candidateName}</th>
                  <th className="p-3 text-center">{t.applications.category}</th>
                  <th className="p-3 text-right">{t.meritSeats.score}</th>
                  <th className="p-3">{t.meritSeats.allottedSeat}</th>
                  <th className="p-3">{t.applications.institution}</th>
                  <th className="p-3 text-center">{t.common.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredCandidates.map((cand) => (
                  <tr key={cand.appNo} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 text-center font-mono font-extrabold text-[#022448]">
                      #{formatNumber(cand.rank)}
                    </td>
                    <td className="p-3 font-mono font-bold text-slate-700">{cand.appNo}</td>
                    <td className="p-3 font-bold text-slate-900">{cand.name}</td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[10px]">
                        {cand.category}
                      </span>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-slate-800">{formatNumber(cand.score)}%</td>
                    <td className="p-3 text-indigo-700 font-medium text-[11px]">{cand.allottedSeat}</td>
                    <td className="p-3 text-slate-600 text-[11px]">{cand.universityName || 'Calcutta University'}</td>
                    <td className="p-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          cand.status === 'Fee Paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : cand.status === 'Provisionally Approved'
                            ? 'bg-blue-100 text-blue-800'
                            : cand.status === 'Waitlisted'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {cand.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
