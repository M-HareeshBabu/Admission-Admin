import React, { useState } from 'react';
import { PublicNotice, FAQItem, University } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface ContentViewProps {
  notices: PublicNotice[];
  setNotices: React.Dispatch<React.SetStateAction<PublicNotice[]>>;
  faqs: FAQItem[];
  setFaqs: React.Dispatch<React.SetStateAction<FAQItem[]>>;
  createNoticeOpen: boolean;
  setCreateNoticeOpen: (open: boolean) => void;
  selectedUniversityId?: string;
  universities?: University[];
}

export const ContentView: React.FC<ContentViewProps> = ({
  notices,
  setNotices,
  faqs,
  setFaqs,
  createNoticeOpen,
  setCreateNoticeOpen,
  selectedUniversityId = 'all',
  universities = [],
}) => {
  const { t, formatNumber } = useLanguage();
  const [selectedSection, setSelectedSection] = useState<'notices' | 'faqs'>('notices');
  const [noticeSearch, setNoticeSearch] = useState('');
  const [faqSearch, setFaqSearch] = useState('');

  // New Notice Drawer Form State
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeExcerpt, setNoticeExcerpt] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isHighPriority, setIsHighPriority] = useState(false);
  const [noticeStatus, setNoticeStatus] = useState<'Active' | 'Draft'>('Active');

  // New FAQ Modal State
  const [newFaqOpen, setNewFaqOpen] = useState(false);
  const [newFaqCategory, setNewFaqCategory] = useState('General');
  const [newFaqQ, setNewFaqQ] = useState('');
  const [newFaqA, setNewFaqA] = useState('');

  const filteredNotices = notices.filter(
    (n) =>
      (selectedUniversityId === 'all' || n.universityId === selectedUniversityId) &&
      (n.title.toLowerCase().includes(noticeSearch.toLowerCase()) ||
        n.excerpt.toLowerCase().includes(noticeSearch.toLowerCase()))
  );

  const filteredFaqs = faqs.filter(
    (f) =>
      (selectedUniversityId === 'all' || f.universityId === selectedUniversityId) &&
      (f.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
        f.answer.toLowerCase().includes(faqSearch.toLowerCase()))
  );

  const handleToggleFeatured = (id: string) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, featured: !n.featured } : n))
    );
  };

  const handleDeleteNotice = (id: string) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  };

  const handleCreateNoticeSubmit = (statusOverride?: 'Active' | 'Draft') => {
    if (!noticeTitle.trim()) {
      alert('Please enter a notice title.');
      return;
    }

    const selectedUniv = universities.find((u) => u.id === selectedUniversityId) || universities[0];

    const newNotice: PublicNotice = {
      id: String(Date.now()),
      title: noticeTitle,
      excerpt: noticeExcerpt || noticeTitle.slice(0, 60),
      content: noticeContent || noticeTitle,
      date: 'Just now',
      featured: isFeatured,
      highPriority: isHighPriority,
      status: statusOverride || noticeStatus,
      universityId: selectedUniv?.id || 'univ-1',
      universityName: selectedUniv?.name || 'University of Calcutta'
    };

    setNotices((prev) => [newNotice, ...prev]);
    setCreateNoticeOpen(false);

    setNoticeTitle('');
    setNoticeExcerpt('');
    setNoticeContent('');
    setIsFeatured(false);
    setIsHighPriority(false);
    alert(`Public Notice "${newNotice.title}" published!`);
  };

  const handleAddFaq = () => {
    if (!newFaqQ.trim() || !newFaqA.trim()) return;
    const selectedUniv = universities.find((u) => u.id === selectedUniversityId) || universities[0];
    const newFaq: FAQItem = {
      id: String(Date.now()),
      question: newFaqQ.trim(),
      answer: newFaqA.trim(),
      category: newFaqCategory,
      universityId: selectedUniv?.id || 'univ-1',
      universityName: selectedUniv?.name || 'University of Calcutta'
    };
    setFaqs((prev) => [newFaq, ...prev]);
    setNewFaqOpen(false);
    setNewFaqQ('');
    setNewFaqA('');
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-[#e2e8f0] text-[#022448] text-[11px] font-bold rounded-md uppercase tracking-wider">
              {t.nav.content}
            </span>
            <span className="text-[12px] font-medium text-[#64748b] font-mono">{t.common.session}</span>
          </div>
          <h2 className="text-[20px] font-bold text-[#022448]">
            {t.content.title}
          </h2>
          <p className="text-[13px] font-medium text-[#475569]">
            {t.content.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedSection === 'notices' ? (
            <button
              onClick={() => setCreateNoticeOpen(true)}
              className="px-4 py-2.5 bg-[#022448] hover:bg-[#1e3a5f] text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">add</span>
              {t.content.createNotice}
            </button>
          ) : (
            <button
              onClick={() => setNewFaqOpen(true)}
              className="px-4 py-2.5 bg-[#022448] hover:bg-[#1e3a5f] text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">add</span>
              {t.content.addFaq}
            </button>
          )}
        </div>
      </div>

      {/* Sub-Tabs Switcher */}
      <div className="flex border-b border-[#cbd5e1]">
        <button
          onClick={() => setSelectedSection('notices')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            selectedSection === 'notices'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">campaign</span>
          {t.content.tabNotices} ({formatNumber(filteredNotices.length)})
        </button>
        <button
          onClick={() => setSelectedSection('faqs')}
          className={`px-5 py-3 text-[14px] font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            selectedSection === 'faqs'
              ? 'border-[#022448] text-[#022448]'
              : 'border-transparent text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">live_help</span>
          {t.content.tabFaqs} ({formatNumber(filteredFaqs.length)})
        </button>
      </div>

      {selectedSection === 'notices' ? (
        <div className="space-y-4">
          <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-xs">
            <input
              type="text"
              placeholder={t.content.searchNotices}
              value={noticeSearch}
              onChange={(e) => setNoticeSearch(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredNotices.map((n) => (
              <div key={n.id} className="bg-white border border-[#cbd5e1] rounded-xl p-5 shadow-xs flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      {n.featured && (
                        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                          Featured
                        </span>
                      )}
                      {n.highPriority && (
                        <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-bold">
                          High Priority
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">{n.date}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-[15px] leading-snug">{n.title}</h3>
                  <p className="text-[12px] text-slate-600 mt-1">{n.excerpt}</p>
                </div>

                <div className="border-t border-slate-100 pt-3 flex justify-between items-center text-[11px]">
                  <span className="text-slate-500 font-semibold">{n.universityName || 'Calcutta University'}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleFeatured(n.id)}
                      className="p-1 hover:bg-slate-100 rounded text-slate-600 cursor-pointer"
                      title="Toggle Pin"
                    >
                      <span className="material-symbols-outlined text-[16px]">push_pin</span>
                    </button>
                    <button
                      onClick={() => handleDeleteNotice(n.id)}
                      className="p-1 hover:bg-rose-50 text-rose-600 rounded cursor-pointer"
                      title="Delete Notice"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-xs">
            <input
              type="text"
              placeholder={t.content.searchFaqs}
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
            />
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((faq) => (
              <div key={faq.id} className="bg-white border border-[#cbd5e1] rounded-xl p-4 shadow-xs space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-[#022448] text-[14px] flex items-center gap-2">
                    <span className="material-symbols-outlined text-indigo-600 text-[18px]">help</span>
                    {faq.question}
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                    {faq.category}
                  </span>
                </div>
                <p className="text-[12px] text-slate-600 pl-6">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create Notice Modal */}
      {createNoticeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-slate-900 text-[16px]">{t.content.createNoticeTitle}</h3>
              <button onClick={() => setCreateNoticeOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.content.noticeTitleLabel}</label>
                <input
                  type="text"
                  value={noticeTitle}
                  onChange={(e) => setNoticeTitle(e.target.value)}
                  placeholder="e.g. Round 2 Cutoff Ranks Announced"
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.content.noticeExcerptLabel}</label>
                <input
                  type="text"
                  value={noticeExcerpt}
                  onChange={(e) => setNoticeExcerpt(e.target.value)}
                  placeholder="Brief 1-sentence summary"
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.content.noticeContentLabel}</label>
                <textarea
                  rows={4}
                  value={noticeContent}
                  onChange={(e) => setNoticeContent(e.target.value)}
                  placeholder="Full bulletin description..."
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer font-semibold">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="rounded text-[#022448]"
                  />
                  {t.content.featuredNotice}
                </label>
                <label className="flex items-center gap-2 cursor-pointer font-semibold">
                  <input
                    type="checkbox"
                    checked={isHighPriority}
                    onChange={(e) => setIsHighPriority(e.target.checked)}
                    className="rounded text-rose-600"
                  />
                  {t.content.priorityNotice}
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t pt-3">
              <button
                onClick={() => setCreateNoticeOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                {t.common.cancel}
              </button>
              <button
                onClick={() => handleCreateNoticeSubmit('Active')}
                className="px-4 py-2 text-xs font-bold bg-[#022448] text-white rounded-lg hover:bg-[#1e3a5f] cursor-pointer"
              >
                {t.content.saveAndPublish}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add FAQ Modal */}
      {newFaqOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-slate-900 text-[16px]">{t.content.newFaqTitle}</h3>
              <button onClick={() => setNewFaqOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.content.faqCategory}</label>
                <select
                  value={newFaqCategory}
                  onChange={(e) => setNewFaqCategory(e.target.value)}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="General">General</option>
                  <option value="Fees">Fees & Payment</option>
                  <option value="Documents">Documents & Eligibility</option>
                  <option value="Entrance">Entrance & Merit</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.content.faqQuestion}</label>
                <input
                  type="text"
                  value={newFaqQ}
                  onChange={(e) => setNewFaqQ(e.target.value)}
                  placeholder="e.g. Can I change my category preference?"
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">{t.content.faqAnswer}</label>
                <textarea
                  rows={3}
                  value={newFaqA}
                  onChange={(e) => setNewFaqA(e.target.value)}
                  placeholder="Official explanation..."
                  className="w-full p-2 border rounded-lg"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t pt-3">
              <button
                onClick={() => setNewFaqOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                {t.common.cancel}
              </button>
              <button
                onClick={handleAddFaq}
                className="px-4 py-2 text-xs font-bold bg-[#022448] text-white rounded-lg hover:bg-[#1e3a5f] cursor-pointer"
              >
                {t.content.addFaq}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
