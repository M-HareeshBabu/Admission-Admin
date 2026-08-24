import React, { useState } from 'react';
import { University, StaffUser } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface SettingsViewProps {
  portalLive: boolean;
  setPortalLive: React.Dispatch<React.SetStateAction<boolean>>;
  staffUsers?: StaffUser[];
  setStaffUsers?: React.Dispatch<React.SetStateAction<StaffUser[]>>;
  selectedUniversityId?: string;
  universities?: University[];
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  portalLive,
  setPortalLive,
  staffUsers = [],
  setStaffUsers,
  selectedUniversityId = 'all',
  universities = [],
}) => {
  const { t, formatNumber } = useLanguage();
  const [subTab, setSubTab] = useState<'system' | 'staff'>('system');
  const [academicYear, setAcademicYear] = useState('2026-27');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsGateway, setSmsGateway] = useState(true);
  const [autoReconcile, setAutoReconcile] = useState(true);

  // New Staff Modal State
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<'Scrutiny Officer' | 'Finance Officer' | 'Nodal Admin' | 'Super Admin'>('Scrutiny Officer');
  const [newStaffDesk, setNewStaffDesk] = useState('FET Engineering Verification Desk');

  const filteredStaff = staffUsers.filter(
    (u) => selectedUniversityId === 'all' || u.universityId === selectedUniversityId
  );

  const handleSaveSettings = () => {
    alert(t.settings.saveSettings + ' - Success!');
  };

  const handleAddStaffUser = () => {
    if (!newStaffName.trim() || !newStaffEmail.trim()) {
      alert('Please enter staff name and email address.');
      return;
    }
    const selectedUniv = universities.find((u) => u.id === selectedUniversityId) || universities[0];
    const newUser: StaffUser = {
      id: String(Date.now()),
      name: newStaffName.trim(),
      email: newStaffEmail.trim(),
      role: newStaffRole,
      desk: newStaffDesk,
      status: 'Active',
      lastActive: 'Just now',
      universityId: selectedUniv?.id || 'univ-1',
      universityName: selectedUniv?.name || 'University of Calcutta'
    };

    if (setStaffUsers) {
      setStaffUsers((prev) => [newUser, ...prev]);
    }
    setShowAddStaffModal(false);
    setNewStaffName('');
    setNewStaffEmail('');
    alert(`New staff member "${newUser.name}" added successfully!`);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Sub-Tabs Switcher */}
      <div className="flex border-b border-[#cbd5e1]">
        <button
          onClick={() => setSubTab('system')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            subTab === 'system'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">settings</span>
          {t.settings.tabSystem}
        </button>
        <button
          onClick={() => setSubTab('staff')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            subTab === 'staff'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">manage_accounts</span>
          {t.settings.tabStaff} ({formatNumber(filteredStaff.length)})
        </button>
      </div>

      {subTab === 'system' ? (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <h3 className="text-[16px] font-bold text-[#022448]">{t.settings.portalStatusTitle}</h3>
              <p className="text-[12px] text-slate-500">{t.settings.portalStatusDesc}</p>
            </div>
            <button
              onClick={() => setPortalLive(!portalLive)}
              className={`px-4 py-2 text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer ${
                portalLive
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-amber-600 hover:bg-amber-700 text-white'
              }`}
            >
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>{portalLive ? t.common.portalLive : t.common.maintenanceMode}</span>
            </button>
          </div>

          <div className="space-y-4 max-w-xl text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">{t.settings.academicYear}</label>
              <input
                type="text"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-lg font-mono font-bold"
              />
            </div>

            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                <span className="font-bold text-slate-800">{t.settings.emailNotifications}</span>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="rounded text-[#022448] scale-125"
                />
              </label>

              <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                <span className="font-bold text-slate-800">{t.settings.smsGateway}</span>
                <input
                  type="checkbox"
                  checked={smsGateway}
                  onChange={(e) => setSmsGateway(e.target.checked)}
                  className="rounded text-[#022448] scale-125"
                />
              </label>

              <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                <span className="font-bold text-slate-800">{t.settings.autoReconcile}</span>
                <input
                  type="checkbox"
                  checked={autoReconcile}
                  onChange={(e) => setAutoReconcile(e.target.checked)}
                  className="rounded text-[#022448] scale-125"
                />
              </label>
            </div>

            <div className="pt-4">
              <button
                onClick={handleSaveSettings}
                className="px-5 py-2.5 bg-[#022448] hover:bg-[#1e3a5f] text-white font-bold rounded-xl shadow-xs cursor-pointer"
              >
                {t.settings.saveSettings}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <div>
              <h3 className="font-bold text-[#022448] text-[16px]">{t.settings.tabStaff}</h3>
              <p className="text-[12px] text-slate-500">Manage scrutiny desks, finance nodal officers, and institution admins</p>
            </div>
            <button
              onClick={() => setShowAddStaffModal(true)}
              className="px-4 py-2 bg-[#022448] hover:bg-[#1e3a5f] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">person_add</span>
              {t.settings.addStaffUser}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse min-w-[700px]">
              <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3">{t.settings.staffName}</th>
                  <th className="p-3">{t.applications.institution}</th>
                  <th className="p-3">{t.settings.staffRole}</th>
                  <th className="p-3">{t.settings.staffDesk}</th>
                  <th className="p-3 text-center">{t.settings.staffStatus}</th>
                  <th className="p-3">{t.settings.lastActive}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredStaff.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3">
                      <div className="font-bold text-slate-900">{u.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{u.email}</div>
                    </td>
                    <td className="p-3 text-[11px] font-semibold text-slate-700">{u.universityName || 'Calcutta University'}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-800 font-bold text-[10px]">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3 text-slate-600 text-[11px]">{u.desk}</td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3 text-slate-500 font-mono text-[10px]">{u.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Staff Modal */}
      {showAddStaffModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-slate-900 text-[16px]">{t.settings.addStaffTitle}</h3>
              <button onClick={() => setShowAddStaffModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.settings.staffName} *</label>
                <input
                  type="text"
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  placeholder="e.g. Dr. Subrata Pal"
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.settings.staffEmail} *</label>
                <input
                  type="email"
                  value={newStaffEmail}
                  onChange={(e) => setNewStaffEmail(e.target.value)}
                  placeholder="e.g. s.pal@caluniv.ac.in"
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.settings.staffRole}</label>
                <select
                  value={newStaffRole}
                  onChange={(e) => setNewStaffRole(e.target.value as any)}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="Scrutiny Officer">Scrutiny Officer</option>
                  <option value="Finance Officer">Finance Officer</option>
                  <option value="Nodal Admin">Nodal Admin</option>
                  <option value="Super Admin">Super Admin</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.settings.staffDesk}</label>
                <input
                  type="text"
                  value={newStaffDesk}
                  onChange={(e) => setNewStaffDesk(e.target.value)}
                  placeholder="e.g. Rajabazar Science College Verification Desk"
                  className="w-full p-2 border rounded-lg"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t pt-3">
              <button
                onClick={() => setShowAddStaffModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                {t.common.cancel}
              </button>
              <button
                onClick={handleAddStaffUser}
                className="px-4 py-2 text-xs font-bold bg-[#022448] text-white rounded-lg hover:bg-[#1e3a5f] cursor-pointer"
              >
                {t.settings.addStaffUser}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
