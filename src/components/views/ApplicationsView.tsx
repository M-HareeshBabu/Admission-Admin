import React, { useState, useMemo } from 'react';
import { ApplicationRecord, CategoryType, AppStatus, PaymentStatus, University } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface ApplicationsViewProps {
  applications: ApplicationRecord[];
  setApplications: React.Dispatch<React.SetStateAction<ApplicationRecord[]>>;
  onViewDocument: (docName: string, applicantName: string, appNo: string) => void;
  selectedUniversityId?: string;
  universities?: University[];
}

export const ApplicationsView: React.FC<ApplicationsViewProps> = ({
  applications,
  setApplications,
  onViewDocument,
  selectedUniversityId = 'all',
  universities = []
}) => {
  const { t, formatNumber } = useLanguage();
  const [subTab, setSubTab] = useState<'all' | 'scrutiny'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [programFilter, setProgramFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeScrutinyApp, setActiveScrutinyApp] = useState<ApplicationRecord | null>(null);
  const [internalNoteInput, setInternalNoteInput] = useState('');

  // Filter logic
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      const matchesUniversity =
        selectedUniversityId === 'all' || app.universityId === selectedUniversityId;

      const matchesSearch =
        app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.appNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesProgram = programFilter === 'All' || app.programme.includes(programFilter);
      const matchesCategory = categoryFilter === 'All' || app.category === categoryFilter;
      const matchesStatus =
        statusFilter === 'All' ||
        app.docStatus === statusFilter ||
        app.paymentStatus === statusFilter;

      return matchesUniversity && matchesSearch && matchesProgram && matchesCategory && matchesStatus;
    });
  }, [applications, selectedUniversityId, searchTerm, programFilter, categoryFilter, statusFilter]);

  // Metric counts for the overview strip
  const totalCount = applications.filter(a => selectedUniversityId === 'all' || a.universityId === selectedUniversityId).length;
  const verifiedCount = applications.filter(a => (selectedUniversityId === 'all' || a.universityId === selectedUniversityId) && (a.docStatus === 'Docs Verified' || a.docStatus === 'Verified')).length;
  const shortlistedCount = applications.filter(a => (selectedUniversityId === 'all' || a.universityId === selectedUniversityId) && a.docStatus === 'Shortlisted').length;
  const pendingCount = applications.filter(a => (selectedUniversityId === 'all' || a.universityId === selectedUniversityId) && (a.docStatus === 'Docs Pending' || a.docStatus === 'Needs Review' || a.docStatus === 'Applied')).length;
  const rejectedCount = applications.filter(a => (selectedUniversityId === 'all' || a.universityId === selectedUniversityId) && a.docStatus === 'Rejected').length;

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(filteredApps.map((a) => a.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkStatusChange = (newStatus: 'Shortlisted' | 'Rejected' | 'Docs Verified') => {
    setApplications((prev) =>
      prev.map((app) =>
        selectedIds.includes(app.id) ? { ...app, docStatus: newStatus } : app
      )
    );
    setSelectedIds([]);
  };

  const handleApproveScrutiny = () => {
    if (!activeScrutinyApp) return;
    setApplications((prev) =>
      prev.map((app) =>
        app.id === activeScrutinyApp.id
          ? {
              ...app,
              docStatus: 'Docs Verified',
              paymentStatus: 'Paid',
              internalNotes: internalNoteInput || app.internalNotes
            }
          : app
      )
    );
    setActiveScrutinyApp((prev) =>
      prev
        ? {
            ...prev,
            docStatus: 'Docs Verified',
            paymentStatus: 'Paid',
            internalNotes: internalNoteInput || prev.internalNotes
          }
        : null
    );
    alert(`Application #${activeScrutinyApp.appNo} approved for seat allotment!`);
  };

  const handleRejectScrutiny = () => {
    if (!activeScrutinyApp) return;
    setApplications((prev) =>
      prev.map((app) =>
        app.id === activeScrutinyApp.id
          ? {
              ...app,
              docStatus: 'Rejected',
              internalNotes: internalNoteInput || app.internalNotes
            }
          : app
      )
    );
    setActiveScrutinyApp((prev) =>
      prev
        ? {
            ...prev,
            docStatus: 'Rejected',
            internalNotes: internalNoteInput || prev.internalNotes
          }
        : null
    );
    alert(`Application #${activeScrutinyApp.appNo} has been marked as Rejected.`);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-[#e2e8f0] text-[#022448] text-[11px] font-bold rounded-md uppercase tracking-wider">
              {t.nav.applications}
            </span>
            <span className="text-[12px] font-medium text-[#64748b] font-mono">{t.common.session}</span>
          </div>
          <h2 className="text-[20px] font-bold text-[#022448]">
            {t.applications.title}
          </h2>
          <p className="text-[13px] font-medium text-[#475569]">
            {t.applications.subtitle}
          </p>
        </div>

        {selectedIds.length > 0 && (
          <div className="flex items-center gap-2 bg-[#f8fafc] border border-slate-300 p-2 rounded-xl shadow-xs">
            <span className="text-[12px] font-bold text-slate-700 px-2 font-mono">
              {formatNumber(selectedIds.length)} Selected
            </span>
            <button
              onClick={() => handleBulkStatusChange('Docs Verified')}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-lg cursor-pointer"
            >
              {t.applications.markDocsVerified}
            </button>
            <button
              onClick={() => handleBulkStatusChange('Shortlisted')}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] rounded-lg cursor-pointer"
            >
              {t.applications.markShortlisted}
            </button>
            <button
              onClick={() => handleBulkStatusChange('Rejected')}
              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] rounded-lg cursor-pointer"
            >
              {t.applications.markRejected}
            </button>
          </div>
        )}
      </div>

      {/* NEW: Applications Summary Overview Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <button
          onClick={() => setStatusFilter('All')}
          className={`p-3 bg-white rounded-xl border text-left transition-all cursor-pointer shadow-2xs ${
            statusFilter === 'All' ? 'border-[#022448] ring-2 ring-[#022448]/10' : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <span className="text-[11px] font-semibold text-slate-500 block">{t.common.all}</span>
          <div className="text-[20px] font-extrabold text-[#022448] font-mono">{formatNumber(totalCount)}</div>
        </button>

        <button
          onClick={() => setStatusFilter('Docs Verified')}
          className={`p-3 bg-white rounded-xl border text-left transition-all cursor-pointer shadow-2xs ${
            statusFilter === 'Docs Verified' ? 'border-emerald-600 ring-2 ring-emerald-600/10' : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <span className="text-[11px] font-semibold text-emerald-700 block">{t.common.verified}</span>
          <div className="text-[20px] font-extrabold text-emerald-700 font-mono">{formatNumber(verifiedCount)}</div>
        </button>

        <button
          onClick={() => setStatusFilter('Shortlisted')}
          className={`p-3 bg-white rounded-xl border text-left transition-all cursor-pointer shadow-2xs ${
            statusFilter === 'Shortlisted' ? 'border-blue-600 ring-2 ring-blue-600/10' : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <span className="text-[11px] font-semibold text-blue-700 block">{t.common.shortlisted}</span>
          <div className="text-[20px] font-extrabold text-blue-700 font-mono">{formatNumber(shortlistedCount)}</div>
        </button>

        <button
          onClick={() => setStatusFilter('Docs Pending')}
          className={`p-3 bg-white rounded-xl border text-left transition-all cursor-pointer shadow-2xs ${
            statusFilter === 'Docs Pending' ? 'border-amber-600 ring-2 ring-amber-600/10' : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <span className="text-[11px] font-semibold text-amber-700 block">{t.common.pending}</span>
          <div className="text-[20px] font-extrabold text-amber-700 font-mono">{formatNumber(pendingCount)}</div>
        </button>

        <button
          onClick={() => setStatusFilter('Rejected')}
          className={`p-3 bg-white rounded-xl border text-left transition-all cursor-pointer shadow-2xs ${
            statusFilter === 'Rejected' ? 'border-rose-600 ring-2 ring-rose-600/10' : 'border-slate-200 hover:border-slate-300'
          }`}
        >
          <span className="text-[11px] font-semibold text-rose-700 block">{t.common.rejected}</span>
          <div className="text-[20px] font-extrabold text-rose-700 font-mono">{formatNumber(rejectedCount)}</div>
        </button>
      </div>

      {/* Mode Sub-Tabs */}
      <div className="flex border-b border-[#cbd5e1]">
        <button
          onClick={() => setSubTab('all')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            subTab === 'all'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">table_rows</span>
          {t.applications.allApps} ({formatNumber(filteredApps.length)})
        </button>
        <button
          onClick={() => {
            setSubTab('scrutiny');
            if (!activeScrutinyApp && filteredApps.length > 0) {
              setActiveScrutinyApp(filteredApps[0]);
            }
          }}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            subTab === 'scrutiny'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">verified_user</span>
          {t.applications.scrutinyDesk}
        </button>
      </div>

      {/* Control Filters Bar */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
            search
          </span>
          <input
            type="text"
            placeholder={t.applications.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#022448]/20"
          />
        </div>

        <div className="flex items-center flex-wrap gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase">{t.applications.categoryFilter}</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              <option value="All">{t.common.all}</option>
              <option value="General">General (UR)</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
              <option value="OBC">OBC (A+B)</option>
              <option value="EWS">EWS</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase">{t.applications.statusFilter}</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              <option value="All">{t.common.all}</option>
              <option value="Docs Verified">Docs Verified</option>
              <option value="Docs Pending">Docs Pending</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Applied">Applied</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {subTab === 'all' ? (
        /* Applications Table */
        <div className="bg-white border border-[#cbd5e1] rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[900px]">
              <thead className="bg-[#f8fafc] text-slate-700 uppercase text-[10px] font-bold border-b border-[#cbd5e1] tracking-wider">
                <tr>
                  <th className="p-3 w-10 text-center">
                    <input
                      type="checkbox"
                      onChange={handleSelectAll}
                      checked={selectedIds.length === filteredApps.length && filteredApps.length > 0}
                      className="rounded text-[#022448] cursor-pointer"
                    />
                  </th>
                  <th className="p-3">{t.applications.appNo}</th>
                  <th className="p-3">{t.applications.candidateName}</th>
                  <th className="p-3">{t.applications.programme}</th>
                  <th className="p-3">{t.applications.institution}</th>
                  <th className="p-3 text-center">{t.applications.category}</th>
                  <th className="p-3 text-right">{t.applications.meritScore}</th>
                  <th className="p-3 text-center">{t.applications.docStatus}</th>
                  <th className="p-3 text-center">{t.applications.payment}</th>
                  <th className="p-3 text-center">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#cbd5e1]">
                {filteredApps.map((app) => {
                  const isChecked = selectedIds.includes(app.id);
                  return (
                    <tr key={app.id} className={`hover:bg-slate-50 transition-colors ${isChecked ? 'bg-indigo-50/30' : ''}`}>
                      <td className="p-3 text-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleSelectRow(app.id)}
                          className="rounded text-[#022448] cursor-pointer"
                        />
                      </td>
                      <td className="p-3 font-mono font-bold text-[#022448]">{app.appNo}</td>
                      <td className="p-3">
                        <div className="font-bold text-slate-900">{app.applicantName}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{app.email}</div>
                      </td>
                      <td className="p-3 font-medium text-slate-800">{app.programme}</td>
                      <td className="p-3 text-[11px] font-semibold text-slate-600">{app.universityName || 'University of Calcutta'}</td>
                      <td className="p-3 text-center">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[10px]">
                          {app.category}
                        </span>
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-slate-800">
                        {formatNumber(app.marksPercentage)}%
                      </td>
                      <td className="p-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            app.docStatus === 'Docs Verified' || app.docStatus === 'Verified'
                              ? 'bg-emerald-100 text-emerald-800'
                              : app.docStatus === 'Shortlisted'
                              ? 'bg-blue-100 text-blue-800'
                              : app.docStatus === 'Rejected'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {app.docStatus}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            app.paymentStatus === 'Paid'
                              ? 'bg-emerald-100 text-emerald-800'
                              : app.paymentStatus === 'Failed'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {app.paymentStatus}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => {
                            setActiveScrutinyApp(app);
                            setSubTab('scrutiny');
                          }}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-[#022448] hover:text-white rounded-lg text-[11px] font-bold text-slate-700 transition-colors cursor-pointer"
                        >
                          {t.applications.scrutinyDesk}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Scrutiny Desk Mode */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 1 Col: Candidate Queue */}
          <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-xs space-y-2 max-h-[600px] overflow-y-auto">
            <h3 className="font-bold text-[#022448] text-[13px] border-b pb-2">
              Verification Queue ({formatNumber(filteredApps.length)})
            </h3>
            {filteredApps.map((app) => (
              <div
                key={app.id}
                onClick={() => setActiveScrutinyApp(app)}
                className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                  activeScrutinyApp?.id === app.id
                    ? 'border-[#022448] bg-indigo-50/50 shadow-xs'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="font-mono font-bold text-xs text-[#022448]">{app.appNo}</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                    {app.category}
                  </span>
                </div>
                <div className="font-bold text-xs text-slate-900 mt-1">{app.applicantName}</div>
                <div className="text-[11px] text-slate-500 truncate">{app.programme}</div>
              </div>
            ))}
          </div>

          {/* Right 2 Cols: Scrutiny Details & Actions */}
          {activeScrutinyApp && (
            <div className="lg:col-span-2 bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <span className="text-[11px] font-bold text-indigo-600 uppercase font-mono">
                    {activeScrutinyApp.appNo}
                  </span>
                  <h3 className="text-[18px] font-bold text-[#022448]">
                    {activeScrutinyApp.applicantName}
                  </h3>
                  <p className="text-[12px] text-slate-500">{activeScrutinyApp.programme} • {activeScrutinyApp.universityName}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleApproveScrutiny}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    {t.applications.approveAllotment}
                  </button>
                  <button
                    onClick={handleRejectScrutiny}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">cancel</span>
                    {t.applications.rejectApplication}
                  </button>
                </div>
              </div>

              {/* Uploaded Documents */}
              <div>
                <h4 className="text-[13px] font-bold text-slate-800 mb-2">
                  {t.applications.uploadedDocs}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeScrutinyApp.documents?.map((doc, idx) => (
                    <div
                      key={idx}
                      className="p-3 border border-slate-200 rounded-xl bg-slate-50 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="material-symbols-outlined text-rose-600 text-[20px]">picture_as_pdf</span>
                        <div className="truncate">
                          <div className="text-[11px] font-bold text-slate-800 truncate">{doc.name}</div>
                          <div className="text-[9px] text-slate-500">{doc.type}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => onViewDocument(doc.name, activeScrutinyApp.applicantName, activeScrutinyApp.appNo)}
                        className="p-1.5 hover:bg-white rounded text-slate-600 cursor-pointer"
                        title={t.applications.viewDoc}
                      >
                        <span className="material-symbols-outlined text-[16px]">visibility</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scrutiny Internal Notes */}
              <div>
                <label className="block text-[12px] font-bold text-slate-700 mb-1">
                  {t.applications.internalNotes}
                </label>
                <textarea
                  rows={3}
                  value={internalNoteInput || activeScrutinyApp.internalNotes || ''}
                  onChange={(e) => setInternalNoteInput(e.target.value)}
                  placeholder="Add scrutiny audit remarks, verification notes, or reason for flags..."
                  className="w-full p-3 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
