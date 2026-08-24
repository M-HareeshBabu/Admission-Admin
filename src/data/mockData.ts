import {
  University,
  ApplicationRecord,
  ProgrammeFeeRow,
  FeeMatrixRow,
  EligibilityRequirement,
  ScheduleCycle,
  PublicNotice,
  FAQItem,
  SeatMatrixItem,
  MeritCandidate,
  SupportTicket,
  ActivityLogItem,
  TransactionRecord,
  RefundRequest,
  ExamCenter,
  StaffUser
} from '../types';

export const initialUniversities: University[] = [
  {
    id: 'univ-1',
    name: 'University of Calcutta',
    code: 'CU',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&auto=format&fit=crop&q=80',
    color: 'bg-blue-700',
    location: 'Kolkata, West Bengal',
    established: 1857,
    type: 'State University',
    status: 'Active',
    totalApplications: 18450,
    activePrograms: 64,
    adminEmail: 'admissions@caluniv.ac.in',
    website: 'https://caluniv.ac.in'
  },
  {
    id: 'univ-2',
    name: 'Jadavpur University',
    code: 'JU',
    logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=100&auto=format&fit=crop&q=80',
    color: 'bg-red-700',
    location: 'Kolkata, West Bengal',
    established: 1955,
    type: 'State University',
    status: 'Active',
    totalApplications: 14820,
    activePrograms: 48,
    adminEmail: 'admissions@jadavpuruniversity.in',
    website: 'https://jadavpuruniversity.in'
  },
  {
    id: 'univ-3',
    name: 'Visva-Bharati University',
    code: 'VBU',
    logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=100&auto=format&fit=crop&q=80',
    color: 'bg-amber-700',
    location: 'Santiniketan, Birbhum, West Bengal',
    established: 1921,
    type: 'Central University',
    status: 'Active',
    totalApplications: 9340,
    activePrograms: 36,
    adminEmail: 'admissions@visva-bharati.ac.in',
    website: 'https://visva-bharati.ac.in'
  },
  {
    id: 'univ-4',
    name: 'Presidency University',
    code: 'PU',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=100&auto=format&fit=crop&q=80',
    color: 'bg-indigo-800',
    location: 'Kolkata, West Bengal',
    established: 1817,
    type: 'State University',
    status: 'Active',
    totalApplications: 8760,
    activePrograms: 28,
    adminEmail: 'admissions@presiuniv.ac.in',
    website: 'https://presiuniv.ac.in'
  },
  {
    id: 'univ-5',
    name: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)',
    code: 'MAKAUT',
    logo: 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=100&auto=format&fit=crop&q=80',
    color: 'bg-emerald-700',
    location: 'Haringhata / Kolkata, West Bengal',
    established: 2001,
    type: 'State University',
    status: 'Active',
    totalApplications: 12150,
    activePrograms: 42,
    adminEmail: 'admissions@makautwb.ac.in',
    website: 'https://makautwb.ac.in'
  },
  {
    id: 'univ-6',
    name: 'University of Kalyani',
    code: 'KU',
    logo: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=100&auto=format&fit=crop&q=80',
    color: 'bg-teal-700',
    location: 'Kalyani, Nadia, West Bengal',
    established: 1960,
    type: 'State University',
    status: 'Active',
    totalApplications: 7290,
    activePrograms: 32,
    adminEmail: 'admissions@klyuniv.ac.in',
    website: 'https://klyuniv.ac.in'
  },
  {
    id: 'univ-7',
    name: 'Vidyasagar University',
    code: 'VU',
    logo: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=100&auto=format&fit=crop&q=80',
    color: 'bg-cyan-800',
    location: 'Midnapore, West Bengal',
    established: 1981,
    type: 'State University',
    status: 'Active',
    totalApplications: 6420,
    activePrograms: 26,
    adminEmail: 'admissions@vidyasagar.ac.in',
    website: 'https://vidyasagar.ac.in'
  }
];

export const initialApplications: ApplicationRecord[] = [
  {
    id: '1',
    appNo: 'CU-26-0492',
    applicantName: 'Anirban Mukherjee',
    email: 'anirban.m@example.com',
    programme: 'B.Tech Computer Science & Engg',
    category: 'General',
    marksPercentage: 94.5,
    docStatus: 'Docs Verified',
    paymentStatus: 'Fee Pending',
    appliedOn: '12 May 2025',
    admissionCriteria: 'Entrance Exam',
    transactionId: 'TXN-CU-9938101',
    universityId: 'univ-1',
    universityName: 'University of Calcutta',
    documents: [
      { name: 'Madhyamik Transcript.pdf', type: 'PDF', url: '#' },
      { name: 'Higher Secondary Marksheet.pdf', type: 'PDF', url: '#' },
      { name: 'WBJEE Rank Card.pdf', type: 'PDF', url: '#' }
    ]
  },
  {
    id: '2',
    appNo: 'CU-26-0811',
    applicantName: 'Debjani Sen',
    email: 'debjani.sen99@example.com',
    programme: 'B.A. Economics (Hons)',
    category: 'OBC',
    marksPercentage: 88.2,
    docStatus: 'Docs Pending',
    paymentStatus: 'Paid',
    appliedOn: '14 May 2025',
    admissionCriteria: 'Merit Based',
    transactionId: 'TXN-CU-9938202',
    universityId: 'univ-1',
    universityName: 'University of Calcutta',
    documents: [
      { name: 'HS Marksheet.pdf', type: 'PDF', url: '#' },
      { name: 'OBC-B Domicile Certificate.pdf', type: 'PDF', url: '#' }
    ]
  },
  {
    id: '3',
    appNo: 'JU-26-1024',
    applicantName: 'Sourav Ganguly',
    email: 'sourav.g@example.com',
    programme: 'B.Tech Mechanical Engineering',
    category: 'SC',
    marksPercentage: 91.0,
    docStatus: 'Shortlisted',
    paymentStatus: 'Paid',
    appliedOn: '15 May 2025',
    admissionCriteria: 'Entrance Exam',
    transactionId: 'TXN-JU-9938303',
    universityId: 'univ-2',
    universityName: 'Jadavpur University',
    documents: [
      { name: 'WBJEE Rank Card.pdf', type: 'PDF', url: '#' },
      { name: 'SC Digital Certificate.pdf', type: 'PDF', url: '#' }
    ]
  },
  {
    id: '4',
    appNo: 'PU-26-1155',
    applicantName: 'Tanushree Ghosh',
    email: 'tanushree.g20@example.com',
    programme: 'B.A. English & Comparative Literature',
    category: 'EWS',
    marksPercentage: 84.5,
    docStatus: 'Applied',
    paymentStatus: 'Fee Pending',
    appliedOn: '16 May 2025',
    admissionCriteria: 'Merit Based',
    universityId: 'univ-4',
    universityName: 'Presidency University',
    documents: [
      { name: 'Class 12 Marksheet.pdf', type: 'PDF', url: '#' },
      { name: 'EWS Income Certificate.pdf', type: 'PDF', url: '#' }
    ]
  },
  {
    id: '5',
    appNo: 'MAK-26-0012',
    applicantName: 'Ananya Roy',
    email: 'ananya.roy@example.com',
    programme: 'B.Sc. Computer Science & AI',
    category: 'General',
    marksPercentage: 96.2,
    docStatus: 'Needs Review',
    paymentStatus: 'Paid',
    appliedOn: '18 May 2025',
    admissionCriteria: 'Hybrid',
    transactionId: 'TXN-MAK-9938472',
    internalNotes: 'Academic transcripts verified. WBJEE score outstanding (Rank: 420). Recommended for Salt Lake campus allotment.',
    universityId: 'univ-5',
    universityName: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)',
    documents: [
      { name: 'Higher Secondary Transcript.pdf', type: 'PDF', url: '#' },
      { name: 'Aadhaar ID Proof.pdf', type: 'PDF', url: '#' }
    ]
  },
  {
    id: '6',
    appNo: 'JU-26-0045',
    applicantName: 'Pritam Das',
    email: 'pritam.das@example.com',
    programme: 'M.Sc. Data Science & Big Data',
    category: 'General',
    marksPercentage: 89.4,
    docStatus: 'Verified',
    paymentStatus: 'Failed',
    appliedOn: '19 May 2025',
    admissionCriteria: 'Entrance Exam',
    transactionId: 'TXN-FAILED-09',
    internalNotes: 'SBI ePay gateway timeout during net-banking debit. Applicant notified via SMS and email.',
    universityId: 'univ-2',
    universityName: 'Jadavpur University',
    documents: [
      { name: 'B.Sc Degree Certificate.pdf', type: 'PDF', url: '#' },
      { name: 'JECA Scorecard.pdf', type: 'PDF', url: '#' }
    ]
  },
  {
    id: '7',
    appNo: 'VBU-26-0089',
    applicantName: 'Subhashish Bose',
    email: 'subhashish.b@example.com',
    programme: 'MBA Telecom & Agribusiness',
    category: 'OBC',
    marksPercentage: 82.1,
    docStatus: 'Rejected',
    paymentStatus: 'Pending',
    appliedOn: '20 May 2025',
    admissionCriteria: 'Merit Based',
    internalNotes: 'OBC-A certificate expired prior to financial cutoff year. Requested re-upload of updated SDO certificate.',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University',
    documents: [
      { name: 'Graduation Marksheet.pdf', type: 'PDF', url: '#' }
    ]
  },
  {
    id: '8',
    appNo: 'KU-26-1204',
    applicantName: 'Rahul Banerjee',
    email: 'rahul.b@example.com',
    programme: 'M.Tech Artificial Intelligence',
    category: 'General',
    marksPercentage: 92.8,
    docStatus: 'Shortlisted',
    paymentStatus: 'Paid',
    appliedOn: '21 May 2025',
    admissionCriteria: 'Entrance Exam',
    transactionId: 'TXN-KU-9939100',
    universityId: 'univ-6',
    universityName: 'University of Kalyani',
    documents: [
      { name: 'GATE Scorecard.pdf', type: 'PDF', url: '#' },
      { name: 'B.Tech Certificate.pdf', type: 'PDF', url: '#' }
    ]
  },
  {
    id: '9',
    appNo: 'VBU-26-1488',
    applicantName: 'Abhik Bhattacharya',
    email: 'abhik.b@example.com',
    programme: 'B.A. Fine Arts & Painting (Kala Bhavana)',
    category: 'General',
    marksPercentage: 95.0,
    docStatus: 'Shortlisted',
    paymentStatus: 'Paid',
    appliedOn: '22 May 2025',
    admissionCriteria: 'Hybrid',
    transactionId: 'TXN-VBU-9940120',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University',
    documents: [
      { name: 'Portfolio Evaluation.pdf', type: 'PDF', url: '#' },
      { name: 'HS Marksheet.pdf', type: 'PDF', url: '#' }
    ]
  }
];

export const initialFeeStructure: ProgrammeFeeRow[] = [
  { id: '1', category: 'General', registrationFee: 1200, admissionFee: 24000, processingFee: 300, active: true, universityId: 'univ-1', universityName: 'University of Calcutta' },
  { id: '2', category: 'SC', registrationFee: 600, admissionFee: 12000, processingFee: 150, active: true, universityId: 'univ-1', universityName: 'University of Calcutta' },
  { id: '3', category: 'ST', registrationFee: 600, admissionFee: 12000, processingFee: 150, active: true, universityId: 'univ-1', universityName: 'University of Calcutta' },
  { id: '4', category: 'OBC', registrationFee: 900, admissionFee: 18000, processingFee: 200, active: true, universityId: 'univ-2', universityName: 'Jadavpur University' },
  { id: '5', category: 'EWS', registrationFee: 600, admissionFee: 14000, processingFee: 150, active: true, universityId: 'univ-2', universityName: 'Jadavpur University' },
  { id: '6', category: 'PH', registrationFee: 0, admissionFee: 0, processingFee: 0, active: true, universityId: 'univ-3', universityName: 'Visva-Bharati University' }
];

export const initialFeeMatrix: FeeMatrixRow[] = [
  {
    programName: 'B.Tech (Computer Science & Engineering)',
    generalReg: 1200,
    generalRec: 24000,
    obcReg: 900,
    obcRec: 18000,
    scstReg: 600,
    scstRec: 12000,
    intlReg: 150,
    intlRec: 2500,
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    programName: 'B.Tech (Faculty of Engineering & Technology)',
    generalReg: 1000,
    generalRec: 10000,
    obcReg: 750,
    obcRec: 7500,
    scstReg: 500,
    scstRec: 5000,
    intlReg: 120,
    intlRec: 2000,
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    programName: 'B.A. (Hons) Arts & Fine Arts (Kala Bhavana)',
    generalReg: 800,
    generalRec: 15000,
    obcReg: 600,
    obcRec: 12000,
    scstReg: 400,
    scstRec: 8000,
    intlReg: 100,
    intlRec: 1800,
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University'
  },
  {
    programName: 'M.Sc. Data Science & Big Data Analytics',
    generalReg: 1500,
    generalRec: 45000,
    obcReg: 1200,
    obcRec: 35000,
    scstReg: 750,
    scstRec: 22000,
    intlReg: 200,
    intlRec: 3500,
    universityId: 'univ-5',
    universityName: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)'
  }
];

export const initialEligibility: EligibilityRequirement[] = [
  {
    id: '1',
    programName: 'B.Tech Computer Science & Engg',
    minPercentage: 75,
    subjectRequirements: ['Physics', 'Mathematics', 'Chemistry / Computer Science'],
    entranceExamRequired: true,
    examCategory: 'Both (State & Central)',
    examName: 'WBJEE / JEE Main',
    status: 'ACTIVE',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '2',
    programName: 'B.Tech Mechanical Engineering',
    minPercentage: 70,
    subjectRequirements: ['Physics', 'Mathematics', 'Chemistry'],
    entranceExamRequired: true,
    examCategory: 'State Entrance',
    examName: 'WBJEE (West Bengal Joint Entrance)',
    status: 'ACTIVE',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '3',
    programName: 'B.A. Economics (Hons)',
    minPercentage: 65,
    subjectRequirements: ['English', 'Mathematics / Economics'],
    entranceExamRequired: false,
    examCategory: 'Merit Based (Direct)',
    examName: '10+2 Merit Percentage (Top 4 Subjects)',
    status: 'ACTIVE',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '4',
    programName: 'B.A. Fine Arts (Kala Bhavana)',
    minPercentage: 60,
    subjectRequirements: ['Higher Secondary in any stream', 'Portfolio Aptitude Test'],
    entranceExamRequired: true,
    examCategory: 'Central Entrance',
    examName: 'CUET-UG & Visva-Bharati Practical Test',
    status: 'ACTIVE',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University'
  },
  {
    id: '5',
    programName: 'M.Sc. Data Science',
    minPercentage: 60,
    subjectRequirements: ['B.Sc. in CS / Stats / Math / BCA'],
    entranceExamRequired: true,
    examCategory: 'State Entrance',
    examName: 'JECA / PGET Exam',
    status: 'ACTIVE',
    universityId: 'univ-5',
    universityName: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)'
  }
];

export const initialScheduleCycles: ScheduleCycle[] = [
  {
    id: '1',
    title: 'University of Calcutta Master Admission Calendar 2026',
    status: 'Active',
    hasOverlap: true,
    universityId: 'univ-1',
    universityName: 'University of Calcutta',
    tracks: [
      {
        id: 't1',
        trackName: 'Regular UG & PG Centralized Admissions',
        categoryType: 'Regular Admissions',
        appStart: 'Apr 10, 2026',
        appEnd: 'May 31, 2026',
        lateFeePeriod: 'Jun 01 - Jun 10, 2026',
        docVerification: 'Jun 12 - Jun 25, 2026'
      },
      {
        id: 't2',
        trackName: 'Lateral Entry B.Tech via JELET',
        categoryType: 'Lateral Entry',
        appStart: 'May 15, 2026',
        appEnd: 'Jun 20, 2026',
        lateFeePeriod: 'Jun 21 - Jun 30, 2026',
        docVerification: 'Jul 01 - Jul 10, 2026'
      },
      {
        id: 't3',
        trackName: 'International & Foreign Student Quota',
        categoryType: 'International / NRI',
        appStart: 'Mar 15, 2026',
        appEnd: 'Jul 25, 2026',
        lateFeePeriod: 'Jul 26 - Aug 05, 2026',
        docVerification: 'Aug 06 - Aug 15, 2026'
      }
    ]
  },
  {
    id: '2',
    title: 'Jadavpur University Engineering & Arts Calendar 2026',
    status: 'Active',
    hasOverlap: false,
    universityId: 'univ-2',
    universityName: 'Jadavpur University',
    tracks: [
      {
        id: 't4',
        trackName: 'WBJEE B.Tech & B.Pharm Counseling Cycle',
        categoryType: 'Regular Admissions',
        appStart: 'May 20, 2026',
        appEnd: 'Jun 30, 2026',
        lateFeePeriod: 'Jul 01 - Jul 08, 2026',
        docVerification: 'Jul 10 - Jul 20, 2026'
      },
      {
        id: 't5',
        trackName: 'Direct PG Merit & GATE Admissions',
        categoryType: 'Direct Admissions',
        appStart: 'Jun 01, 2026',
        appEnd: 'Jul 15, 2026',
        lateFeePeriod: 'Jul 16 - Jul 25, 2026',
        docVerification: 'Jul 26 - Aug 05, 2026'
      }
    ]
  },
  {
    id: '3',
    title: 'Visva-Bharati Santiniketan Academic Calendar 2026',
    status: 'Active',
    hasOverlap: false,
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University',
    tracks: [
      {
        id: 't6',
        trackName: 'CUET-UG & Kala/Sangit Bhavana Aptitude',
        categoryType: 'Regular Admissions',
        appStart: 'Apr 25, 2026',
        appEnd: 'Jun 20, 2026',
        lateFeePeriod: 'Jun 21 - Jun 30, 2026',
        docVerification: 'Jul 05 - Jul 18, 2026'
      }
    ]
  }
];

export const initialNotices: PublicNotice[] = [
  {
    id: '1',
    title: 'University of Calcutta UG Centralized Merit List Published',
    excerpt: 'Round 1 provisional cutoff percentiles and document verification dates released.',
    content: 'All applicants for undergraduate programmes across CU affiliated colleges for AY 2026-27 are notified that Round 1 seat allocations have been published. Candidate portal login is active for seat acceptance and fee settlement.',
    date: 'Oct 24, 2025',
    featured: true,
    highPriority: false,
    status: 'Active',
    attachmentName: 'CU_UG_Merit_Round1_2026.pdf',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '2',
    title: 'Jadavpur University Engineering Spot Round Schedule',
    excerpt: 'Detailed criteria and vacant seat matrix for WBJEE decentralized counseling.',
    content: 'The Faculty of Engineering & Technology (FET), Jadavpur University has released schedule for decentralized counseling. Eligible WBJEE ranked candidates can register online.',
    date: 'Oct 18, 2025',
    featured: false,
    highPriority: true,
    status: 'Active',
    attachmentName: 'JU_Spot_Round_Notice.pdf',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '3',
    title: 'Visva-Bharati Santiniketan International Student Admissions',
    excerpt: 'Admissions open for foreign nationals in humanities, Indian classical music, and fine arts.',
    content: 'Visva-Bharati invites applications from international scholars for undergraduate and postgraduate studies under ICCR / Direct International Quota.',
    date: 'Oct 10, 2025',
    featured: true,
    highPriority: false,
    status: 'Active',
    attachmentName: 'VBU_International_Admission_2026.pdf',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University'
  }
];

export const initialFAQs: FAQItem[] = [
  {
    id: '1',
    category: 'General',
    question: 'How do I apply for multiple programmes at University of Calcutta?',
    answer: 'Applicants can choose up to 5 course preferences in a single unified application form through the CU centralized admission portal.',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '2',
    category: 'Fees',
    question: 'What payment modes are supported for Jadavpur University admission fees?',
    answer: 'We support SBI ePay, Net Banking, Credit/Debit cards, and UPI Direct debit.',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '3',
    category: 'Documents',
    question: 'Does Visva-Bharati accept West Bengal OBC-A and OBC-B certificates?',
    answer: 'Yes, valid OBC-A and OBC-B digital certificates issued by SDO / DWO West Bengal are accepted alongside Central OBC-NCL certificates.',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University'
  }
];

export const initialActivityLogs: ActivityLogItem[] = [
  {
    id: '1',
    type: 'admission',
    title: 'Anirban Mukherjee admitted to B.Tech CSE',
    subtitle: 'Final seat allotment confirmed at Calcutta University (Rajabazar Campus)',
    timeAgo: '2 mins ago',
    icon: 'how_to_reg',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '2',
    type: 'submission',
    title: 'New App #JU-4582 submitted',
    subtitle: 'B.Tech Mechanical application logged for Jadavpur University',
    timeAgo: '15 mins ago',
    icon: 'note_add',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '3',
    type: 'verification',
    title: 'Docs verified for App #VBU-4510',
    subtitle: 'All certificates cleared by Visva-Bharati Scrutiny team',
    timeAgo: '1 hour ago',
    icon: 'upload_file',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University'
  },
  {
    id: '4',
    type: 'payment',
    title: 'Fee received for App #CU-4499',
    subtitle: '₹24,000 received via SBI ePay for Calcutta University',
    timeAgo: '3 hours ago',
    icon: 'payments',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  }
];

export const initialSeatMatrix: SeatMatrixItem[] = [
  {
    id: '1',
    programme: 'B.Tech Computer Science & Engineering',
    totalSeats: 120,
    generalSeats: 60,
    obcSeats: 22,
    scSeats: 26,
    stSeats: 7,
    ewsSeats: 5,
    filledSeats: 108,
    round: 'Round 1 (WBJEE Cutoff)',
    status: 'Published',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '2',
    programme: 'B.Tech Mechanical Engineering',
    totalSeats: 100,
    generalSeats: 50,
    obcSeats: 18,
    scSeats: 22,
    stSeats: 6,
    ewsSeats: 4,
    filledSeats: 88,
    round: 'Round 1 (WBJEE Merit List)',
    status: 'Published',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '3',
    programme: 'B.A. Fine Arts & Painting (Kala Bhavana)',
    totalSeats: 50,
    generalSeats: 25,
    obcSeats: 10,
    scSeats: 10,
    stSeats: 3,
    ewsSeats: 2,
    filledSeats: 38,
    round: 'Round 2 (Aptitude Test)',
    status: 'Open',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University'
  },
  {
    id: '4',
    programme: 'M.Sc. Data Science & Big Data',
    totalSeats: 60,
    generalSeats: 30,
    obcSeats: 12,
    scSeats: 12,
    stSeats: 4,
    ewsSeats: 2,
    filledSeats: 46,
    round: 'Round 1 (JECA Score)',
    status: 'Locked',
    universityId: 'univ-5',
    universityName: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)'
  }
];

export const initialMeritCandidates: MeritCandidate[] = [
  { rank: 1, appNo: 'MAK-26-0012', name: 'Ananya Roy', score: 98.4, category: 'General', allottedSeat: 'B.Sc. CS & AI (Salt Lake UR 1)', status: 'Fee Paid', universityId: 'univ-5', universityName: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)' },
  { rank: 2, appNo: 'CU-26-0492', name: 'Anirban Mukherjee', score: 94.5, category: 'General', allottedSeat: 'B.Tech CSE (CU Campus UR 2)', status: 'Provisionally Approved', universityId: 'univ-1', universityName: 'University of Calcutta' },
  { rank: 3, appNo: 'VBU-26-1488', name: 'Abhik Bhattacharya', score: 95.0, category: 'General', allottedSeat: 'B.A. Fine Arts (Kala Bhavana 1)', status: 'Fee Paid', universityId: 'univ-3', universityName: 'Visva-Bharati University' },
  { rank: 4, appNo: 'JU-26-1024', name: 'Sourav Ganguly', score: 91.0, category: 'SC', allottedSeat: 'B.Tech Mech (JU Campus SC 1)', status: 'Fee Paid', universityId: 'univ-2', universityName: 'Jadavpur University' },
  { rank: 5, appNo: 'CU-26-0811', name: 'Debjani Sen', score: 88.2, category: 'OBC', allottedSeat: 'B.A. Econ (College St OBC 1)', status: 'Waitlisted', universityId: 'univ-1', universityName: 'University of Calcutta' },
  { rank: 6, appNo: 'JU-26-0045', name: 'Pritam Das', score: 85.0, category: 'General', allottedSeat: 'M.Sc DS (JU FET UR 3)', status: 'Declined', universityId: 'univ-2', universityName: 'Jadavpur University' }
];

export const initialSupportTickets: SupportTicket[] = [
  {
    id: '1',
    ticketNo: 'TCK-2026-881',
    applicantName: 'Anirban Mukherjee',
    appNo: 'CU-26-0492',
    subject: 'Transaction debited via SBI ePay but portal shows Fee Pending',
    category: 'Payment Issue',
    priority: 'High',
    status: 'In Review',
    lastUpdated: '10 mins ago',
    assignedOfficer: 'Finance Cell (Sri Kaushik Sen)',
    universityId: 'univ-1',
    universityName: 'University of Calcutta',
    messages: [
      { sender: 'Anirban Mukherjee', text: '₹1,200 was debited from my SBI account on 12th May, but portal still shows Fee Pending.', time: '12 May, 14:20', isStaff: false },
      { sender: 'Finance Nodal Officer', text: 'We are verifying the callback status with SBI ePay reconciliation log. Please standby.', time: '12 May, 15:10', isStaff: true }
    ]
  },
  {
    id: '2',
    ticketNo: 'TCK-2026-875',
    applicantName: 'Subhashish Bose',
    appNo: 'VBU-26-0089',
    subject: 'Request to upload renewed SDO OBC-A Certificate',
    category: 'Document Correction',
    priority: 'Medium',
    status: 'Open',
    lastUpdated: '1 hour ago',
    assignedOfficer: 'Scrutiny Desk 2',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University',
    messages: [
      { sender: 'Subhashish Bose', text: 'My previous OBC certificate has now been renewed by SDO Bolpur dated May 2025. Please enable document re-upload link.', time: '13 May, 10:00', isStaff: false }
    ]
  },
  {
    id: '3',
    ticketNo: 'TCK-2026-860',
    applicantName: 'Tanushree Ghosh',
    appNo: 'PU-26-1155',
    subject: 'Inquiry regarding EWS income certificate eligibility for B.A. English',
    category: 'Eligibility Query',
    priority: 'Low',
    status: 'Resolved',
    lastUpdated: 'Yesterday',
    assignedOfficer: 'Presidency Helpdesk',
    universityId: 'univ-4',
    universityName: 'Presidency University',
    messages: [
      { sender: 'Tanushree Ghosh', text: 'Is the BDO issued family income certificate valid for West Bengal EWS quota?', time: '11 May, 09:30', isStaff: false },
      { sender: 'Helpdesk Officer', text: 'Yes, EWS certificates countersigned by SDO / DWO / DM are fully valid.', time: '11 May, 11:00', isStaff: true }
    ]
  }
];

export const initialTransactions: TransactionRecord[] = [
  {
    id: '1',
    transactionId: 'TXN-CU-9938101',
    appNo: 'CU-26-0492',
    applicantName: 'Anirban Mukherjee',
    amount: 1200,
    gateway: 'SBI ePay',
    feeType: 'Registration Fee',
    status: 'Success',
    timestamp: '12 May 2025, 14:20:10',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '2',
    transactionId: 'TXN-CU-9938202',
    appNo: 'CU-26-0811',
    applicantName: 'Debjani Sen',
    amount: 24000,
    gateway: 'ICICI PG',
    feeType: 'Admission Fee',
    status: 'Success',
    timestamp: '14 May 2025, 11:45:00',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '3',
    transactionId: 'TXN-JU-9938303',
    appNo: 'JU-26-1024',
    applicantName: 'Sourav Ganguly',
    amount: 10000,
    gateway: 'HDFC Gateway',
    feeType: 'Admission Fee',
    status: 'Success',
    timestamp: '15 May 2025, 16:12:30',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '4',
    transactionId: 'TXN-FAILED-09',
    appNo: 'JU-26-0045',
    applicantName: 'Pritam Das',
    amount: 1200,
    gateway: 'SBI ePay',
    feeType: 'Registration Fee',
    status: 'Failed',
    timestamp: '19 May 2025, 09:30:15',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '5',
    transactionId: 'TXN-KU-9939100',
    appNo: 'KU-26-1204',
    applicantName: 'Rahul Banerjee',
    amount: 1500,
    gateway: 'UPI Direct',
    feeType: 'Registration Fee',
    status: 'Success',
    timestamp: '21 May 2025, 18:05:42',
    universityId: 'univ-6',
    universityName: 'University of Kalyani'
  }
];

export const initialRefunds: RefundRequest[] = [
  {
    id: '1',
    refundNo: 'RFD-2026-01',
    appNo: 'JU-26-0045',
    applicantName: 'Pritam Das',
    amount: 1200,
    reason: 'Duplicate Payment',
    status: 'Pending Review',
    requestedOn: '19 May 2025',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '2',
    refundNo: 'RFD-2026-02',
    appNo: 'VBU-26-0089',
    applicantName: 'Subhashish Bose',
    amount: 1000,
    reason: 'Excess Fee Charged',
    status: 'Approved',
    requestedOn: '20 May 2025',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University'
  }
];

export const initialExamCenters: ExamCenter[] = [
  {
    id: '1',
    centerCode: 'EC-KOL-01',
    centerName: 'University of Calcutta Salt Lake Campus, Block JD-2',
    city: 'Kolkata',
    state: 'West Bengal',
    capacity: 650,
    allocatedCandidates: 610,
    status: 'Active',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '2',
    centerCode: 'EC-JU-02',
    centerName: 'Jadavpur University TEQIP Complex & Digital Lab',
    city: 'Kolkata',
    state: 'West Bengal',
    capacity: 450,
    allocatedCandidates: 450,
    status: 'Full',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '3',
    centerCode: 'EC-SIL-03',
    centerName: 'North Bengal Regional Hub, Siliguri Campus',
    city: 'Siliguri',
    state: 'West Bengal',
    capacity: 350,
    allocatedCandidates: 280,
    status: 'Active',
    universityId: 'univ-5',
    universityName: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)'
  },
  {
    id: '4',
    centerCode: 'EC-DGP-04',
    centerName: 'Durgapur Regional Testing Center, City Centre',
    city: 'Durgapur, Paschim Bardhaman',
    state: 'West Bengal',
    capacity: 300,
    allocatedCandidates: 210,
    status: 'Active',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '5',
    centerCode: 'EC-KLY-05',
    centerName: 'Kalyani Main Campus Computing Center',
    city: 'Kalyani, Nadia',
    state: 'West Bengal',
    capacity: 250,
    allocatedCandidates: 190,
    status: 'Active',
    universityId: 'univ-6',
    universityName: 'University of Kalyani'
  }
];

export const initialStaffUsers: StaffUser[] = [
  {
    id: '1',
    name: 'Prof. Dr. Soumen Banerjee',
    email: 's.banerjee@caluniv.ac.in',
    role: 'Nodal Admin',
    desk: 'Central Admissions Cell (Senate House)',
    status: 'Active',
    lastActive: '5 mins ago',
    universityId: 'univ-1',
    universityName: 'University of Calcutta'
  },
  {
    id: '2',
    name: 'Dr. Tanima Chakraborty',
    email: 'tanima.c@jadavpuruniversity.in',
    role: 'Scrutiny Officer',
    desk: 'FET Engineering Document Verification Desk',
    status: 'Active',
    lastActive: '12 mins ago',
    universityId: 'univ-2',
    universityName: 'Jadavpur University'
  },
  {
    id: '3',
    name: 'Sri Kaushik Sen',
    email: 'finance@makautwb.ac.in',
    role: 'Finance Officer',
    desk: 'Fee Reconciliation & Bank Callback Desk',
    status: 'Active',
    lastActive: '1 hour ago',
    universityId: 'univ-5',
    universityName: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)'
  },
  {
    id: '4',
    name: 'Dr. Ananya Mukherjee',
    email: 'admissions@visva-bharati.ac.in',
    role: 'Super Admin',
    desk: 'Santiniketan Central Admission Directorate',
    status: 'Active',
    lastActive: '20 mins ago',
    universityId: 'univ-3',
    universityName: 'Visva-Bharati University'
  }
];
