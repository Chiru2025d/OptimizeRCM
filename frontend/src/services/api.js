import axios from 'axios';

// Use same-origin API path so Vite proxy can forward to backend in local/tunnel mode.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Employees API
export const employeeService = {
  getAll: (params) => api.get('/employees', { params }),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
  seed: (count = 2000) => api.post('/employees/seed', { count })
};

// Attendance API
export const attendanceService = {
  getAll: () => api.get('/attendance'),
  getByDate: (date) => api.get(`/attendance/date/${date}`),
  checkIn: (data) => api.post('/attendance/checkin', data),
  checkOut: (empId) => api.post(`/attendance/checkout/${empId}`),
  breakStart: (empId, data) => api.post(`/attendance/break-start/${empId}`, data),
  breakEnd: (empId) => api.post(`/attendance/break-end/${empId}`)
};

// Access Control API
export const accessService = {
  getAll: () => api.get('/access'),
  getByStatus: (status) => api.get(`/access/status/${status}`),
  log: (data) => api.post('/access', data),
  getZones: () => api.get('/access/zones/list')
};

// Departments API
export const departmentService = {
  getAll: () => api.get('/departments'),
  getById: (id) => api.get(`/departments/${id}`),
  create: (data) => api.post('/departments', data),
  update: (id, data) => api.put(`/departments/${id}`, data),
  delete: (id) => api.delete(`/departments/${id}`)
};

// Shifts API
export const shiftService = {
  getAll: () => api.get('/shifts'),
  getById: (id) => api.get(`/shifts/${id}`),
  create: (data) => api.post('/shifts', data),
  update: (id, data) => api.put(`/shifts/${id}`, data),
  delete: (id) => api.delete(`/shifts/${id}`)
};

// Dashboard and content API
export const dashboardService = {
  getAll: () => api.get('/dashboard'),
  getTimeslotOverview: (params) => api.get('/dashboard/timeslots/overview', { params }),
  createAnnouncement: (data) => api.post('/dashboard/announcements', data),
  createTask: (data) => api.post('/dashboard/tasks', data),
  updateTask: (id, data) => api.put(`/dashboard/tasks/${id}`, data),
  createApplicant: (data) => api.post('/dashboard/applicants', data),
  updateApplicant: (id, data) => api.put(`/dashboard/applicants/${id}`, data),
  createEvent: (data) => api.post('/dashboard/events', data)
};

// ESSL machine API
export const esslService = {
  getStatus: () => api.get('/essl/status'),
  saveConfig: (data) => api.post('/essl/config', data),
  connect: (data) => api.post('/essl/connect', data),
  disconnect: () => api.post('/essl/disconnect'),
  pullLogs: () => api.post('/essl/pull-logs'),
  sync: () => api.post('/essl/sync')
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;
