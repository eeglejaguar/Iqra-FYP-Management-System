// Demo data for the Iqra FYP System. Every screen reads from here so the
// numbers line up across pages. Replace with API calls when the backend exists.

export const sessions = [
  { id: 1, name: "Fall 2026", start: "01 Sep 2026", end: "31 Jan 2027", proposalDeadline: "15 Oct 2026", status: "Active" },
  { id: 2, name: "Spring 2027", start: "01 Feb 2027", end: "30 Jun 2027", proposalDeadline: "15 Mar 2027", status: "Upcoming" },
  { id: 3, name: "Spring 2026", start: "01 Feb 2026", end: "30 Jun 2026", proposalDeadline: "15 Mar 2026", status: "Closed" },
  { id: 4, name: "Fall 2025", start: "01 Sep 2025", end: "31 Jan 2026", proposalDeadline: "15 Oct 2025", status: "Closed" },
];

// The system is for the Computer Science department only.
// CS faculty supervising FYPs. Emails left as "-" until real ones are added.
export const supervisors = [
  "Qazi Shahab Azam",
  "Faiza Javaid",
  "Syed Rizwan",
  "Arsalan Haider",
  "Faraz Abdul Basit",
  "Azfar Ghani",
  "Rukhsar Zaka",
  "Sabeeh Ahmed",
  "Ahsan Hayat",
].map((name, i) => ({ id: i + 1, name, department: "Computer Science", email: "-" }));

export const students = [
  { id: 1, name: "Ayesha Siddiqui", studentId: "IU-21-1045", program: "BSCS", group: "G-01" },
  { id: 2, name: "Bilal Ahmed", studentId: "IU-21-1052", program: "BSCS", group: "G-01" },
  { id: 3, name: "Hamza Qureshi", studentId: "IU-21-1101", program: "BSCS", group: "G-02" },
  { id: 4, name: "Zainab Malik", studentId: "IU-21-1123", program: "BSCS", group: "G-02" },
  { id: 5, name: "Ali Hassan", studentId: "IU-21-1150", program: "BSCS", group: "G-03" },
  { id: 6, name: "Fatima Noor", studentId: "IU-21-1167", program: "BSCS", group: "G-03" },
  { id: 7, name: "Saad Khan", studentId: "IU-21-1201", program: "BSCS", group: "G-04" },
  { id: 8, name: "Maryam Javed", studentId: "IU-21-1219", program: "BSCS", group: "G-05" },
  { id: 9, name: "Omer Farooq", studentId: "IU-21-1233", program: "BSCS", group: "G-06" },
  { id: 10, name: "Hiba Rizwan", studentId: "IU-21-1248", program: "BSCS", group: "G-07" },
  { id: 11, name: "Taha Imran", studentId: "IU-21-1262", program: "BSCS", group: "G-08" },
  { id: 12, name: "Sara Aslam", studentId: "IU-21-1279", program: "BSCS", group: "G-08" },
];

export const projects = [
  { id: 1, title: "Smart Attendance using Face Recognition", group: "G-01", domain: "AI / ML", supervisor: "Syed Rizwan", session: "Fall 2026", progress: 50, status: "In Progress" },
  { id: 2, title: "FYP Management Portal", group: "G-02", domain: "Web", supervisor: "Faiza Javaid", session: "Fall 2026", progress: 34, status: "Approved" },
  { id: 3, title: "Campus Navigation AR App", group: "G-03", domain: "Mobile", supervisor: "Arsalan Haider", session: "Fall 2026", progress: 0, status: "Pending" },
  { id: 4, title: "IoT-based Energy Monitoring System", group: "G-04", domain: "IoT", supervisor: "Faraz Abdul Basit", session: "Fall 2026", progress: 67, status: "In Progress" },
  { id: 5, title: "Urdu Sentiment Analysis", group: "G-05", domain: "AI / ML", supervisor: "Rukhsar Zaka", session: "Spring 2026", progress: 100, status: "Completed" },
  { id: 6, title: "E-Commerce Fraud Detection", group: "G-06", domain: "Data Science", supervisor: "Azfar Ghani", session: "Fall 2026", progress: 0, status: "Rejected" },
  { id: 7, title: "Hospital Appointment Chatbot", group: "G-07", domain: "AI / ML", supervisor: "Ahsan Hayat", session: "Fall 2026", progress: 50, status: "In Progress" },
  { id: 8, title: "Blockchain Degree Verification", group: "G-08", domain: "Blockchain", supervisor: "Qazi Shahab Azam", session: "Fall 2026", progress: 0, status: "Pending" },
];

// Supervisor of each group, used below so every list stays consistent.
const sup = (group) => projects.find((p) => p.group === group).supervisor;

export const groups = projects.map((p) => ({
  id: p.id,
  code: p.group,
  project: p.title,
  supervisor: p.supervisor,
  members: students.filter((s) => s.group === p.group).map((s) => s.name).join(", ") || "-",
  session: p.session,
  status: p.status,
}));

export const proposals = [
  { id: 1, group: "G-03", title: "Campus Navigation AR App", supervisor: sup("G-03"), submitted: "02 Oct 2026", file: "G03_Proposal.pdf", status: "Pending" },
  { id: 2, group: "G-08", title: "Blockchain Degree Verification", supervisor: sup("G-08"), submitted: "10 Oct 2026", file: "G08_Proposal.pdf", status: "Pending" },
  { id: 3, group: "G-01", title: "Smart Attendance using Face Recognition", supervisor: sup("G-01"), submitted: "20 Sep 2026", file: "G01_Proposal.pdf", status: "Approved" },
  { id: 4, group: "G-02", title: "FYP Management Portal", supervisor: sup("G-02"), submitted: "22 Sep 2026", file: "G02_Proposal.pdf", status: "Approved" },
  { id: 5, group: "G-04", title: "IoT-based Energy Monitoring System", supervisor: sup("G-04"), submitted: "25 Sep 2026", file: "G04_Proposal.pdf", status: "Approved" },
  { id: 6, group: "G-06", title: "E-Commerce Fraud Detection", supervisor: sup("G-06"), submitted: "28 Sep 2026", file: "G06_Proposal.pdf", status: "Rejected" },
  { id: 7, group: "G-07", title: "Hospital Appointment Chatbot", supervisor: sup("G-07"), submitted: "30 Sep 2026", file: "G07_Proposal.pdf", status: "Approved" },
];

// FYP milestones for the active session (the logged-in demo student is in G-01).
export const milestones = [
  { id: 1, name: "Project Proposal", due: "15 Oct 2026", submitted: "20 Sep 2026", marks: "9 / 10", status: "Approved" },
  { id: 2, name: "SRS Document", due: "05 Nov 2026", submitted: "03 Nov 2026", marks: "8 / 10", status: "Approved" },
  { id: 3, name: "Design Document", due: "26 Nov 2026", submitted: "25 Nov 2026", marks: "-", status: "Under Review" },
  { id: 4, name: "Mid-Term Evaluation", due: "15 Dec 2026", submitted: "-", marks: "-", status: "Upcoming" },
  { id: 5, name: "Final Report", due: "10 Jan 2027", submitted: "-", marks: "-", status: "Upcoming" },
  { id: 6, name: "Final Defense", due: "25 Jan 2027", submitted: "-", marks: "-", status: "Upcoming" },
];

export const submissions = [
  { id: 1, group: "G-01", milestone: "Design Document", file: "G01_Design.pdf", submitted: "25 Nov 2026", status: "Under Review" },
  { id: 2, group: "G-07", milestone: "Design Document", file: "G07_Design.pdf", submitted: "26 Nov 2026", status: "Under Review" },
  { id: 3, group: "G-04", milestone: "Design Document", file: "G04_Design.pdf", submitted: "24 Nov 2026", status: "Approved" },
  { id: 4, group: "G-02", milestone: "SRS Document", file: "G02_SRS.pdf", submitted: "04 Nov 2026", status: "Revision Required" },
  { id: 5, group: "G-01", milestone: "SRS Document", file: "G01_SRS.pdf", submitted: "03 Nov 2026", status: "Approved" },
  { id: 6, group: "G-07", milestone: "SRS Document", file: "G07_SRS.pdf", submitted: "05 Nov 2026", status: "Approved" },
];

export const meetings = [
  { id: 1, group: "G-01", supervisor: sup("G-01"), date: "28 Nov 2026", agenda: "Design document feedback", nextSteps: "Finalise database schema", status: "Held" },
  { id: 2, group: "G-07", supervisor: sup("G-07"), date: "27 Nov 2026", agenda: "Chatbot intent list", nextSteps: "Train first model", status: "Held" },
  { id: 3, group: "G-01", supervisor: sup("G-01"), date: "14 Nov 2026", agenda: "SRS review", nextSteps: "Start design document", status: "Held" },
  { id: 4, group: "G-01", supervisor: sup("G-01"), date: "05 Dec 2026", agenda: "Mid-term preparation", nextSteps: "-", status: "Scheduled" },
  { id: 5, group: "G-04", supervisor: sup("G-04"), date: "08 Dec 2026", agenda: "Sensor calibration demo", nextSteps: "-", status: "Scheduled" },
];

export const evaluations = [
  { id: 1, group: "G-05", project: "Urdu Sentiment Analysis", stage: "Final Defense", evaluator: "Qazi Shahab Azam", marks: 88, total: 100, grade: "A", date: "20 Jun 2026" },
  { id: 2, group: "G-01", project: "Smart Attendance using Face Recognition", stage: "Proposal Defense", evaluator: "Sabeeh Ahmed", marks: 18, total: 20, grade: "A", date: "01 Oct 2026" },
  { id: 3, group: "G-04", project: "IoT-based Energy Monitoring System", stage: "Proposal Defense", evaluator: "Azfar Ghani", marks: 16, total: 20, grade: "B+", date: "01 Oct 2026" },
  { id: 4, group: "G-07", project: "Hospital Appointment Chatbot", stage: "Proposal Defense", evaluator: "Faiza Javaid", marks: 15, total: 20, grade: "B", date: "02 Oct 2026" },
  { id: 5, group: "G-02", project: "FYP Management Portal", stage: "Proposal Defense", evaluator: "Arsalan Haider", marks: 17, total: 20, grade: "A-", date: "02 Oct 2026" },
];

// Results shown to the demo student (group G-01)
export const studentResults = [
  { id: 1, stage: "Proposal Defense", marks: "18 / 20", weight: "10%", evaluator: "Sabeeh Ahmed", remarks: "Clear problem statement" },
  { id: 2, stage: "SRS Document", marks: "8 / 10", weight: "10%", evaluator: sup("G-01"), remarks: "Add non-functional requirements" },
  { id: 3, stage: "Mid-Term Evaluation", marks: "-", weight: "30%", evaluator: "Committee", remarks: "Scheduled 15 Dec 2026" },
  { id: 4, stage: "Final Defense", marks: "-", weight: "50%", evaluator: "Committee", remarks: "-" },
];

export const users = [
  { id: 1, name: "Iqra FYP Office", userId: "EMP-0001", role: "Admin", program: "FYP Office", email: "-", status: true },
  ...supervisors.map((s, i) => ({ id: 10 + i, name: s.name, userId: "EMP-01" + String(i + 1).padStart(2, "0"), role: "Supervisor", program: "CS Faculty", email: s.email, status: true })),
  ...students.slice(0, 6).map((s, i) => ({ id: 30 + i, name: s.name, userId: s.studentId, role: "Student", program: s.program, email: s.studentId.toLowerCase() + "@iqra.edu.pk", status: true })),
];

export const messages = {
  inbox: [
    { id: 1, from: "Syed Rizwan", subject: "Design document feedback", group: "G-01", date: "28 Nov 2026" },
    { id: 2, from: "FYP Office", subject: "Mid-term evaluation schedule", group: "All", date: "26 Nov 2026" },
    { id: 3, from: "Ayesha Siddiqui", subject: "Meeting request for next week", group: "G-01", date: "24 Nov 2026" },
  ],
  outbox: [
    { id: 1, to: "Syed Rizwan", subject: "Design document submitted", group: "G-01", date: "25 Nov 2026" },
    { id: 2, to: "FYP Office", subject: "Lab access for demo", group: "G-01", date: "18 Nov 2026" },
  ],
};
