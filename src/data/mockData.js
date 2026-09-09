export const CURRENT_COLLEGE = {
  name: "SSM Polytechnic College",
  domain: "@ssmpoly.ac.in",
  code: "SSM-TN-540",
  accreditation: "Approved by AICTE & DOTE, Tamil Nadu",
  academicYear: "2025-2026",
  currentSemester: "Semester VI (Even)"
};

export const MOCK_USERS = {
  student: {
    id: "stu-6012",
    name: "Arun Kumar",
    email: "arun.kumar@ssmpoly.ac.in",
    role: "student",
    department: "Computer Science & Engineering",
    semester: "Semester VI",
    regNo: "23CS4021",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    enrolledCourses: ["CS601", "CS602", "CS603", "CS604", "CS605"]
  },
  teacher: {
    id: "fac-104",
    name: "Dr. K. Senthil Nathan",
    email: "dr.senthil@ssmpoly.ac.in",
    role: "teacher",
    department: "Computer Science & Engineering",
    designation: "Associate Professor & HoD i/c",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    isVerified: true,
    subjectsHandled: ["CS602: Operating Systems", "CS604: Network Security"]
  },
  admin: {
    id: "adm-001",
    name: "Dr. P. Rajendran",
    email: "principal@ssmpoly.ac.in",
    role: "admin",
    department: "Office of the Principal",
    designation: "Principal & Academic Controller",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    isVerified: true
  }
};

export const COURSES = [
  { id: "CS601", name: "Cloud Computing & DevOps", faculty: "Prof. S. Priyadharshini", credits: 4, icon: "Cloud" },
  { id: "CS602", name: "Operating Systems Internals", faculty: "Dr. K. Senthil Nathan", credits: 4, icon: "Cpu" },
  { id: "CS603", name: "Full Stack Web Development", faculty: "Prof. M. Vijay", credits: 4, icon: "Code" },
  { id: "CS604", name: "Cyber & Network Security", faculty: "Dr. K. Senthil Nathan", credits: 3, icon: "Shield" },
  { id: "CS605", name: "Project Work & Viva-Voce", faculty: "Department Committee", credits: 6, icon: "Briefcase" }
];

export const INITIAL_RESOURCES = [
  {
    id: "res-1",
    title: "Unit 3: Process Synchronization & Deadlock Avoidance",
    subjectCode: "CS602",
    subjectName: "Operating Systems Internals",
    type: "PDF",
    fileSize: "4.8 MB",
    uploadedBy: "Dr. K. Senthil Nathan",
    uploaderRole: "Associate Professor & HoD",
    isVerified: true,
    uploadDate: "Today, 10:15 AM",
    downloads: 142,
    unit: "Unit 3",
    tags: ["Deadlocks", "Banker's Algorithm", "Semaphores"],
    url: "#"
  },
  {
    id: "res-2",
    title: "Kubernetes Architecture & Container Orchestration Lecture Slides",
    subjectCode: "CS601",
    subjectName: "Cloud Computing & DevOps",
    type: "PPT",
    fileSize: "12.4 MB",
    uploadedBy: "Prof. S. Priyadharshini",
    uploaderRole: "Assistant Professor (Senior)",
    isVerified: true,
    uploadDate: "Yesterday, 04:30 PM",
    downloads: 98,
    unit: "Unit 4",
    tags: ["DevOps", "Pods", "K8s Cluster"],
    url: "#"
  },
  {
    id: "res-3",
    title: "DOTE Model Question Paper with Solved Answer Key (2023-2025)",
    subjectCode: "CS604",
    subjectName: "Cyber & Network Security",
    type: "PDF",
    fileSize: "6.2 MB",
    uploadedBy: "Dr. K. Senthil Nathan",
    uploaderRole: "Faculty & Exam Cell In-charge",
    isVerified: true,
    uploadDate: "2 days ago",
    downloads: 215,
    unit: "Comprehensive",
    tags: ["Previous Papers", "Question Bank", "Board Exam"],
    url: "#"
  },
  {
    id: "res-4",
    title: "React Hooks, Context API & State Management Lab Manual",
    subjectCode: "CS603",
    subjectName: "Full Stack Web Development",
    type: "PDF",
    fileSize: "3.5 MB",
    uploadedBy: "Prof. M. Vijay",
    uploaderRole: "Lab Superintendent & Faculty",
    isVerified: true,
    uploadDate: "3 days ago",
    downloads: 180,
    unit: "Lab Exercises",
    tags: ["React 18", "Hooks", "Exercise 7-10"],
    url: "#"
  },
  {
    id: "res-5",
    title: "Cryptography: RSA, AES & Digital Signatures Detailed Notes",
    subjectCode: "CS604",
    subjectName: "Cyber & Network Security",
    type: "PPT",
    fileSize: "8.9 MB",
    uploadedBy: "Dr. K. Senthil Nathan",
    uploaderRole: "Associate Professor & HoD",
    isVerified: true,
    uploadDate: "5 days ago",
    downloads: 133,
    unit: "Unit 2",
    tags: ["RSA Algorithm", "Hashing", "Public Key"],
    url: "#"
  }
];

export const UPCOMING_EXAMS = [
  {
    id: "exam-cs602",
    subjectCode: "CS602",
    subjectName: "Operating Systems Internals - Mid-Semester Exam",
    date: "Scheduled Today",
    time: "02:00 PM IST",
    durationMinutes: 45,
    totalMarks: 50,
    kioskEnabled: true,
    totalQuestions: 6,
    // Calculate timestamp for 1 hour 45 minutes from now for lively countdown
    targetTimestamp: Date.now() + (1 * 3600 + 45 * 60 + 30) * 1000,
    syllabus: "Units 1 to 3: Processes, Threads, CPU Scheduling & Deadlocks",
    status: "Ready to Enter"
  },
  {
    id: "exam-cs604",
    subjectCode: "CS604",
    subjectName: "Network Security & Ethical Hacking Assessment",
    date: "Tomorrow, 10:00 AM",
    time: "10:00 AM IST",
    durationMinutes: 60,
    totalMarks: 60,
    kioskEnabled: true,
    totalQuestions: 15,
    targetTimestamp: Date.now() + (24 * 3600 + 12 * 60) * 1000,
    syllabus: "Unit 1: Classical Ciphers & Modern Symmetric Encryption",
    status: "Upcoming"
  }
];

export const ACTIVE_LIVE_CLASS = {
  id: "live-session-101",
  subjectCode: "CS602",
  subjectName: "Operating Systems Internals",
  topic: "Live Lecture #24: Virtual Memory Management & Page Replacement Algorithms",
  instructor: "Dr. K. Senthil Nathan",
  instructorRole: "HoD & Verified Faculty",
  startedAt: "12 mins ago",
  attendeesCount: 54,
  status: "live",
  streamUrl: "https://meet.google.com/ssm-cs-live"
};

export const KIOSK_EXAM_DATA = {
  id: "exam-cs602",
  subjectCode: "CS602",
  subjectName: "Operating Systems Internals - Mid-Semester Exam",
  candidateName: "Arun Kumar",
  candidateRegNo: "23CS4021",
  totalDurationSeconds: 45 * 60, // 45 minutes
  maxAllowedStrikes: 3,
  questions: [
    {
      id: 1,
      type: "mcq",
      marks: 5,
      question: "Which of the following scheduling algorithms is non-preemptive and can suffer from the 'Convoy Effect'?",
      options: [
        { id: "A", text: "Round Robin (RR) with a small quantum" },
        { id: "B", text: "First-Come, First-Served (FCFS) Scheduling" },
        { id: "C", text: "Shortest Remaining Time First (SRTF)" },
        { id: "D", text: "Multilevel Feedback Queue Scheduling" }
      ],
      correctAnswer: "B"
    },
    {
      id: 2,
      type: "mcq",
      marks: 5,
      question: "In Banker's Algorithm for deadlock avoidance, which condition must hold true for a state to be considered 'Safe'?",
      options: [
        { id: "A", text: "There is at least one allocation sequence that allows every process to finish without deadlocking" },
        { id: "B", text: "All available resources must be greater than maximum claim of any single process" },
        { id: "C", text: "Mutual exclusion must be completely disabled in the operating system" },
        { id: "D", text: "Processes are never permitted to hold more than one resource at any given time" }
      ],
      correctAnswer: "A"
    },
    {
      id: 3,
      type: "mcq",
      marks: 5,
      question: "What is Belady's Anomaly in demand paging systems?",
      options: [
        { id: "A", text: "Page fault rate increases as the number of allocated page frames decreases" },
        { id: "B", text: "Increasing the number of page frames results in an increased number of page faults for FIFO" },
        { id: "C", text: "LRU replacement algorithm takes exponential time to find candidate victims" },
        { id: "D", text: "Virtual memory address space expands beyond physical disk boundary" }
      ],
      correctAnswer: "B"
    },
    {
      id: 4,
      type: "mcq",
      marks: 5,
      question: "Which synchronization primitive uses an integer variable and atomic operations wait() (or P()) and signal() (or V())?",
      options: [
        { id: "A", text: "Spinlock only" },
        { id: "B", text: "Semaphore" },
        { id: "C", text: "Condition Variable only" },
        { id: "D", text: "Memory Barrier" }
      ],
      correctAnswer: "B"
    },
    {
      id: 5,
      type: "descriptive",
      marks: 15,
      question: "Explain the four necessary conditions for deadlock to occur in an operating system (Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait). Provide one prevention technique for each condition.",
      placeholder: "Write your structured technical explanation here. Include bullet points for each condition and the corresponding prevention mechanism...",
      minWords: 50
    },
    {
      id: 6,
      type: "descriptive",
      marks: 15,
      question: "Compare Paging and Segmentation memory management schemes in detail. Address hardware support, internal vs external fragmentation, and sharing of code segments.",
      placeholder: "Draft your answer comparing Paging and Segmentation covering fragmentation, hardware address translation, and segment protection...",
      minWords: 50
    }
  ]
};

export const MOCK_SUBMISSIONS = [
  {
    id: "sub-101",
    examId: "exam-cs602",
    studentName: "Arun Kumar",
    regNo: "23CS4021",
    department: "Computer Science & Engg",
    submittedAt: "Today, 10:45 AM",
    strikes: 0,
    violationLogs: [],
    status: "Pending Evaluation",
    mcqScore: 20, // 4 out of 4 correct (5 marks each)
    descriptiveScore: null,
    answers: {
      1: "B",
      2: "A",
      3: "B",
      4: "B",
      5: "1. Mutual Exclusion: At least one resource must be non-shareable. (Prevention: Spooling/virtualization).\n2. Hold and Wait: A process holds resources while requesting more. (Prevention: Request all resources at start).\n3. No Preemption: Resources cannot be forcibly revoked. (Prevention: Preempt if waiting).\n4. Circular Wait: Circular dependency chain of requests. (Prevention: Impose global resource ordering).",
      6: "Paging divides physical memory into fixed-size frames and virtual memory into pages. Eliminates external fragmentation but suffers from internal fragmentation.\nSegmentation provides logical division (code, stack, heap) of variable size. Prevents internal fragmentation but requires dynamic placement (causing external fragmentation)."
    },
    evaluatorFeedback: ""
  },
  {
    id: "sub-102",
    examId: "exam-cs602",
    studentName: "Priya M",
    regNo: "23CS4018",
    department: "Computer Science & Engg",
    submittedAt: "Today, 10:42 AM",
    strikes: 1,
    violationLogs: [
      { type: "Tab Switch", time: "10:18:22 AM", strikeNo: 1, detail: "Candidate switched to browser tab for 4 seconds" }
    ],
    status: "Evaluated",
    mcqScore: 15,
    descriptiveScore: 25,
    totalScore: 40,
    answers: {
      1: "B",
      2: "A",
      3: "A", // Incorrect
      4: "B",
      5: "Coffman conditions: 1. Mutual Exclusion, 2. Hold and Wait, 3. No preemption, 4. Circular wait. Prevention involves breaking one of these conditions.",
      6: "Paging uses fixed-sized pages and page tables with TLB. Segmentation uses base and limit registers."
    },
    evaluatorFeedback: "Strong conceptual understanding. 1 strike noted but within acceptable single warning tolerance."
  },
  {
    id: "sub-103",
    examId: "exam-cs602",
    studentName: "Karthik R",
    regNo: "23CS4009",
    department: "Computer Science & Engg",
    submittedAt: "Today, 10:24 AM (Auto-Terminated)",
    strikes: 3,
    violationLogs: [
      { type: "Tab Switch", time: "10:08:12 AM", strikeNo: 1, detail: "Switched to secondary browser tab" },
      { type: "Window Blur", time: "10:15:40 AM", strikeNo: 2, detail: "Application window lost focus" },
      { type: "Fullscreen Exit", time: "10:24:02 AM", strikeNo: 3, detail: "Escape key pressed, fullscreen exited" }
    ],
    status: "Terminated (3 Strikes)",
    mcqScore: 10,
    descriptiveScore: 0,
    totalScore: 10,
    answers: {
      1: "B",
      2: "C"
    },
    evaluatorFeedback: "Exam auto-locked and terminated by Anti-Cheat Kiosk Engine upon reaching 3 strikes."
  }
];

export const MOCK_ADMIN_DATA = {
  institutionMetrics: {
    totalStudents: 1420,
    verifiedFaculty: 86,
    activeExamsToday: 4,
    notesPublished: 348,
    whatsappReplacementRate: "96.4%",
    storageBandwidthSaved: "1.4 TB"
  },
  departmentCompliance: [
    { name: "Computer Science & Engg.", code: "CSE", facultyCount: 24, notesUploaded: 112, compliance: 98, activeKiosks: 48 },
    { name: "Electronics & Communication", code: "ECE", facultyCount: 20, notesUploaded: 88, compliance: 94, activeKiosks: 36 },
    { name: "Electrical & Electronics", code: "EEE", facultyCount: 22, notesUploaded: 79, compliance: 91, activeKiosks: 28 },
    { name: "Mechanical Engineering", code: "MECH", facultyCount: 20, notesUploaded: 69, compliance: 86, activeKiosks: 15 }
  ],
  liveKioskAudits: [
    { studentName: "Karthik R", regNo: "23CS4009", exam: "CS602 OS Midterm", strikes: 3, status: "Locked / Submitted", lastEvent: "Fullscreen Exit", time: "10:24 AM", severity: "high" },
    { studentName: "Priya M", regNo: "23CS4018", exam: "CS602 OS Midterm", strikes: 1, status: "Active in Kiosk", lastEvent: "Tab Switch Warning", time: "10:18 AM", severity: "medium" },
    { studentName: "Arun Kumar", regNo: "23CS4021", exam: "CS602 OS Midterm", strikes: 0, status: "Active in Kiosk", lastEvent: "Answered Q5", time: "10:35 AM", severity: "low" },
    { studentName: "Deepak S", regNo: "23CS4015", exam: "CS602 OS Midterm", strikes: 0, status: "Active in Kiosk", lastEvent: "Answered Q4", time: "10:34 AM", severity: "low" },
    { studentName: "Sanjay V", regNo: "23CS4032", exam: "CS602 OS Midterm", strikes: 2, status: "Active in Kiosk", lastEvent: "Window Blur Warning", time: "10:31 AM", severity: "high" }
  ]
};

