// ─────────────────────────────────────────────────────────────
// seedData.js
// Initial in-memory data loaded when the backend is unreachable.
// Replace or extend with real API data as the system grows.
// ─────────────────────────────────────────────────────────────

export const SEED_EMPLOYEES = [
  {
    id: "EMP001", name: "Arjun Sharma",   ini: "AS",
    dept: "Engineering", role: "Senior Developer",
    shift: "Morning Shift", status: "Active",  access: "Level 3",
    join: "2022-03-15", phone: "9876543210", email: "arjun@co.com",
    av: "avatar-color-0",
  },
  {
    id: "EMP002", name: "Priya Nair",     ini: "PN",
    dept: "HR",          role: "HR Manager",
    shift: "Morning Shift", status: "Active",  access: "Level 4",
    join: "2021-07-20", phone: "9876543211", email: "priya@co.com",
    av: "avatar-color-1",
  },
  {
    id: "EMP003", name: "Rohan Mehta",    ini: "RM",
    dept: "Finance",     role: "Analyst",
    shift: "General Shift", status: "Active",  access: "Level 2",
    join: "2023-01-10", phone: "9876543212", email: "rohan@co.com",
    av: "avatar-color-2",
  },
  {
    id: "EMP004", name: "Sneha Iyer",     ini: "SI",
    dept: "Engineering", role: "QA Engineer",
    shift: "Evening Shift", status: "On Leave", access: "Level 2",
    join: "2022-11-05", phone: "9876543213", email: "sneha@co.com",
    av: "avatar-color-3",
  },
  {
    id: "EMP005", name: "Vikram Rao",     ini: "VR",
    dept: "Operations",  role: "Team Lead",
    shift: "Morning Shift", status: "Active",  access: "Level 3",
    join: "2020-05-18", phone: "9876543214", email: "vikram@co.com",
    av: "avatar-color-4",
  },
  {
    id: "EMP006", name: "Ananya Pillai",  ini: "AP",
    dept: "Engineering", role: "Frontend Dev",
    shift: "Morning Shift", status: "Active",  access: "Level 2",
    join: "2023-06-01", phone: "9876543215", email: "ananya@co.com",
    av: "avatar-color-5",
  },
  {
    id: "EMP007", name: "Karthik Bose",   ini: "KB",
    dept: "Security",    role: "Security Lead",
    shift: "Night Shift", status: "Active",  access: "Level 5",
    join: "2019-12-12", phone: "9876543216", email: "karthik@co.com",
    av: "avatar-color-6",
  },
  {
    id: "EMP008", name: "Meera Joshi",    ini: "MJ",
    dept: "Finance",     role: "CFO",
    shift: "General Shift", status: "Active",  access: "Level 5",
    join: "2018-08-30", phone: "9876543217", email: "meera@co.com",
    av: "avatar-color-7",
  },
];

export const SEED_ATTENDANCE = [
  { empId: "EMP001", name: "Arjun Sharma",  checkIn: "09:02", checkOut: null,    breaks: [{ s: "13:05", e: "13:35" }], status: "Present",  method: "Fingerprint" },
  { empId: "EMP002", name: "Priya Nair",    checkIn: "08:55", checkOut: "17:00", breaks: [{ s: "13:00", e: "13:30" }], status: "Present",  method: "Face ID" },
  { empId: "EMP003", name: "Rohan Mehta",   checkIn: "09:30", checkOut: null,    breaks: [],                            status: "Present",  method: "RFID" },
  { empId: "EMP004", name: "Sneha Iyer",    checkIn: null,    checkOut: null,    breaks: [],                            status: "On Leave", method: "—" },
  { empId: "EMP005", name: "Vikram Rao",    checkIn: "08:45", checkOut: "17:15", breaks: [{ s: "13:10", e: "13:45" }], status: "Present",  method: "Fingerprint" },
  { empId: "EMP006", name: "Ananya Pillai", checkIn: "09:10", checkOut: null,    breaks: [{ s: "13:00", e: "13:25" }], status: "Present",  method: "Face ID" },
  { empId: "EMP007", name: "Karthik Bose",  checkIn: null,    checkOut: null,    breaks: [],                            status: "Absent",   method: "—" },
  { empId: "EMP008", name: "Meera Joshi",   checkIn: "10:00", checkOut: "18:00", breaks: [{ s: "13:30", e: "14:00" }], status: "Present",  method: "RFID" },
];

export const SEED_ACCESS_LOGS = [
  { id: 1, emp: "Arjun Sharma",  zone: "Server Room",       time: "09:05", action: "Entry", status: "Granted" },
  { id: 2, emp: "Unknown",        zone: "Finance Vault",     time: "09:12", action: "Entry", status: "Denied"  },
  { id: 3, emp: "Priya Nair",    zone: "HR Office",          time: "08:56", action: "Entry", status: "Granted" },
  { id: 4, emp: "Vikram Rao",    zone: "Operations Hub",     time: "08:47", action: "Entry", status: "Granted" },
  { id: 5, emp: "Karthik Bose",  zone: "Security Control",  time: "08:30", action: "Entry", status: "Granted" },
  { id: 6, emp: "Rohan Mehta",   zone: "Server Room",        time: "09:45", action: "Entry", status: "Denied"  },
  { id: 7, emp: "Meera Joshi",   zone: "Finance Vault",      time: "10:02", action: "Entry", status: "Granted" },
  { id: 8, emp: "Ananya Pillai", zone: "Engineering Lab",    time: "09:12", action: "Entry", status: "Granted" },
];

export const SEED_DEPARTMENTS = [
  { id: "D1", name: "Engineering", head: "Arjun Sharma",  headId: "EMP001", desc: "Product dev & QA",           loc: "Floor 3",  color: 0, status: "Active" },
  { id: "D2", name: "HR",          head: "Priya Nair",    headId: "EMP002", desc: "Recruitment & relations",    loc: "Floor 1",  color: 1, status: "Active" },
  { id: "D3", name: "Finance",     head: "Meera Joshi",   headId: "EMP008", desc: "Accounting & payroll",       loc: "Floor 2",  color: 2, status: "Active" },
  { id: "D4", name: "Operations",  head: "Vikram Rao",    headId: "EMP005", desc: "Day-to-day operations",      loc: "Floor 2",  color: 3, status: "Active" },
  { id: "D5", name: "Security",    head: "Karthik Bose",  headId: "EMP007", desc: "Physical & digital security", loc: "Ground",  color: 4, status: "Active" },
];

export const SEED_SHIFTS = [
  {
    id: "S1", name: "Morning Shift", start: "08:00", end: "17:00",
    breakMins: 60, graceMins: 15, days: ["Mon","Tue","Wed","Thu","Fri"],
    color: 0, status: "Active", desc: "Standard day shift",
  },
  {
    id: "S2", name: "Evening Shift", start: "14:00", end: "23:00",
    breakMins: 45, graceMins: 15, days: ["Mon","Tue","Wed","Thu","Fri"],
    color: 1, status: "Active", desc: "Afternoon to night",
  },
  {
    id: "S3", name: "Night Shift",   start: "22:00", end: "07:00",
    breakMins: 60, graceMins: 20, days: ["Mon","Tue","Wed","Thu","Fri","Sat"],
    color: 2, status: "Active", desc: "Overnight operations",
  },
  {
    id: "S4", name: "General Shift", start: "10:00", end: "19:00",
    breakMins: 60, graceMins: 30, days: ["Mon","Tue","Wed","Thu","Fri"],
    color: 3, status: "Active", desc: "Flexible hours",
  },
];

// Empty dashboard data structure – populated from the backend
export const EMPTY_DASHBOARD_DATA = {
  summary:        {},
  trends:         {},
  applicants:     [],
  announcements:  [],
  tasks:          [],
  events:         [],
  teams:          [],
  leaveRequests:  [],
  employeeTypes:  { onsite: 0, remote: 0, hybrid: 0 },
  performance:    [],
};

// Default ESSL machine connection state
export const DEFAULT_ESSL_STATUS = {
  connected: false,
  config: { mode: "mock", ip: "", port: 4370, machineNo: 1 },
  lastSyncAt: null,
  lastFetchCount: 0,
};
