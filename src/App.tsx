import React, { useState } from 'react';
import { NavTab, ApplicationRecord, ProgrammeFeeRow, FeeMatrixRow, EligibilityRequirement, ScheduleCycle, PublicNotice, FAQItem, ActivityLogItem, University, TransactionRecord, RefundRequest, ExamCenter, StaffUser } from './types';
import {
  initialUniversities,
  initialApplications,
  initialFeeStructure,
  initialFeeMatrix,
  initialEligibility,
  initialScheduleCycles,
  initialNotices,
  initialFAQs,
  initialActivityLogs,
  initialSeatMatrix,
  initialMeritCandidates,
  initialSupportTickets,
  initialTransactions,
  initialRefunds,
  initialExamCenters,
  initialStaffUsers
} from './data/mockData';

import { LanguageProvider, useLanguage } from './context/LanguageContext';

import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { NotificationModal } from './components/NotificationModal';
import { HistoryModal } from './components/HistoryModal';
import { DocumentViewerModal } from './components/DocumentViewerModal';
import { AcademicYearModal } from './components/AcademicYearModal';

import { DashboardView } from './components/views/DashboardView';
import { UniversitiesView } from './components/views/UniversitiesView';
import { ApplicationsView } from './components/views/ApplicationsView';
import { ProgrammesView } from './components/views/ProgrammesView';
import { FeesView } from './components/views/FeesView';
import { MeritSeatsView } from './components/views/MeritSeatsView';
import { HelpdeskView } from './components/views/HelpdeskView';
import { ReportsView } from './components/views/ReportsView';
import { ContentView } from './components/views/ContentView';
import { SettingsView } from './components/views/SettingsView';

function AdminPortal() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Multi-Tenant Universities State
  const [universities, setUniversities] = useState<University[]>(initialUniversities);
  const [selectedUniversityId, setSelectedUniversityId] = useState<string>('all');

  // Academic Year Session State
  const [academicYear, setAcademicYear] = useState<string>('2026-27');
  const [academicYearModalOpen, setAcademicYearModalOpen] = useState<boolean>(false);

  // Modals state
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [createNoticeOpen, setCreateNoticeOpen] = useState(false);
  const [portalLive, setPortalLive] = useState(true);

  const [docModalState, setDocModalState] = useState<{
    isOpen: boolean;
    name: string;
    applicant: string;
    appNo: string;
  }>({
    isOpen: false,
    name: '',
    applicant: '',
    appNo: ''
  });

  // App Data State
  const [applications, setApplications] = useState<ApplicationRecord[]>(initialApplications);
  const [feeStructure, setFeeStructure] = useState<ProgrammeFeeRow[]>(initialFeeStructure);
  const [feeMatrix, setFeeMatrix] = useState<FeeMatrixRow[]>(initialFeeMatrix);
  const [eligibilityList, setEligibilityList] = useState<EligibilityRequirement[]>(initialEligibility);
  const [schedules, setSchedules] = useState<ScheduleCycle[]>(initialScheduleCycles);
  const [notices, setNotices] = useState<PublicNotice[]>(initialNotices);
  const [faqs, setFaqs] = useState<FAQItem[]>(initialFAQs);
  const [activities] = useState<ActivityLogItem[]>(initialActivityLogs);
  const [seatMatrix, setSeatMatrix] = useState(initialSeatMatrix);
  const [meritCandidates, setMeritCandidates] = useState(initialMeritCandidates);
  const [supportTickets, setSupportTickets] = useState(initialSupportTickets);
  const [transactions] = useState<TransactionRecord[]>(initialTransactions);
  const [refunds, setRefunds] = useState<RefundRequest[]>(initialRefunds);
  const [examCenters] = useState<ExamCenter[]>(initialExamCenters);
  const [staffUsers, setStaffUsers] = useState<StaffUser[]>(initialStaffUsers);

  const selectedUnivObject = universities.find((u) => u.id === selectedUniversityId) || null;

  const handleAddUniversity = (newUniv: University) => {
    setUniversities((prev) => [newUniv, ...prev]);
    setSelectedUniversityId(newUniv.id);
  };

  const handleOpenDocModal = (docName: string, applicantName: string, appNo: string) => {
    setDocModalState({
      isOpen: true,
      name: docName,
      applicant: applicantName,
      appNo
    });
  };

  const handleNotificationActionClick = (actionType: string) => {
    if (actionType.includes('Fee') || actionType.includes('ফি')) setActiveTab('fees');
    else if (actionType.includes('Applications') || actionType.includes('আবেদন')) setActiveTab('applications');
    else if (actionType.includes('Schedule') || actionType.includes('ক্যালেন্ডার')) setActiveTab('programmes');
    setNotificationOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#faf9fc] text-[#1a1c1e] font-sans flex antialiased">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        onNewApplicationClick={() => setActiveTab('applications')}
        selectedUniversity={selectedUnivObject}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-[260px] min-h-screen">
        {/* Top Header Command Bar */}
        <TopHeader
          onToggleMobileMenu={() => setMobileOpen(!mobileOpen)}
          onOpenNotifications={() => setNotificationOpen(true)}
          onOpenHistory={() => setHistoryOpen(true)}
          onOpenYearCalendar={() => setAcademicYearModalOpen(true)}
          academicYear={academicYear}
          unreadCount={3}
          portalLive={portalLive}
          universities={universities}
          selectedUniversityId={selectedUniversityId}
          onSelectUniversity={setSelectedUniversityId}
        />

        {/* Dynamic View Body */}
        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              setActiveTab={setActiveTab}
              activities={activities}
              onOpenNoticeModal={() => {
                setActiveTab('content');
                setCreateNoticeOpen(true);
              }}
              universities={universities}
              selectedUniversityId={selectedUniversityId}
            />
          )}

          {activeTab === 'universities' && (
            <UniversitiesView
              universities={universities}
              selectedUniversityId={selectedUniversityId}
              onSelectUniversity={setSelectedUniversityId}
              onAddUniversity={handleAddUniversity}
            />
          )}

          {activeTab === 'applications' && (
            <ApplicationsView
              applications={applications}
              setApplications={setApplications}
              onViewDocument={handleOpenDocModal}
              selectedUniversityId={selectedUniversityId}
              universities={universities}
            />
          )}

          {activeTab === 'programmes' && (
            <ProgrammesView
              eligibilityList={eligibilityList}
              setEligibilityList={setEligibilityList}
              schedules={schedules}
              setSchedules={setSchedules}
              examCenters={examCenters}
              selectedUniversityId={selectedUniversityId}
              universities={universities}
            />
          )}

          {activeTab === 'fees' && (
            <FeesView
              feeStructure={feeStructure}
              setFeeStructure={setFeeStructure}
              feeMatrix={feeMatrix}
              setFeeMatrix={setFeeMatrix}
              transactions={transactions}
              refunds={refunds}
              setRefunds={setRefunds}
              selectedUniversityId={selectedUniversityId}
              universities={universities}
            />
          )}

          {activeTab === 'merit-seats' && (
            <MeritSeatsView
              seatMatrix={seatMatrix}
              setSeatMatrix={setSeatMatrix}
              meritCandidates={meritCandidates}
              setMeritCandidates={setMeritCandidates}
              selectedUniversityId={selectedUniversityId}
              universities={universities}
            />
          )}

          {activeTab === 'helpdesk' && (
            <HelpdeskView
              tickets={supportTickets}
              setTickets={setSupportTickets}
              selectedUniversityId={selectedUniversityId}
              universities={universities}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsView />
          )}

          {activeTab === 'content' && (
            <ContentView
              notices={notices}
              setNotices={setNotices}
              faqs={faqs}
              setFaqs={setFaqs}
              createNoticeOpen={createNoticeOpen}
              setCreateNoticeOpen={setCreateNoticeOpen}
              selectedUniversityId={selectedUniversityId}
              universities={universities}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              portalLive={portalLive}
              setPortalLive={setPortalLive}
              staffUsers={staffUsers}
              setStaffUsers={setStaffUsers}
              selectedUniversityId={selectedUniversityId}
              universities={universities}
            />
          )}
        </main>
      </div>

      {/* Global Modals & Overlay Drawers */}
      <AcademicYearModal
        isOpen={academicYearModalOpen}
        onClose={() => setAcademicYearModalOpen(false)}
        selectedYear={academicYear}
        onSelectYear={(yr) => {
          setAcademicYear(yr);
          setAcademicYearModalOpen(false);
        }}
      />

      <NotificationModal
        isOpen={notificationOpen}
        onClose={() => setNotificationOpen(false)}
        onActionClick={handleNotificationActionClick}
      />

      <HistoryModal
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        activities={activities}
      />

      <DocumentViewerModal
        isOpen={docModalState.isOpen}
        onClose={() => setDocModalState((prev) => ({ ...prev, isOpen: false }))}
        documentName={docModalState.name}
        applicantName={docModalState.applicant}
        appNo={docModalState.appNo}
      />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AdminPortal />
    </LanguageProvider>
  );
}

export default App;
