import React, { useState } from 'react';
import { University } from '../../types';
import { Building2, Search, Plus, ExternalLink, Mail, MapPin, Calendar, CheckCircle2, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface UniversitiesViewProps {
  universities: University[];
  selectedUniversityId: string;
  onSelectUniversity: (id: string) => void;
  onAddUniversity: (newUniv: University) => void;
}

export function UniversitiesView({
  universities,
  selectedUniversityId,
  onSelectUniversity,
  onAddUniversity,
}: UniversitiesViewProps) {
  const { t, formatNumber, formatCurrency, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State for onboarding new university
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'State University' as University['type'],
    location: 'West Bengal',
    established: new Date().getFullYear(),
    adminEmail: '',
    website: '',
    color: 'bg-indigo-600'
  });

  const filteredUniversities = universities.filter((univ) => {
    const matchesSearch =
      univ.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      univ.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      univ.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'ALL' || univ.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.code) return;

    const newUniv: University = {
      id: `univ-${Date.now()}`,
      name: formData.name,
      code: formData.code.toUpperCase(),
      logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&auto=format&fit=crop&q=80',
      color: formData.color,
      location: formData.location || 'Kolkata, West Bengal',
      established: Number(formData.established) || 2026,
      type: formData.type,
      status: 'Active',
      totalApplications: 0,
      activePrograms: 0,
      adminEmail: formData.adminEmail || 'admissions@university.edu.in',
      website: formData.website || 'https://university.edu.in'
    };

    onAddUniversity(newUniv);
    setIsAddModalOpen(false);
    setFormData({
      name: '',
      code: '',
      type: 'State University',
      location: 'West Bengal',
      established: new Date().getFullYear(),
      adminEmail: '',
      website: '',
      color: 'bg-indigo-600'
    });
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mb-1">
            <Building2 className="w-4 h-4" />
            <span>{t.common.currentTenant} & Network</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">{t.universities.title}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {t.universities.subtitle}
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 bg-[#022448] hover:bg-[#1e3a5f] text-white px-5 py-2.5 rounded-xl font-bold shadow-sm transition-all text-sm cursor-pointer active:scale-95"
        >
          <Plus className="w-4 h-4" />
          {t.universities.onboardUniv}
        </button>
      </div>

      {/* NEW: Multi-University Benchmark Matrix Table */}
      <div className="bg-white border border-[#cbd5e1] rounded-2xl p-5 shadow-xs space-y-3">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-[16px] font-bold text-[#022448] flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-600">table_chart</span>
            {t.universities.comparisonMatrix}
          </h3>
          <p className="text-[12px] text-slate-500 font-medium">
            {t.universities.comparisonMatrixDesc}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px] border-collapse min-w-[760px]">
            <thead className="bg-[#f8fafc] text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3">{t.universities.univName}</th>
                <th className="p-3">{t.universities.institutionType}</th>
                <th className="p-3 text-right">{t.universities.activePrograms}</th>
                <th className="p-3 text-right">{t.universities.applicationsCount}</th>
                <th className="p-3 text-center">{t.universities.acceptanceRate}</th>
                <th className="p-3 text-right">{t.universities.revenue}</th>
                <th className="p-3 text-center">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {universities.map((u, i) => {
                const isSelected = selectedUniversityId === u.id;
                const acceptance = Math.round((u.totalApplications > 0 ? (u.totalApplications * 0.28) / (u.totalApplications) : 0.25) * 100);
                return (
                  <tr key={u.id} className={`hover:bg-slate-50 transition-colors ${isSelected ? 'bg-indigo-50/40' : ''}`}>
                    <td className="p-3 font-mono font-bold text-slate-500">{formatNumber(i + 1)}</td>
                    <td className="p-3 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-xs ${u.color}`}>
                        {u.code}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{u.name}</div>
                        <div className="text-[10px] text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>{u.location}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[11px]">
                        {u.type}
                      </span>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-slate-700">{formatNumber(u.activePrograms)}</td>
                    <td className="p-3 text-right font-mono font-bold text-[#022448]">{formatNumber(u.totalApplications)}</td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                          <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${acceptance}%` }} />
                        </div>
                        <span className="font-mono font-bold text-[11px] text-slate-700">{formatNumber(acceptance)}%</span>
                      </div>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-emerald-800">
                      {formatCurrency(u.totalApplications * 1000)}
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => onSelectUniversity(u.id)}
                        className={`text-xs font-bold px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#022448] text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {isSelected ? t.common.currentlyViewing : t.common.switchWorkspace}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Control & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={t.universities.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{t.universities.filterType}</label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="text-sm bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="ALL">{t.universities.allTypes}</option>
            <option value="Central University">Central University</option>
            <option value="State University">State University</option>
            <option value="Deemed Institute">Deemed Institute</option>
            <option value="Private University">Private University</option>
          </select>
        </div>
      </div>

      {/* University Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUniversities.map((univ) => {
          const isSelected = selectedUniversityId === univ.id;
          return (
            <div
              key={univ.id}
              className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-md'
                  : 'border-gray-100 hover:border-gray-300 shadow-sm'
              }`}
            >
              {/* Card Header Top */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm ${univ.color}`}>
                      {univ.code}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 leading-snug">{univ.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span>{univ.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 font-medium">
                    {univ.type}
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {univ.status}
                  </span>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-500 font-medium">{t.universities.applicationsCount}</p>
                    <p className="text-lg font-bold text-gray-900 mt-0.5 font-mono">{formatNumber(univ.totalApplications)}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-500 font-medium">{t.universities.activePrograms}</p>
                    <p className="text-lg font-bold text-gray-900 mt-0.5 font-mono">{formatNumber(univ.activePrograms)}</p>
                  </div>
                </div>

                {/* Info Contact */}
                <div className="space-y-1.5 pt-2 text-xs text-gray-600 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-gray-400" />
                    <span>{univ.adminEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-gray-400" />
                    <a href={univ.website} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline flex items-center gap-1 font-mono">
                      {univ.website.replace('https://', '')}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    <span>{t.universities.established} {formatNumber(univ.established)}</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 bg-gray-50/70 border-t border-gray-100 flex items-center justify-between">
                <button
                  onClick={() => onSelectUniversity(univ.id)}
                  className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#022448] text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {isSelected ? t.common.currentlyViewing : t.common.switchWorkspace}
                </button>
                <span className="text-[11px] text-gray-400 font-mono">ID: {univ.id}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Onboard New University Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{t.universities.onboardModalTitle}</h3>
                  <p className="text-xs text-gray-500">{t.universities.onboardModalDesc}</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-2 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">{t.universities.univName}</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. West Bengal State University"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">{t.universities.univCode}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. WBSU"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">{t.universities.institutionType}</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as University['type'] })}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="State University">State University</option>
                    <option value="Central University">Central University</option>
                    <option value="Deemed Institute">Deemed Institute</option>
                    <option value="Private University">Private University</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">{t.universities.location}</label>
                  <input
                    type="text"
                    placeholder="Barasat, Kolkata, West Bengal"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">{t.universities.established}</label>
                  <input
                    type="number"
                    value={formData.established}
                    onChange={(e) => setFormData({ ...formData, established: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">{t.universities.adminEmail}</label>
                <input
                  type="email"
                  placeholder="admissions@wbsu.ac.in"
                  value={formData.adminEmail}
                  onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">{t.universities.websiteUrl}</label>
                <input
                  type="url"
                  placeholder="https://wbsu.ac.in"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-bold bg-[#022448] text-white hover:bg-[#1e3a5f] rounded-lg shadow-sm cursor-pointer"
                >
                  {t.universities.confirmOnboard}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
