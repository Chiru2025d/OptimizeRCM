import { useState, useEffect, useCallback } from "react";
import "./styles/global.css";

import {
  employeeService,
  attendanceService,
  accessService,
  departmentService,
  shiftService,
  dashboardService,
  esslService,
  healthCheck,
} from "./services/api";

import {
  SEED_EMPLOYEES,
  SEED_ATTENDANCE,
  SEED_ACCESS_LOGS,
  SEED_DEPARTMENTS,
  SEED_SHIFTS,
  EMPTY_DASHBOARD_DATA,
  DEFAULT_ESSL_STATUS,
} from "./data/seedData";
import { NAV_ITEMS, PAGE_TITLES, AVATAR_COLORS } from "./data/constants";

import { getInitials } from "./utils/timeHelpers";

import Toast from "./components/Toast";

import Login from "./pages/Login";
import DashboardPage from "./pages/DashboardPage";
import EmployeePage from "./pages/EmployeePage";
import AttendancePage from "./pages/AttendancePage";
import AccessPage from "./pages/AccessPage";
import DepartmentsPage from "./pages/DepartmentsPage";
import ShiftsPage from "./pages/ShiftsPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import AnnouncementPage from "./pages/AnnouncementPage";
import RecruitmentPage from "./pages/RecruitmentPage";
import SchedulePage from "./pages/SchedulePage";
import TaskPage from "./pages/TaskPage";

let toastIdCounter = 1;
function makeToast(message, type = "success") {
  return { id: toastIdCounter++, message, type };
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const [currentPage, setCurrentPage] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [dashboardMenuOpen, setDashboardMenuOpen] = useState(true);
  const [globalSearch, setGlobalSearch] = useState("");

  const [clock, setClock] = useState(new Date());
  useEffect(() => {
    const tick = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(tick);
  }, []);

  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "success") => {
    const toast = makeToast(message, type);
    setToasts((prev) => [...prev, toast]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== toast.id)), 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const [employees, setEmployees] = useState(SEED_EMPLOYEES);
  const [attendance, setAttendance] = useState(SEED_ATTENDANCE);
  const [accessLogs, setAccessLogs] = useState(SEED_ACCESS_LOGS);
  const [departments, setDepartments] = useState(SEED_DEPARTMENTS);
  const [shifts, setShifts] = useState(SEED_SHIFTS);
  const [dashboardData, setDashboardData] = useState(EMPTY_DASHBOARD_DATA);
  const [esslStatus, setEsslStatus] = useState(DEFAULT_ESSL_STATUS);
  const [backendOnline, setBackendOnline] = useState(false);

  useEffect(() => {
    async function loadAll() {
      try {
        await healthCheck();
        setBackendOnline(true);
        const [empRes, attRes, accRes, deptRes, shiftRes, dashRes, esslRes] = await Promise.allSettled([
          employeeService.getAll(),
          attendanceService.getAll(),
          accessService.getAll(),
          departmentService.getAll(),
          shiftService.getAll(),
          dashboardService.getAll(),
          esslService.getStatus(),
        ]);

        if (empRes.status === "fulfilled" && empRes.value.data?.data?.length) setEmployees(empRes.value.data.data);
        if (attRes.status === "fulfilled" && attRes.value.data?.data?.length) setAttendance(attRes.value.data.data);
        if (accRes.status === "fulfilled" && accRes.value.data?.data?.length) setAccessLogs(accRes.value.data.data);
        if (deptRes.status === "fulfilled" && deptRes.value.data?.data?.length) setDepartments(deptRes.value.data.data);
        if (shiftRes.status === "fulfilled" && shiftRes.value.data?.data?.length) setShifts(shiftRes.value.data.data);
        if (dashRes.status === "fulfilled" && dashRes.value.data?.data) setDashboardData(dashRes.value.data.data);
        if (esslRes.status === "fulfilled" && esslRes.value.data?.data) setEsslStatus(esslRes.value.data.data);
      } catch {
        setBackendOnline(false);
        showToast("Backend offline - showing demo data", "warning");
      }
    }
    loadAll();
  }, [showToast]);

  async function onAddEmployee(formData) {
    const avatarIndex = employees.length % AVATAR_COLORS.length;
    const payload = {
      ...formData,
      ini: getInitials(formData.name),
      av: `avatar-color-${avatarIndex}`,
    };
    if (backendOnline) {
      const res = await employeeService.create(payload);
      setEmployees((prev) => [...prev, res.data.data]);
    } else {
      setEmployees((prev) => [...prev, { id: `EMP${Date.now()}`, ...payload }]);
    }
  }

  async function onUpdateEmployee(id, formData) {
    if (backendOnline) {
      const res = await employeeService.update(id, formData);
      setEmployees((prev) => prev.map((e) => (e.id === id ? res.data.data : e)));
    } else {
      setEmployees((prev) => prev.map((e) => (e.id === id ? { ...e, ...formData } : e)));
    }
  }

  async function onDeleteEmployee(id) {
    if (backendOnline) await employeeService.delete(id);
    setEmployees((prev) => prev.filter((e) => e.id !== id));
  }

  async function onAddDepartment(formData) {
    if (backendOnline) {
      const res = await departmentService.create(formData);
      setDepartments((prev) => [...prev, res.data.data]);
    } else {
      setDepartments((prev) => [...prev, { id: `DEPT${Date.now()}`, ...formData }]);
    }
  }

  async function onUpdateDepartment(id, formData) {
    if (backendOnline) {
      const res = await departmentService.update(id, formData);
      setDepartments((prev) => prev.map((d) => (d.id === id ? res.data.data : d)));
    } else {
      setDepartments((prev) => prev.map((d) => (d.id === id ? { ...d, ...formData } : d)));
    }
  }

  async function onDeleteDepartment(id) {
    if (backendOnline) await departmentService.delete(id);
    setDepartments((prev) => prev.filter((d) => d.id !== id));
  }

  async function onAddShift(formData) {
    if (backendOnline) {
      const res = await shiftService.create(formData);
      setShifts((prev) => [...prev, res.data.data]);
    } else {
      setShifts((prev) => [...prev, { id: `SH${Date.now()}`, ...formData }]);
    }
  }

  async function onUpdateShift(id, formData) {
    if (backendOnline) {
      const res = await shiftService.update(id, formData);
      setShifts((prev) => prev.map((s) => (s.id === id ? res.data.data : s)));
    } else {
      setShifts((prev) => prev.map((s) => (s.id === id ? { ...s, ...formData } : s)));
    }
  }

  async function onDeleteShift(id) {
    if (backendOnline) await shiftService.delete(id);
    setShifts((prev) => prev.filter((s) => s.id !== id));
  }

  async function onAddLog(logData) {
    if (backendOnline) {
      const res = await accessService.log(logData);
      setAccessLogs((prev) => [res.data.data, ...prev]);
    } else {
      setAccessLogs((prev) => [{ ...logData, id: `AC${Date.now()}` }, ...prev]);
    }
  }

  async function onBiometricPunch({ empId, empName, mode, time }) {
    const now = time || new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    if (backendOnline) {
      if (mode === "Check In") {
        await attendanceService.checkIn({ empId, name: empName, method: "Biometric", checkIn: now });
      } else if (mode === "Check Out") {
        await attendanceService.checkOut(empId);
      } else if (mode === "Break Start") {
        await attendanceService.breakStart(empId, { start: now });
      } else if (mode === "Break End") {
        await attendanceService.breakEnd(empId);
      }
      const res = await attendanceService.getAll();
      if (res.data?.data?.length) setAttendance(res.data.data);
    } else {
      setAttendance((prev) => {
        const existing = prev.find((a) => a.empId === empId);
        if (mode === "Check In") {
          if (existing) return prev.map((a) => (a.empId === empId ? { ...a, checkIn: now, status: "Present" } : a));
          return [...prev, { empId, name: empName, checkIn: now, status: "Present", method: "Biometric", breaks: [] }];
        }
        if (mode === "Check Out" && existing) {
          return prev.map((a) => (a.empId === empId ? { ...a, checkOut: now } : a));
        }
        return prev;
      });
    }
  }

  async function onSaveEsslConfig(config) {
    if (backendOnline) await esslService.saveConfig(config);
  }

  async function onConnectEssl(config) {
    if (!backendOnline) {
      setEsslStatus((prev) => ({ ...prev, connected: true }));
      return;
    }
    const res = await esslService.connect(config);
    setEsslStatus((prev) => ({ ...prev, connected: true, ...res.data?.data }));
  }

  async function onDisconnectEssl() {
    if (backendOnline) await esslService.disconnect();
    setEsslStatus((prev) => ({ ...prev, connected: false }));
  }

  async function onPullEsslLogs() {
    if (!backendOnline) {
      setEsslStatus((prev) => ({ ...prev, lastSync: new Date().toLocaleTimeString(), recordsPulled: 0 }));
      return;
    }
    const res = await esslService.pullLogs();
    const pulled = res.data?.data;
    if (pulled?.attendance?.length) setAttendance(pulled.attendance);
    setEsslStatus((prev) => ({ ...prev, lastSync: new Date().toLocaleTimeString(), recordsPulled: pulled?.count }));
  }

  async function onSyncEssl() {
    if (backendOnline) await esslService.sync();
    setEsslStatus((prev) => ({ ...prev, lastSync: new Date().toLocaleTimeString() }));
  }

  async function onSeedEmployees() {
    if (backendOnline) {
      await employeeService.seed(8);
      const res = await employeeService.getAll();
      if (res.data?.data?.length) setEmployees(res.data.data);
    } else {
      setEmployees(SEED_EMPLOYEES);
    }
    showToast("Demo employees loaded!");
  }

  if (!loggedIn) {
    return (
      <>
        <Toast toasts={toasts} removeToast={removeToast} />
        <Login onLogin={() => setLoggedIn(true)} />
      </>
    );
  }

  const pageTitle = PAGE_TITLES[currentPage] || "Dashboard";
  const featuredMenuIds = ["dashboard", "employees", "attendance", "recruitment", "tasks", "reports"];
  const featuredMenuItems = featuredMenuIds
    .map((id) => NAV_ITEMS.find((item) => item.id === id))
    .filter(Boolean);
  const appMenuItems = NAV_ITEMS.filter((item) => !featuredMenuIds.includes(item.id));
  const dashboardMenuActive = featuredMenuIds.includes(currentPage);

  function navigateTo(pageId) {
    setCurrentPage(pageId);
    setGlobalSearch("");
  }

  return (
    <>
      <Toast toasts={toasts} removeToast={removeToast} />

      <div className="app-layout">
        <aside className={`sidebar ${sidebarCollapsed ? "collapsed" : ""}`}>
          <div className="sidebar-header">
            <div className="logo-icon" aria-hidden="true">
              <span className="logo-icon-slice logo-icon-slice-1" />
              <span className="logo-icon-slice logo-icon-slice-2" />
              <span className="logo-icon-slice logo-icon-slice-3" />
              <span className="logo-icon-slice logo-icon-slice-4" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <div className="logo-name">OptimizeRCM</div>
                <div className="logo-tagline">HR & Attendance</div>
              </div>
            )}
            <button
              className="btn btn-icon-only btn-small"
              style={{ marginLeft: "auto" }}
              onClick={() => setSidebarCollapsed((c) => !c)}
              title={sidebarCollapsed ? "Expand" : "Collapse"}
            >
              {sidebarCollapsed ? "→" : "←"}
            </button>
          </div>

          <nav className="nav-list">
            <div className={`sidebar-primary-group ${dashboardMenuActive ? "active" : ""}`}>
              <button
                className={`sidebar-primary-button ${dashboardMenuActive ? "active" : ""}`}
                onClick={() => {
                  setDashboardMenuOpen((open) => !open);
                  navigateTo("dashboard");
                }}
                title={sidebarCollapsed ? "Dashboard" : ""}
              >
                <span className="nav-item-icon">◫</span>
                {!sidebarCollapsed && <span className="nav-item-text">Dashboard</span>}
                {!sidebarCollapsed && <span className={`sidebar-primary-chevron ${dashboardMenuOpen ? "open" : ""}`}>⌄</span>}
              </button>

              {!sidebarCollapsed && dashboardMenuOpen && (
                <div className="sidebar-submenu">
                  {featuredMenuItems.map((item) => (
                    <button
                      key={item.id}
                      className={`sidebar-submenu-item ${currentPage === item.id ? "active" : ""}`}
                      onClick={() => navigateTo(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {!sidebarCollapsed && <div className="nav-section-title sidebar-section-spacer">Apps & Pages</div>}

            <div className="sidebar-app-list">
              {appMenuItems.map((item) => (
                <button
                  key={item.id}
                  className={`sidebar-app-item ${currentPage === item.id ? "active" : ""}`}
                  onClick={() => navigateTo(item.id)}
                  title={sidebarCollapsed ? item.label : ""}
                >
                  <span className="sidebar-app-icon">{item.icon}</span>
                  {!sidebarCollapsed && <span className="nav-item-text">{item.label}</span>}
                  {!sidebarCollapsed && item.showBadge && <span className="nav-badge">5</span>}
                  {!sidebarCollapsed && <span className="sidebar-app-arrow">›</span>}
                </button>
              ))}
            </div>
          </nav>

          <div className="sidebar-footer">
            <button className="sidebar-support-card" title={sidebarCollapsed ? "Help and Support" : ""}>
              <span className="sidebar-support-icon">?</span>
              {!sidebarCollapsed && <span>Help and Support</span>}
            </button>

            <button
              className="sidebar-utility-button"
              onClick={() => setLoggedIn(false)}
              title={sidebarCollapsed ? "Logout" : ""}
            >
              <span className="nav-item-icon">↩</span>
              {!sidebarCollapsed && <span className="nav-item-text">Logout</span>}
            </button>
          </div>
        </aside>

        <div className="main-content">
          <div className="topbar">
            <div className="breadcrumb">
              <span>{pageTitle}</span>
            </div>
            <div className="topbar-right">
              <div className="search-box">
                <span style={{ color: "var(--color-text-muted)", fontSize: 14 }}>🔍</span>
                <input placeholder="Search..." value={globalSearch} onChange={(e) => setGlobalSearch(e.target.value)} />
              </div>

              <div className="live-clock">
                {clock.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </div>

              <span
                title={backendOnline ? "Backend connected" : "Offline - demo mode"}
                style={{ width: 8, height: 8, borderRadius: 99, background: backendOnline ? "var(--color-success)" : "#f97316", display: "inline-block" }}
              />
            </div>
          </div>

          <div className="page-container">
            {currentPage === "dashboard" && <DashboardPage employees={employees} attendance={attendance} accessLogs={accessLogs} dashboardData={dashboardData} navigateTo={setCurrentPage} />}
            {currentPage === "employees" && <EmployeePage employees={employees} departments={departments} shifts={shifts} showToast={showToast} onAddEmployee={onAddEmployee} onUpdateEmployee={onUpdateEmployee} onDeleteEmployee={onDeleteEmployee} globalSearch={globalSearch} />}
            {currentPage === "attendance" && <AttendancePage employees={employees} attendance={attendance} showToast={showToast} onBiometricPunch={onBiometricPunch} globalSearch={globalSearch} />}
            {currentPage === "access" && <AccessPage accessLogs={accessLogs} setAccessLogs={setAccessLogs} showToast={showToast} onAddLog={onAddLog} globalSearch={globalSearch} />}
            {currentPage === "departments" && <DepartmentsPage departments={departments} employees={employees} showToast={showToast} onAddDepartment={onAddDepartment} onUpdateDepartment={onUpdateDepartment} onDeleteDepartment={onDeleteDepartment} />}
            {currentPage === "shifts" && <ShiftsPage shifts={shifts} employees={employees} showToast={showToast} onAddShift={onAddShift} onUpdateShift={onUpdateShift} onDeleteShift={onDeleteShift} />}
            {currentPage === "reports" && <ReportsPage employees={employees} attendance={attendance} shifts={shifts} showToast={showToast} />}
            {currentPage === "settings" && <SettingsPage showToast={showToast} esslStatus={esslStatus} onSaveEsslConfig={onSaveEsslConfig} onConnectEssl={onConnectEssl} onDisconnectEssl={onDisconnectEssl} onPullEsslLogs={onPullEsslLogs} onSyncEssl={onSyncEssl} onSeedEmployees={onSeedEmployees} />}
            {currentPage === "announcements" && <AnnouncementPage showToast={showToast} />}
            {currentPage === "recruitment" && <RecruitmentPage showToast={showToast} />}
            {currentPage === "schedule" && <SchedulePage showToast={showToast} />}
            {currentPage === "tasks" && <TaskPage showToast={showToast} />}
          </div>
        </div>
      </div>
    </>
  );
}
