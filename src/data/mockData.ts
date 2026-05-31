export const currentUser = {
  name: "Dr. Sarah Johnson",
  title: "Lead Facilitator",
  department: "AI & Machine Learning",
  avatar: "SJ",
};

/** @deprecated use currentUser */
export const teacher = currentUser;

export const learnerProfile = {
  name: "Rahul Sharma",
  program: "AI & Machine Learning",
  track: "Professional Certificate",
  avatar: "RS",
};

/** @deprecated use learnerProfile */
export const student = learnerProfile;

export const dashboardStats = {
  todaysSessions: 6,
  participantsReached: 245,
  hybridSessions: 3,
  attendanceRate: 94,
};

export const upcomingSessions = [
  {
    id: 1,
    title: "AI Fundamentals",
    mode: "Hybrid" as const,
    time: "10:00 AM",
    participants: 52,
    room: "Lab 204",
  },
  {
    id: 2,
    title: "Database Systems",
    mode: "Offline" as const,
    time: "1:00 PM",
    participants: 48,
    room: "Room 301",
  },
  {
    id: 3,
    title: "Design Thinking",
    mode: "Online" as const,
    time: "4:00 PM",
    participants: 45,
    room: "Virtual",
  },
];

/** @deprecated use upcomingSessions */
export const upcomingClasses = upcomingSessions;

export const notifications = [
  { id: 1, type: "assignment", message: "12 assignment submissions", time: "5 min ago", unread: true },
  { id: 2, type: "question", message: "3 questions pending review", time: "12 min ago", unread: true },
  { id: 3, type: "warning", message: "Attendance warning in AI Fundamentals", time: "1 hr ago", unread: true },
  { id: 4, type: "success", message: "Recording upload completed", time: "2 hrs ago", unread: false },
];

export const programs = [
  "AI & Machine Learning",
  "Data Structures",
  "Database Systems",
  "Design Thinking",
];

export const participantsList = Array.from({ length: 35 }, (_, i) => ({
  id: i + 1,
  name: [
    "Rahul Sharma", "Priya Patel", "Alex Chen", "Maria Garcia", "James Wilson",
    "Sofia Ahmed", "David Kim", "Emma Thompson", "Arjun Singh", "Lisa Wong",
    "Michael Brown", "Ananya Reddy", "Chris Taylor", "Fatima Hassan", "Ryan O'Brien",
    "Neha Gupta", "Tom Anderson", "Zara Malik", "Kevin Lee", "Isabella Rossi",
    "Sam Johnson", "Aisha Khan", "Daniel Park", "Olivia Martin", "Vikram Nair",
    "Chloe Davis", "Mohammed Ali", "Grace Liu", "Ethan Wright", "Sana Iqbal",
    "Lucas Mueller", "Yuki Tanaka", "Amara Okafor", "Ben Carter", "Lena Schmidt",
  ][i],
  mode: (["Online", "Offline", "Hybrid"] as const)[i % 3],
  attendance: 85 + Math.floor(Math.random() * 10),
  participation: 75 + Math.floor(Math.random() * 20),
  avatar: ["RS", "PP", "AC", "MG", "JW", "SA", "DK", "ET", "AS", "LW"][i % 10],
}));

export const attendanceTrend = [
  { week: "W1", online: 88, offline: 92, hybrid: 90 },
  { week: "W2", online: 90, offline: 91, hybrid: 93 },
  { week: "W3", online: 87, offline: 94, hybrid: 91 },
  { week: "W4", online: 92, offline: 93, hybrid: 94 },
  { week: "W5", online: 91, offline: 95, hybrid: 96 },
  { week: "W6", online: 93, offline: 94, hybrid: 95 },
  { week: "W7", online: 94, offline: 96, hybrid: 97 },
];

export const participationTrend = [
  { day: "Mon", score: 82 },
  { day: "Tue", score: 88 },
  { day: "Wed", score: 85 },
  { day: "Thu", score: 91 },
  { day: "Fri", score: 89 },
  { day: "Sat", score: 76 },
  { day: "Sun", score: 72 },
];

export const completionData = [
  { name: "Completed", value: 78, color: "#8b5cf6" },
  { name: "In Progress", value: 15, color: "#3b82f6" },
  { name: "Not Started", value: 7, color: "#374151" },
];

export const institutionMetrics = [
  { name: "Jan", consolidation: 58, communication: 45, hybrid: 72 },
  { name: "Feb", consolidation: 62, communication: 50, hybrid: 75 },
  { name: "Mar", consolidation: 66, communication: 55, hybrid: 78 },
  { name: "Apr", consolidation: 69, communication: 59, hybrid: 82 },
  { name: "May", consolidation: 72, communication: 64, hybrid: 89 },
];

export const engagementHeatmap = [
  { name: "Online", active: 15, engaged: 12, passive: 3 },
  { name: "Offline", active: 20, engaged: 17, passive: 3 },
];

export const chatMessages = [
  { id: 1, user: "Priya Patel", mode: "Online", message: "Can you explain gradient descent again?", time: "10:32" },
  { id: 2, user: "Alex Chen", mode: "Offline", message: "We can't see slide 4 on the projector", time: "10:33" },
  { id: 3, user: "Maria Garcia", mode: "Online", message: "Is this supervised or unsupervised?", time: "10:34" },
  { id: 4, user: "James Wilson", mode: "Offline", message: "Group 3 finished the exercise", time: "10:35" },
  { id: 5, user: "Sofia Ahmed", mode: "Hybrid", message: "Sharing my whiteboard contribution", time: "10:36" },
];

export const learnerSchedule = [
  { id: 1, title: "AI Fundamentals", time: "10:00 AM", mode: "Hybrid" as const, room: "Lab 204" },
  { id: 2, title: "Data Structures", time: "11:30 AM", mode: "Online" as const, room: "Virtual" },
  { id: 3, title: "Database Systems", time: "1:00 PM", mode: "Offline" as const, room: "Room 301" },
  { id: 4, title: "Design Thinking", time: "4:00 PM", mode: "Online" as const, room: "Virtual" },
];

export const learnerAssignments = [
  { id: 1, title: "Neural Network Implementation", course: "AI Fundamentals", due: "Jun 2", status: "pending" },
  { id: 2, title: "B-Tree Operations", course: "Data Structures", due: "Jun 3", status: "pending" },
  { id: 3, title: "SQL Query Optimization", course: "Database Systems", due: "Jun 5", status: "pending" },
  { id: 4, title: "Design Sprint Report", course: "Design Thinking", due: "Jun 7", status: "pending" },
  { id: 5, title: "Linear Regression Analysis", course: "AI Fundamentals", due: "May 28", status: "submitted" },
];

export const announcements = [
  { id: 1, title: "Mid-term exam schedule released", course: "AI Fundamentals", date: "May 30" },
  { id: 2, title: "Lab session moved to Room 205", course: "Database Systems", date: "May 29" },
  { id: 3, title: "Guest lecture: Industry ML Applications", course: "Design Thinking", date: "May 28" },
];

export const recordedSessions = [
  { id: 1, title: "Introduction to Machine Learning", course: "AI Fundamentals", duration: "52 min", date: "May 28" },
  { id: 2, title: "Normalization & Indexing", course: "Database Systems", duration: "48 min", date: "May 27" },
  { id: 3, title: "Binary Search Trees", course: "Data Structures", duration: "55 min", date: "May 26" },
];

export const auditLogs = [
  { id: 1, action: "Platform policy updated", user: "Admin", time: "2 hrs ago", severity: "info" },
  { id: 2, action: "No-message hours enabled", user: "Admin", time: "5 hrs ago", severity: "info" },
  { id: 3, action: "Unauthorized app blocked", user: "System", time: "1 day ago", severity: "warning" },
  { id: 4, action: "Infrastructure audit passed", user: "System", time: "2 days ago", severity: "success" },
];

export const workflowSteps = [
  { step: 1, title: "Design Once", description: "Create a single lesson plan with objectives, resources, and assessments", icon: "design" },
  { step: 2, title: "AI Adapts Content", description: "EduBridge generates mode-specific versions automatically", icon: "adapt" },
  { step: 3, title: "Deliver Across Modes", description: "Teach online, offline, or hybrid from one unified interface", icon: "deliver" },
  { step: 4, title: "Engage Everyone", description: "Unified Q&A, polls, and whiteboard for equal participation", icon: "engage" },
  { step: 5, title: "Track Outcomes", description: "Analytics across all modes confirm learning outcomes", icon: "track" },
];

export const defaultLessonForm = {
  title: "Introduction to Machine Learning",
  objectives: "Understand supervised vs unsupervised learning\nIdentify common ML algorithms\nApply concepts to real-world datasets",
  topic: "Machine Learning Fundamentals",
  resources: "Textbook Ch. 3, Kaggle ML Dataset, Lecture Slides",
  activities: "Group discussion, hands-on coding exercise, peer review",
  assessment: "Quiz on algorithm classification, lab report submission",
};

export const generatedLessonOutputs = {
  offline: {
    title: "Offline Mode",
    color: "#10b981",
    items: [
      { label: "Classroom Discussion", content: "Facilitate Socratic dialogue on supervised vs unsupervised learning with printed case studies" },
      { label: "Whiteboard Outline", content: "Decision tree diagram, linear regression graph, clustering visualization zones" },
      { label: "Group Exercise", content: "Teams classify 20 real-world problems into ML categories using physical cards" },
      { label: "Facilitator Notes", content: "Circulate during group work. In-room participants lead discussion; remote contributions displayed on screen" },
    ],
  },
  online: {
    title: "Online Mode",
    color: "#3b82f6",
    items: [
      { label: "Interactive Poll", content: "Live poll: 'Which algorithm is supervised?' with instant results and explanation" },
      { label: "Chat Prompts", content: "Structured prompts every 10 min: share one ML application from your daily life" },
      { label: "Digital Whiteboard", content: "Collaborative Miro board for algorithm flowchart building in breakout rooms" },
      { label: "Breakout Room Plan", content: "4 rooms × 4 participants: each team builds a mini decision tree for assigned dataset" },
    ],
  },
  hybrid: {
    title: "Hybrid Mode",
    color: "#8b5cf6",
    items: [
      { label: "Shared Participation Strategy", content: "Round-robin: alternate between in-room and remote responses every question" },
      { label: "Unified Q&A Structure", content: "Single queue merges online chat and in-room raised-hand into one ordered list" },
      { label: "Equal Engagement Plan", content: "Remote participants co-present with in-room groups via shared screen slots" },
      { label: "Technology Recommendations", content: "Dual cameras, room mic array, 75\" display for remote faces, latency < 200ms" },
    ],
  },
};
