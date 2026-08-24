import React, { useState } from 'react';
import { ProgrammeFeeRow, FeeMatrixRow, University, TransactionRecord, RefundRequest } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface FeesViewProps {
  feeStructure: ProgrammeFeeRow[];
  setFeeStructure: React.Dispatch<React.SetStateAction<ProgrammeFeeRow[]>>;
  feeMatrix: FeeMatrixRow[];
  setFeeMatrix: React.Dispatch<React.SetStateAction<FeeMatrixRow[]>>;
  transactions?: TransactionRecord[];
  refunds?: RefundRequest[];
  setRefunds?: React.Dispatch<React.SetStateAction<RefundRequest[]>>;
  selectedUniversityId?: string;
  universities?: University[];
}

export const FeesView: React.FC<FeesViewProps> = ({
  feeStructure,
  setFeeStructure,
  feeMatrix,
  setFeeMatrix,
  transactions = [],
  refunds = [],
  setRefunds,
  selectedUniversityId = 'all',
  universities = [],
}) => {
  const { t, formatNumber, formatCurrency, language } = useLanguage();
  const [subTab, setSubTab] = useState<'config' | 'matrix' | 'transactions' | 'refunds'>('config');
  const [hasEdits, setHasEdits] = useState(false);
  const [txnSearch, setTxnSearch] = useState('');

  const filteredFeeStructure = feeStructure.filter(
    (row) => selectedUniversityId === 'all' || row.universityId === selectedUniversityId
  );

  const filteredFeeMatrix = feeMatrix.filter(
    (row) => selectedUniversityId === 'all' || row.universityId === selectedUniversityId
  );

  const filteredTransactions = transactions.filter((t) => {
    const matchesTenant = selectedUniversityId === 'all' || t.universityId === selectedUniversityId;
    const matchesSearch =
      t.transactionId.toLowerCase().includes(txnSearch.toLowerCase()) ||
      t.applicantName.toLowerCase().includes(txnSearch.toLowerCase()) ||
      t.appNo.toLowerCase().includes(txnSearch.toLowerCase());
    return matchesTenant && matchesSearch;
  });

  const filteredRefunds = refunds.filter(
    (r) => selectedUniversityId === 'all' || r.universityId === selectedUniversityId
  );

  const handleFeeRowChange = (id: string, field: keyof ProgrammeFeeRow, value: any) => {
    setFeeStructure((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
    setHasEdits(true);
  };

  const handleSaveFeeConfig = () => {
    setHasEdits(false);
    alert(t.fees.saveFeeConfig + ' - Saved successfully!');
  };

  const handleApproveRefund = (refundId: string) => {
    if (setRefunds) {
      setRefunds((prev) =>
        prev.map((r) => (r.id === refundId ? { ...r, status: 'Approved' } : r))
      );
    }
    alert(t.fees.approveRefund + ' - Success!');
  };

  // Gateway breakdown data
  const gatewayDistribution = [
    { name: 'SBI ePay', share: '42%', volume: 10200000, color: 'bg-blue-600', txns: 5420 },
    { name: 'ICICI PG', share: '28%', volume: 6800000, color: 'bg-indigo-600', txns: 3610 },
    { name: 'HDFC Gateway', share: '18%', volume: 4300000, color: 'bg-purple-600', txns: 2320 },
    { name: 'UPI Direct (BHIM/GPay)', share: '12%', volume: 2700000, color: 'bg-emerald-600', txns: 1540 },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-[#e2e8f0] text-[#022448] text-[11px] font-bold rounded-md uppercase tracking-wider">
              {t.nav.fees}
            </span>
            <span className="text-[12px] font-medium text-[#64748b] font-mono">{t.common.session}</span>
          </div>
          <h2 className="text-[20px] font-bold text-[#022448]">
            {t.fees.title}
          </h2>
          <p className="text-[13px] font-medium text-[#475569]">
            {t.fees.subtitle}
          </p>
        </div>

        {hasEdits && (
          <button
            onClick={handleSaveFeeConfig}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5 self-start sm:self-center"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            {t.fees.saveFeeConfig}
          </button>
        )}
      </div>

      {/* Gateway Distribution & Revenue Inflow KPI Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b border-slate-200 pb-2">
            <h3 className="font-bold text-[#022448] text-[15px] flex items-center gap-2">
              <span className="material-symbols-outlined text-indigo-600">account_balance_wallet</span>
              {t.fees.gatewayBreakdown}
            </h3>
            <span className="text-[11px] font-mono font-bold text-slate-500">AY 2026-27 Settlement</span>
          </div>

          <div className="space-y-3 pt-1">
            {gatewayDistribution.map((gw, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-slate-800">{gw.name}</span>
                  <div className="flex items-center gap-3 font-mono">
                    <span className="text-slate-500 text-[11px]">({formatNumber(gw.txns)} Txns)</span>
                    <span className="font-bold text-[#022448]">{formatCurrency(gw.volume)}</span>
                    <span className="font-extrabold text-indigo-700">{formatNumber(gw.share)}</span>
                  </div>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div className={`h-full ${gw.color} rounded-full`} style={{ width: gw.share }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Revenue Summary */}
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col justify-between space-y-3">
          <div>
            <h3 className="font-bold text-[#022448] text-[15px] mb-1">Fee Inflow Summary</h3>
            <p className="text-[12px] text-slate-500">Live automated banking callback reconciliation</p>

            <div className="space-y-3 mt-3">
              <div className="p-3 bg-slate-50 rounded-xl flex justify-between items-center">
                <span className="text-[12px] text-slate-600 font-semibold">Total Settled</span>
                <span className="font-mono font-bold text-emerald-700 text-[15px]">{formatCurrency('2.4 Cr')}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl flex justify-between items-center">
                <span className="text-[12px] text-slate-600 font-semibold">Pending Callbacks</span>
                <span className="font-mono font-bold text-amber-700 text-[15px]">{formatCurrency('18.5 Lakh')}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl flex justify-between items-center">
                <span className="text-[12px] text-slate-600 font-semibold">Refunded Amount</span>
                <span className="font-mono font-bold text-rose-700 text-[15px]">{formatCurrency('2.2 Lakh')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Tabs Switcher */}
      <div className="flex border-b border-[#cbd5e1] overflow-x-auto">
        <button
          onClick={() => setSubTab('config')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
            subTab === 'config'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">tune</span>
          {t.fees.tabConfig}
        </button>
        <button
          onClick={() => setSubTab('matrix')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
            subTab === 'matrix'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">grid_on</span>
          {t.fees.tabMatrix}
        </button>
        <button
          onClick={() => setSubTab('transactions')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
            subTab === 'transactions'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">receipt_long</span>
          {t.fees.tabTransactions} ({formatNumber(filteredTransactions.length)})
        </button>
        <button
          onClick={() => setSubTab('refunds')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
            subTab === 'refunds'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">currency_exchange</span>
          {t.fees.tabRefunds} ({formatNumber(filteredRefunds.length)})
        </button>
      </div>

      {subTab === 'config' && (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[700px]">
              <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3">{t.fees.category}</th>
                  <th className="p-3">{t.applications.institution}</th>
                  <th className="p-3 text-right">{t.fees.registrationFee}</th>
                  <th className="p-3 text-right">{t.fees.admissionFee}</th>
                  <th className="p-3 text-right">{t.fees.processingFee}</th>
                  <th className="p-3 text-center">{t.fees.active}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredFeeStructure.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-slate-900">{row.category}</td>
                    <td className="p-3 text-[11px] font-semibold text-slate-600">{row.universityName || 'Calcutta University'}</td>
                    <td className="p-3 text-right font-mono">
                      <input
                        type="number"
                        value={row.registrationFee}
                        onChange={(e) => handleFeeRowChange(row.id, 'registrationFee', Number(e.target.value))}
                        className="w-24 p-1 text-right border border-slate-200 rounded font-bold text-slate-800"
                      />
                    </td>
                    <td className="p-3 text-right font-mono">
                      <input
                        type="number"
                        value={row.admissionFee}
                        onChange={(e) => handleFeeRowChange(row.id, 'admissionFee', Number(e.target.value))}
                        className="w-28 p-1 text-right border border-slate-200 rounded font-bold text-slate-800"
                      />
                    </td>
                    <td className="p-3 text-right font-mono">
                      <input
                        type="number"
                        value={row.processingFee}
                        onChange={(e) => handleFeeRowChange(row.id, 'processingFee', Number(e.target.value))}
                        className="w-20 p-1 text-right border border-slate-200 rounded font-bold text-slate-800"
                      />
                    </td>
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        checked={row.active}
                        onChange={(e) => handleFeeRowChange(row.id, 'active', e.target.checked)}
                        className="rounded text-[#022448] cursor-pointer"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'matrix' && (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[800px]">
              <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3">{t.programmes.programName}</th>
                  <th className="p-3">{t.applications.institution}</th>
                  <th className="p-3 text-right">General (₹)</th>
                  <th className="p-3 text-right">OBC (₹)</th>
                  <th className="p-3 text-right">SC/ST (₹)</th>
                  <th className="p-3 text-right">International ($)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredFeeMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-slate-900">{row.programName}</td>
                    <td className="p-3 text-[11px] font-semibold text-slate-600">{row.universityName || 'Calcutta University'}</td>
                    <td className="p-3 text-right font-mono font-bold text-slate-800">{formatCurrency(row.generalRec)}</td>
                    <td className="p-3 text-right font-mono text-slate-700">{formatCurrency(row.obcRec)}</td>
                    <td className="p-3 text-right font-mono text-slate-700">{formatCurrency(row.scstRec)}</td>
                    <td className="p-3 text-right font-mono text-indigo-700">${formatNumber(row.intlRec)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'transactions' && (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <input
              type="text"
              placeholder="Search by transaction ID, applicant or app no..."
              value={txnSearch}
              onChange={(e) => setTxnSearch(e.target.value)}
              className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg w-72"
            />
            <span className="text-[11px] font-mono text-slate-500">Live Gateway Logs</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[750px]">
              <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3">{t.fees.txnId}</th>
                  <th className="p-3">{t.applications.appNo}</th>
                  <th className="p-3">{t.applications.candidateName}</th>
                  <th className="p-3 text-right">{t.fees.amount}</th>
                  <th className="p-3">{t.fees.gateway}</th>
                  <th className="p-3">{t.fees.feeType}</th>
                  <th className="p-3 text-center">{t.common.status}</th>
                  <th className="p-3">{t.fees.timestamp}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-mono font-bold text-[#022448]">{tx.transactionId}</td>
                    <td className="p-3 font-mono text-slate-700">{tx.appNo}</td>
                    <td className="p-3 font-bold text-slate-900">{tx.applicantName}</td>
                    <td className="p-3 text-right font-mono font-bold text-slate-800">{formatCurrency(tx.amount)}</td>
                    <td className="p-3 font-semibold text-slate-700">{tx.gateway}</td>
                    <td className="p-3 text-[11px] text-slate-600">{tx.feeType}</td>
                    <td className="p-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          tx.status === 'Success' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-[10px] text-slate-500">{tx.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'refunds' && (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[700px]">
              <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3">{t.fees.refundNo}</th>
                  <th className="p-3">{t.applications.appNo}</th>
                  <th className="p-3">{t.applications.candidateName}</th>
                  <th className="p-3 text-right">{t.fees.amount}</th>
                  <th className="p-3">{t.fees.reason}</th>
                  <th className="p-3 text-center">{t.common.status}</th>
                  <th className="p-3 text-center">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredRefunds.map((rf) => (
                  <tr key={rf.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-mono font-bold text-[#022448]">{rf.refundNo}</td>
                    <td className="p-3 font-mono text-slate-700">{rf.appNo}</td>
                    <td className="p-3 font-bold text-slate-900">{rf.applicantName}</td>
                    <td className="p-3 text-right font-mono font-bold text-slate-800">{formatCurrency(rf.amount)}</td>
                    <td className="p-3 text-slate-700 font-medium">{rf.reason}</td>
                    <td className="p-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          rf.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {rf.status}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      {rf.status !== 'Approved' && (
                        <button
                          onClick={() => handleApproveRefund(rf.id)}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-lg cursor-pointer shadow-2xs"
                        >
                          {t.fees.approveRefund}
                        </button>
                      )}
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
