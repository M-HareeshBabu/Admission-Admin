import React, { useState } from 'react';
import { SupportTicket, University } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface HelpdeskViewProps {
  tickets: SupportTicket[];
  setTickets: React.Dispatch<React.SetStateAction<SupportTicket[]>>;
  selectedUniversityId?: string;
  universities?: University[];
}

export const HelpdeskView: React.FC<HelpdeskViewProps> = ({
  tickets,
  setTickets,
  selectedUniversityId = 'all',
  universities = [],
}) => {
  const { t, formatNumber } = useLanguage();
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [replyText, setReplyText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const handleSendReply = () => {
    if (!selectedTicket || !replyText.trim()) return;

    const newMessage = {
      sender: 'Admission Officer (You)',
      text: replyText,
      time: 'Just now',
      isStaff: true
    };

    const updatedTickets = tickets.map((t) =>
      t.id === selectedTicket.id
        ? {
            ...t,
            status: 'In Review' as const,
            lastUpdated: 'Just now',
            messages: [...t.messages, newMessage]
          }
        : t
    );

    setTickets(updatedTickets);
    setSelectedTicket({
      ...selectedTicket,
      status: 'In Review',
      messages: [...selectedTicket.messages, newMessage]
    });
    setReplyText('');
  };

  const handleMarkResolved = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: 'Resolved' } : t))
    );
    if (selectedTicket?.id === ticketId) {
      setSelectedTicket((prev) => (prev ? { ...prev, status: 'Resolved' } : null));
    }
  };

  const filteredTickets = tickets.filter((t) => {
    if (selectedUniversityId !== 'all' && t.universityId !== selectedUniversityId) return false;
    if (categoryFilter !== 'All' && t.category !== categoryFilter) return false;
    if (
      searchTerm &&
      !t.subject.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !t.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !t.appNo.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const grievanceCategories = [
    { name: 'Payment & Gateway Callback', count: 18, share: '45%', color: 'bg-blue-600' },
    { name: 'Document Re-upload / OBC SDO renewal', count: 12, share: '30%', color: 'bg-indigo-600' },
    { name: 'Eligibility & Domicile Queries', count: 6, share: '15%', color: 'bg-purple-600' },
    { name: 'Portal Login & OTP Verification', count: 4, share: '10%', color: 'bg-emerald-600' },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-[#e2e8f0] text-[#022448] text-[11px] font-bold rounded-md uppercase tracking-wider">
              {t.nav.helpdesk}
            </span>
            <span className="text-[12px] font-medium text-[#64748b] font-mono">{t.common.session}</span>
          </div>
          <h2 className="text-[20px] font-bold text-[#022448]">
            {t.helpdesk.title}
          </h2>
          <p className="text-[12px] font-medium text-[#475569]">
            {t.helpdesk.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 bg-amber-50 text-amber-900 border border-amber-300 rounded-xl text-[12px] font-bold">
            {t.helpdesk.pendingHighPriority} (2)
          </span>
        </div>
      </div>

      {/* NEW: Grievance Resolution & SLA Metrics Visual Chart */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-3">
        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
          <h3 className="font-bold text-[#022448] text-[15px] flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-600">query_stats</span>
            {t.helpdesk.resolutionMetrics}
          </h3>
          <span className="text-[11px] font-mono font-bold bg-emerald-50 text-emerald-800 px-2 py-1 rounded-md border border-emerald-200">
            Average Resolution Time: 1.8 Hours (98.4% SLA Compliance)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {grievanceCategories.map((gc, idx) => (
            <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
              <div className="text-[11px] font-bold text-slate-800 truncate">{gc.name}</div>
              <div className="flex justify-between items-center text-[12px]">
                <span className="text-slate-500 font-medium">Volume:</span>
                <span className="font-mono font-bold text-[#022448]">{formatNumber(gc.count)} tickets ({gc.share})</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className={`h-full ${gc.color} rounded-full`} style={{ width: gc.share }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Ticket Table */}
        <div className="lg:col-span-2 bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#cbd5e1] pb-3">
            <div className="relative flex-1 max-w-sm">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
                search
              </span>
              <input
                type="text"
                placeholder="Search ticket subject, applicant or app no..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase">{t.applications.categoryFilter}</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="All">{t.common.all}</option>
                <option value="Payment Issue">Payment Issue</option>
                <option value="Document Correction">Document Correction</option>
                <option value="Eligibility Query">Eligibility Query</option>
                <option value="Login / OTP">Login / OTP</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[600px]">
              <thead className="bg-[#f8fafc] text-slate-700 uppercase text-[10px] font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3">{t.helpdesk.ticketNo}</th>
                  <th className="p-3">{t.helpdesk.applicant}</th>
                  <th className="p-3">{t.helpdesk.subject}</th>
                  <th className="p-3 text-center">{t.helpdesk.priority}</th>
                  <th className="p-3 text-center">{t.common.status}</th>
                  <th className="p-3">{t.helpdesk.lastUpdated}</th>
                  <th className="p-3 text-center">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredTickets.map((tk) => {
                  const isSelected = selectedTicket?.id === tk.id;
                  return (
                    <tr
                      key={tk.id}
                      onClick={() => setSelectedTicket(tk)}
                      className={`hover:bg-slate-50 transition-colors cursor-pointer ${
                        isSelected ? 'bg-indigo-50/40' : ''
                      }`}
                    >
                      <td className="p-3 font-mono font-bold text-[#022448]">{tk.ticketNo}</td>
                      <td className="p-3">
                        <div className="font-bold text-slate-900">{tk.applicantName}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{tk.appNo}</div>
                      </td>
                      <td className="p-3 font-medium text-slate-800 max-w-[200px] truncate">{tk.subject}</td>
                      <td className="p-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            tk.priority === 'High'
                              ? 'bg-rose-100 text-rose-800'
                              : tk.priority === 'Medium'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {tk.priority}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            tk.status === 'Resolved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : tk.status === 'In Review'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {tk.status}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-[10px] text-slate-500">{tk.lastUpdated}</td>
                      <td className="p-3 text-center">
                        {tk.status !== 'Resolved' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarkResolved(tk.id);
                            }}
                            className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-[10px] font-bold border border-emerald-200"
                          >
                            Resolve
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Ticket Thread & Response */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col justify-between space-y-4">
          {selectedTicket ? (
            <>
              <div>
                <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-indigo-600">{selectedTicket.ticketNo}</span>
                    <h3 className="font-bold text-slate-900 text-[14px]">{selectedTicket.applicantName}</h3>
                    <p className="text-[11px] text-slate-500">{selectedTicket.appNo}</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      selectedTicket.status === 'Resolved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {selectedTicket.status}
                  </span>
                </div>

                <div className="py-3">
                  <h4 className="text-[12px] font-bold text-[#022448] mb-1">{selectedTicket.subject}</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {selectedTicket.category}
                  </span>
                </div>

                {/* Messages Thread */}
                <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                  {selectedTicket.messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl text-[12px] ${
                        m.isStaff
                          ? 'bg-indigo-50 border border-indigo-100 text-slate-800 ml-3'
                          : 'bg-slate-50 border border-slate-200 text-slate-800 mr-3'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 mb-1">
                        <span>{m.sender}</span>
                        <span className="font-mono">{m.time}</span>
                      </div>
                      <p>{m.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reply Box */}
              <div className="border-t border-slate-200 pt-3 space-y-2">
                <textarea
                  rows={2}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={t.helpdesk.typeReplyPlaceholder}
                  className="w-full p-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#022448]/20"
                />
                <button
                  onClick={handleSendReply}
                  disabled={!replyText.trim()}
                  className="w-full py-2 bg-[#022448] hover:bg-[#1e3a5f] disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">send</span>
                  {t.helpdesk.sendReply}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <span className="material-symbols-outlined text-[48px] mb-2">support_agent</span>
              <p className="text-xs font-semibold">Select a grievance ticket from the table to view conversation thread</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
