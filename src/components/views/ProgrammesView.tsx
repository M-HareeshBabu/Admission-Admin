import React, { useState } from 'react';
import { EligibilityRequirement, ScheduleCycle, University, ExamCenter } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface ProgrammesViewProps {
  eligibilityList: EligibilityRequirement[];
  setEligibilityList: React.Dispatch<React.SetStateAction<EligibilityRequirement[]>>;
  schedules: ScheduleCycle[];
  setSchedules: React.Dispatch<React.SetStateAction<ScheduleCycle[]>>;
  examCenters?: ExamCenter[];
  selectedUniversityId?: string;
  universities?: University[];
}

export const ProgrammesView: React.FC<ProgrammesViewProps> = ({
  eligibilityList,
  setEligibilityList,
  schedules,
  setSchedules,
  examCenters = [],
  selectedUniversityId = 'all',
  universities = [],
}) => {
  const { t, formatNumber } = useLanguage();
  const [subTab, setSubTab] = useState<'eligibility' | 'schedule' | 'entrance'>('eligibility');
  const [hasChanges, setHasChanges] = useState(false);
  const [newSubjectInput, setNewSubjectInput] = useState<{ [id: string]: string }>({});

  const filteredEligibility = eligibilityList.filter(
    (item) => selectedUniversityId === 'all' || item.universityId === selectedUniversityId
  );

  const filteredSchedules = schedules.filter(
    (item) => selectedUniversityId === 'all' || item.universityId === selectedUniversityId
  );

  const filteredCenters = examCenters.filter(
    (item) => selectedUniversityId === 'all' || item.universityId === selectedUniversityId
  );

  const [admitCardsPublished, setAdmitCardsPublished] = useState(false);
  const [generatingRolls, setGeneratingRolls] = useState(false);

  const handleGenerateRolls = () => {
    setGeneratingRolls(true);
    setTimeout(() => {
      setGeneratingRolls(false);
      setAdmitCardsPublished(true);
      alert(t.programmes.admitCardsReady);
    }, 1200);
  };

  const handleMinPercentageChange = (id: string, val: number) => {
    setEligibilityList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, minPercentage: val } : item))
    );
    setHasChanges(true);
  };

  const handleToggleEntrance = (id: string) => {
    setEligibilityList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, entranceExamRequired: !item.entranceExamRequired } : item
      )
    );
    setHasChanges(true);
  };

  const handleToggleStatus = (id: string) => {
    setEligibilityList((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' }
          : item
      )
    );
    setHasChanges(true);
  };

  const handleAddSubjectTag = (id: string) => {
    const text = newSubjectInput[id]?.trim();
    if (!text) return;
    setEligibilityList((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, subjectRequirements: [...item.subjectRequirements, text] }
          : item
      )
    );
    setNewSubjectInput((prev) => ({ ...prev, [id]: '' }));
    setHasChanges(true);
  };

  const handleRemoveSubjectTag = (id: string, subjectIndex: number) => {
    setEligibilityList((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              subjectRequirements: item.subjectRequirements.filter((_, i) => i !== subjectIndex)
            }
          : item
      )
    );
    setHasChanges(true);
  };

  const handleSaveChanges = () => {
    setHasChanges(false);
    alert(t.programmes.saveChanges + ' - Success!');
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-[#e2e8f0] text-[#022448] text-[11px] font-bold rounded-md uppercase tracking-wider">
              {t.nav.programmes}
            </span>
            <span className="text-[12px] font-medium text-[#64748b] font-mono">{t.common.session}</span>
          </div>
          <h2 className="text-[20px] font-bold text-[#022448]">
            {t.programmes.title}
          </h2>
          <p className="text-[13px] font-medium text-[#475569]">
            {t.programmes.subtitle}
          </p>
        </div>

        {hasChanges && (
          <button
            onClick={handleSaveChanges}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5 self-start sm:self-center"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            {t.programmes.saveChanges}
          </button>
        )}
      </div>

      {/* Sub-Tabs Switcher */}
      <div className="flex border-b border-[#cbd5e1]">
        <button
          onClick={() => setSubTab('eligibility')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            subTab === 'eligibility'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">rule</span>
          {t.programmes.tabEligibility}
        </button>
        <button
          onClick={() => setSubTab('schedule')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            subTab === 'schedule'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">calendar_month</span>
          {t.programmes.tabSchedule}
        </button>
        <button
          onClick={() => setSubTab('entrance')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            subTab === 'entrance'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">domain</span>
          {t.programmes.tabCenters}
        </button>
      </div>

      {subTab === 'eligibility' && (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[800px]">
              <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3">{t.programmes.programName}</th>
                  <th className="p-3">{t.applications.institution}</th>
                  <th className="p-3 text-center">{t.programmes.minPercentage}</th>
                  <th className="p-3">{t.programmes.subjectReqs}</th>
                  <th className="p-3 text-center">{t.programmes.entranceExam}</th>
                  <th className="p-3">{t.programmes.examType}</th>
                  <th className="p-3 text-center">{t.common.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredEligibility.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-slate-900">{item.programName}</td>
                    <td className="p-3 text-[11px] font-semibold text-slate-600">{item.universityName || 'Calcutta University'}</td>
                    <td className="p-3 text-center">
                      <input
                        type="number"
                        min="35"
                        max="100"
                        value={item.minPercentage}
                        onChange={(e) => handleMinPercentageChange(item.id, Number(e.target.value))}
                        className="w-16 p-1 text-center font-mono font-bold text-xs border border-slate-300 rounded-lg"
                      />
                      <span className="ml-1 text-xs font-bold text-slate-600">%</span>
                    </td>
                    <td className="p-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.subjectRequirements.map((subj, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium"
                          >
                            {subj}
                            <button
                              onClick={() => handleRemoveSubjectTag(item.id, idx)}
                              className="text-slate-400 hover:text-rose-600 font-bold cursor-pointer"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                        <div className="flex items-center gap-1">
                          <input
                            type="text"
                            placeholder="+ Add Subject"
                            value={newSubjectInput[item.id] || ''}
                            onChange={(e) => setNewSubjectInput({ ...newSubjectInput, [item.id]: e.target.value })}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleAddSubjectTag(item.id);
                            }}
                            className="w-24 px-2 py-0.5 text-[11px] border border-slate-200 rounded"
                          />
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        checked={item.entranceExamRequired}
                        onChange={() => handleToggleEntrance(item.id)}
                        className="rounded text-[#022448] cursor-pointer"
                      />
                    </td>
                    <td className="p-3 font-mono text-[11px] text-indigo-700 font-semibold">
                      {item.examName || 'Merit Based'}
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleToggleStatus(item.id)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                          item.status === 'ACTIVE'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'schedule' && (
        <div className="space-y-4">
          {filteredSchedules.map((cycle) => (
            <div key={cycle.id} className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                <div>
                  <h3 className="font-bold text-[#022448] text-[15px]">{cycle.title}</h3>
                  <p className="text-[11px] text-slate-500">{cycle.universityName}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  {cycle.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {cycle.tracks?.map((tr) => (
                  <div key={tr.id} className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/70 space-y-2">
                    <div className="font-bold text-xs text-slate-800">{tr.trackName}</div>
                    <div className="text-[11px] space-y-1 text-slate-600">
                      <div className="flex justify-between">
                        <span>App Start - End:</span>
                        <span className="font-mono font-bold text-[#022448]">{tr.appStart} - {tr.appEnd}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Late Fee Window:</span>
                        <span className="font-mono text-amber-700">{tr.lateFeePeriod}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Doc Verification:</span>
                        <span className="font-mono text-emerald-700">{tr.docVerification}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'entrance' && (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <h3 className="font-bold text-[#022448] text-[16px] flex items-center gap-2">
                <span className="material-symbols-outlined text-indigo-600">domain_verification</span>
                {t.programmes.tabCenters}
              </h3>
              <p className="text-[12px] text-slate-500 font-medium">
                Real-time regional center capacity utilization and admit card roll numbers generation.
              </p>
            </div>

            <button
              onClick={handleGenerateRolls}
              disabled={generatingRolls || admitCardsPublished}
              className="px-4 py-2.5 bg-[#022448] hover:bg-[#1e3a5f] text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">
                {generatingRolls ? 'sync' : 'badge'}
              </span>
              {generatingRolls ? 'Generating...' : admitCardsPublished ? t.programmes.admitCardsReady : t.programmes.generateAdmitCards}
            </button>
          </div>

          {/* Exam Centers Matrix */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[700px]">
              <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3">{t.programmes.centerCode}</th>
                  <th className="p-3">{t.programmes.centerName}</th>
                  <th className="p-3">{t.programmes.cityState}</th>
                  <th className="p-3 text-right">{t.programmes.capacity}</th>
                  <th className="p-3 text-right">{t.programmes.allocated}</th>
                  <th className="p-3 text-center">{t.programmes.utilization}</th>
                  <th className="p-3 text-center">{t.common.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredCenters.map((ec) => {
                  const util = Math.round((ec.allocatedCandidates / ec.capacity) * 100);
                  return (
                    <tr key={ec.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3 font-mono font-bold text-[#022448]">{ec.centerCode}</td>
                      <td className="p-3 font-bold text-slate-900">{ec.centerName}</td>
                      <td className="p-3 text-slate-600 font-medium">{ec.city}, {ec.state}</td>
                      <td className="p-3 text-right font-mono font-bold text-slate-700">{formatNumber(ec.capacity)}</td>
                      <td className="p-3 text-right font-mono font-bold text-indigo-700">{formatNumber(ec.allocatedCandidates)}</td>
                      <td className="p-3">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                            <div
                              className={`h-full rounded-full ${util >= 90 ? 'bg-amber-600' : 'bg-emerald-600'}`}
                              style={{ width: `${util}%` }}
                            />
                          </div>
                          <span className="font-mono font-bold text-[11px] text-slate-700">{formatNumber(util)}%</span>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            ec.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : ec.status === 'Full'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {ec.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
