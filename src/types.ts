export type NavTab = 'dashboard' | 'universities' | 'applications' | 'programmes' | 'fees' | 'merit-seats' | 'helpdesk' | 'reports' | 'content' | 'settings';

export type AppStatus = 'Docs Verified' | 'Docs Pending' | 'Shortlisted' | 'Admitted' | 'Applied' | 'Rejected' | 'Needs Review';
export type PaymentStatus = 'Paid' | 'Fee Pending' | 'Pending' | 'Failed';
export type CategoryType = 'General' | 'OBC' | 'SC' | 'ST' | 'EWS' | 'PH';

export interface University {
  id: string;
  name: string;
  code: string;
  logo: string;
  color: string;
  location: string;
  established: number;
  type: 'Central University' | 'State University' | 'Deemed Institute' | 'Private University';
  status: 'Active' | 'Onboarding' | 'Suspended';
  totalApplications: number;
  activePrograms: number;
  adminEmail: string;
  website: string;
}

export interface ApplicationRecord {
  id: string;
  appNo: string;
  applicantName: string;
  email: string;
  programme: string;
  category: CategoryType;
  marksPercentage: number;
  docStatus: 'Docs Verified' | 'Docs Pending' | 'Shortlisted' | 'Applied' | 'Needs Review' | 'Verified' | 'Rejected';
  paymentStatus: PaymentStatus;
  appliedOn: string;
  admissionCriteria?: 'Merit Based' | 'Entrance Exam' | 'Management Quota' | 'Hybrid';
  documents?: { name: string; type: string; url: string }[];
  transactionId?: string;
  internalNotes?: string;
  formUnlocked?: boolean;
  universityId?: string;
  universityName?: string;
}

export interface ProgrammeFeeRow {
  id: string;
  category: CategoryType;
  registrationFee: number;
  admissionFee: number;
  processingFee: number;
  active: boolean;
  universityId?: string;
  universityName?: string;
}

export interface FeeMatrixRow {
  programName: string;
  generalReg: number;
  generalRec: number;
  obcReg: number;
  obcRec: number;
  scstReg: number;
  scstRec: number;
  intlReg: number;
  intlRec: number;
  universityId?: string;
  universityName?: string;
}

export interface EligibilityRequirement {
  id: string;
  programName: string;
  minPercentage: number;
  subjectRequirements: string[];
  entranceExamRequired: boolean;
  examCategory?: 'Central Entrance' | 'State Entrance' | 'Both (State & Central)' | 'Merit Based (Direct)';
  examName?: string;
  status: 'ACTIVE' | 'INACTIVE';
  universityId?: string;
  universityName?: string;
}

export interface AdmissionTrackDates {
  id: string;
  trackName: string;
  categoryType: 'Regular Admissions' | 'Lateral Entry' | 'International / NRI' | 'Direct Admissions';
  appStart: string;
  appEnd: string;
  lateFeePeriod: string;
  docVerification: string;
}

export interface ScheduleCycle {
  id: string;
  title: string;
  status: 'Active' | 'Upcoming' | 'Draft';
  hasOverlap?: boolean;
  universityId?: string;
  universityName?: string;
  appStart?: string;
  appEnd?: string;
  lateFeePeriod?: string;
  docVerification?: string;
  tracks?: AdmissionTrackDates[];
}

export interface PublicNotice {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  featured: boolean;
  highPriority: boolean;
  status: 'Active' | 'Draft';
  attachmentName?: string;
  universityId?: string;
  universityName?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  universityId?: string;
  universityName?: string;
}

export interface ActivityLogItem {
  id: string;
  type: 'admission' | 'submission' | 'verification' | 'payment' | 'warning';
  title: string;
  subtitle: string;
  timeAgo: string;
  icon: string;
  badgeColor?: string;
  universityId?: string;
  universityName?: string;
}

export interface SeatMatrixItem {
  id: string;
  programme: string;
  totalSeats: number;
  generalSeats: number;
  obcSeats: number;
  scSeats: number;
  stSeats: number;
  ewsSeats: number;
  filledSeats: number;
  round: string;
  status: 'Open' | 'Locked' | 'Published';
  universityId?: string;
  universityName?: string;
}

export interface MeritCandidate {
  rank: number;
  appNo: string;
  name: string;
  score: number;
  category: CategoryType;
  allottedSeat: string;
  status: 'Allotted' | 'Provisionally Approved' | 'Fee Paid' | 'Waitlisted' | 'Declined';
  universityId?: string;
  universityName?: string;
}

export interface SupportTicket {
  id: string;
  ticketNo: string;
  applicantName: string;
  appNo: string;
  subject: string;
  category: 'Payment Issue' | 'Document Correction' | 'Eligibility Query' | 'Login / OTP';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Review' | 'Resolved';
  lastUpdated: string;
  assignedOfficer: string;
  messages: { sender: string; text: string; time: string; isStaff: boolean }[];
  universityId?: string;
  universityName?: string;
}

export interface TransactionRecord {
  id: string;
  transactionId: string;
  appNo: string;
  applicantName: string;
  amount: number;
  gateway: 'HDFC Gateway' | 'ICICI PG' | 'SBI ePay' | 'UPI Direct';
  feeType: 'Registration Fee' | 'Admission Fee' | 'Late Fee';
  status: 'Success' | 'Pending' | 'Failed';
  timestamp: string;
  universityId?: string;
  universityName?: string;
}

export interface RefundRequest {
  id: string;
  refundNo: string;
  appNo: string;
  applicantName: string;
  amount: number;
  reason: 'Duplicate Payment' | 'Admission Withdrawal' | 'Eligibility Disqualification' | 'Excess Fee Charged';
  status: 'Approved' | 'Pending Review' | 'Processed' | 'Rejected';
  requestedOn: string;
  universityId?: string;
  universityName?: string;
}

export interface ExamCenter {
  id: string;
  centerCode: string;
  centerName: string;
  city: string;
  state: string;
  capacity: number;
  allocatedCandidates: number;
  status: 'Active' | 'Full' | 'Inactive';
  universityId?: string;
  universityName?: string;
}

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: 'Scrutiny Officer' | 'Finance Officer' | 'Nodal Admin' | 'Super Admin';
  desk: string;
  status: 'Active' | 'Away' | 'Inactive';
  lastActive: string;
  universityId?: string;
  universityName?: string;
}
