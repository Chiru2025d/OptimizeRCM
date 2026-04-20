// ─────────────────────────────────────────────────────────────
// constants.js
// Static look-up data used across the whole app.
// ─────────────────────────────────────────────────────────────

// Avatar colour classes – cycles through when assigning new employees
export const AVATAR_COLORS = [
  "avatar-color-0",
  "avatar-color-1",
  "avatar-color-2",
  "avatar-color-3",
  "avatar-color-4",
  "avatar-color-5",
  "avatar-color-6",
  "avatar-color-7",
];

// Days of the week – used by shift configuration
export const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Access level options for employees
export const ACCESS_LEVELS = ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5"];

// Department card colour themes (background + text colour pairs)
export const DEPT_COLORS = [
  { bg: "#ede9fe", tx: "#7c3aed" },
  { bg: "#ecfdf5", tx: "#059669" },
  { bg: "#eff6ff", tx: "#2563eb" },
  { bg: "#fff7ed", tx: "#ea580c" },
  { bg: "#fdf4ff", tx: "#9333ea" },
  { bg: "#fef2f2", tx: "#dc2626" },
];

// Shift card colour themes
export const SHIFT_COLORS = [
  { bg: "#ede9fe", tx: "#7c3aed" },
  { bg: "#ecfdf5", tx: "#059669" },
  { bg: "#fff7ed", tx: "#ea580c" },
  { bg: "#eff6ff", tx: "#2563eb" },
];

// Gradient backgrounds used for decorative avatars / event tiles
export const GRADIENTS = [
  "linear-gradient(135deg,#7c3aed,#2563eb)",
  "linear-gradient(135deg,#059669,#14b8a6)",
  "linear-gradient(135deg,#ea580c,#f59e0b)",
  "linear-gradient(135deg,#dc2626,#fb7185)",
  "linear-gradient(135deg,#0f172a,#334155)",
];

// ─── Sidebar Navigation ───────────────────────────────────────
// Each entry defines a route section, unique id, display label, and icon.
export const NAV_ITEMS = [
  { section: "MAIN",      id: "dashboard",     label: "Dashboard",       icon: "◫" },

  { section: "EMPLOYEE",  id: "employees",     label: "Employees",       icon: "◌" },
  { section: "EMPLOYEE",  id: "attendance",    label: "Attendance",      icon: "◷" },
  { section: "EMPLOYEE",  id: "departments",   label: "Departments",     icon: "◧" },
  { section: "EMPLOYEE",  id: "shifts",        label: "Shifts",          icon: "◴" },
  { section: "EMPLOYEE",  id: "recruitment",   label: "Recruitment",     icon: "◎" },

  { section: "WORKFLOW",  id: "tasks",         label: "Task Management", icon: "✓" },
  { section: "WORKFLOW",  id: "schedule",      label: "Schedule",        icon: "☷" },
  { section: "WORKFLOW",  id: "announcements", label: "Announcements",   icon: "✉" },

  { section: "SECURITY",  id: "access",        label: "Access Control",  icon: "⌘", showBadge: true },
  { section: "INSIGHTS",  id: "reports",       label: "Reports",         icon: "◭" },
  { section: "SYSTEM",    id: "settings",      label: "Settings",        icon: "⚙" },
];

// Unique section labels, in display order
export const NAV_SECTIONS = [...new Set(NAV_ITEMS.map((n) => n.section))];

// Page title map – used in the topbar breadcrumb and page header
export const PAGE_TITLES = {
  dashboard:     "Dashboard",
  employees:     "Employee Management",
  attendance:    "Attendance Management",
  departments:   "Department Management",
  shifts:        "Shift Management",
  recruitment:   "Recruitment",
  tasks:         "Task Management",
  schedule:      "Schedule",
  announcements: "Announcements",
  access:        "Access Control",
  reports:       "Reports & Analytics",
  settings:      "Attendance Settings",
};

// ─── Access Control Zones ─────────────────────────────────────
// Static list of physical security zones in the building
export const ACCESS_ZONES = [
  { id: "Z1", name: "Main Entrance",   status: "Active",        cameras: 4, authorizedCount: 8,  icon: "🚪" },
  { id: "Z2", name: "Server Room",     status: "High Security", cameras: 6, authorizedCount: 3,  icon: "🖥️" },
  { id: "Z3", name: "Finance Vault",   status: "High Security", cameras: 4, authorizedCount: 2,  icon: "🏦" },
  { id: "Z4", name: "HR Office",       status: "Active",        cameras: 2, authorizedCount: 5,  icon: "💼" },
  { id: "Z5", name: "Engineering Lab", status: "Active",        cameras: 3, authorizedCount: 6,  icon: "⚙️" },
  { id: "Z6", name: "Operations Hub",  status: "Active",        cameras: 2, authorizedCount: 7,  icon: "📋" },
];

// Weekly attendance trend data for the Reports chart
export const WEEKLY_TREND = [
  { day: "Mon", present: 6, absent: 1, late: 1 },
  { day: "Tue", present: 7, absent: 1, late: 0 },
  { day: "Wed", present: 5, absent: 2, late: 1 },
  { day: "Thu", present: 7, absent: 0, late: 1 },
  { day: "Fri", present: 6, absent: 1, late: 1 },
  { day: "Sat", present: 3, absent: 4, late: 1 },
  { day: "Sun", present: 0, absent: 8, late: 0 },
];
