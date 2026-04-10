import express from 'express';
import { getAttendanceRecords } from './attendance.js';

const router = express.Router();

function parseTimeToMin(time) {
  if (!time || typeof time !== 'string') return null;
  const match = time.match(/^(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const h = Number.parseInt(match[1], 10);
  const m = Number.parseInt(match[2], 10);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
  return h * 60 + m;
}

function toHm(mins) {
  const safe = Math.max(0, Number.isFinite(mins) ? mins : 0);
  return `${Math.floor(safe / 60)}h ${safe % 60}m`;
}

let announcements = [
  {
    id: 1,
    title: 'Quarterly Town Hall',
    message: 'All hands company update at 4:00 PM in the main hall.',
    audience: 'All Employees',
    priority: 'High',
    createdAt: '2026-04-08',
  },
  {
    id: 2,
    title: 'Security Training',
    message: 'Mandatory refresher for engineering and security teams.',
    audience: 'Engineering',
    priority: 'Medium',
    createdAt: '2026-04-09',
  },
];

let applicants = [
  { id: 1, name: 'Sophia Hall', role: 'Front-End Developer', status: 'Pending', stage: 'Screening', date: '2026-04-11' },
  { id: 2, name: 'Emma Smith', role: 'Back-End Developer', status: 'Approved', stage: 'Offer', date: '2026-04-12' },
  { id: 3, name: 'Olivia Clark', role: 'UI/UX Designer', status: 'Rejected', stage: 'Review', date: '2026-04-13' },
  { id: 4, name: 'Ava Lewis', role: 'Web Designer', status: 'Pending', stage: 'Interview', date: '2026-04-14' },
];

let tasks = [
  { id: 1, title: 'Prepare monthly financial report', category: 'Finance', time: '04:25 PM', assignee: 'Meera Joshi', status: 'In Progress' },
  { id: 2, title: 'Develop new hiring strategy', category: 'HR', time: '02:10 PM', assignee: 'Priya Nair', status: 'Pending' },
  { id: 3, title: 'Audit access control exceptions', category: 'Security', time: '11:00 AM', assignee: 'Karthik Bose', status: 'Completed' },
];

let events = [
  { id: 1, title: 'Team Stand Up', channel: 'Google Meet', team: 'Marketing', time: '06:00 - 07:00', date: '2026-04-11' },
  { id: 2, title: 'All Hands Meeting', channel: 'Conference Hall', team: 'Management', time: '04:00 - 05:00', date: '2026-04-12' },
  { id: 3, title: 'Sprint Planning', channel: 'Google Meet', team: 'Engineering', time: '10:30 - 12:00', date: '2026-04-13' },
];

const teams = [
  { id: 1, name: 'Marketing', members: 3, accent: '#f97316' },
  { id: 2, name: 'Development', members: 40, accent: '#2563eb' },
  { id: 3, name: 'Designing Team', members: 3, accent: '#7c3aed' },
  { id: 4, name: 'Management', members: 2, accent: '#059669' },
  { id: 5, name: 'Finance', members: 12, accent: '#dc2626' },
];

const leaveRequests = [
  { id: 1, name: 'Alexander Brown', role: 'Mobile App Developer', days: '4 Days', date: '27 Jul 2026', status: 'Approved' },
  { id: 2, name: 'Benjamin Martinez', role: 'Full-Stack Developer', days: '1st Half Day', date: '03 Jul 2026', status: 'Approved' },
  { id: 3, name: 'Bradley Greer', role: 'UI/UX Designer', days: '2nd Half Day', date: '05 Jun 2026', status: 'Rejected' },
  { id: 4, name: 'Charde Marshall', role: 'Mobile App Developer', days: '4 Days', date: '27 Jul 2026', status: 'Pending' },
];

router.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      summary: {
        totalEmployees: 1206,
        newEmployees: 218,
        onLeave: 126,
        applicants: applicants.length,
        overTime: 1017,
      },
      trends: {
        monthlyEmployees: [120, 180, 160, 210, 225, 240, 280, 300, 320],
        monthlyAttendance: [92, 94, 91, 95, 96, 94, 97, 95, 96, 97, 98, 96],
        payroll: [15, 8, 20, 11, 28, 18],
        payrollLabels: ['Salary', 'Bonus', 'Commission', 'Overtime', 'Reimbursement', 'Benefits'],
      },
      applicants,
      announcements,
      tasks,
      events,
      teams,
      leaveRequests,
      employeeTypes: { onsite: 800, remote: 105, hybrid: 301 },
      performance: [
        { id: 1, name: 'Olivia Clark', role: 'UI/UX Designer', score: 91 },
        { id: 2, name: 'Michael Davis', role: 'Full-Stack Developer', score: 88 },
        { id: 3, name: 'David Wilson', role: 'Back-End Developer', score: 84 },
      ],
    },
  });
});

router.get('/timeslots/overview', (req, res) => {
  const shiftStart = String(req.query.shiftStart || '09:00');
  const targetHours = Math.max(Number.parseInt(req.query.targetHours, 10) || 8, 1);
  const targetMin = targetHours * 60;
  const shiftStartMin = parseTimeToMin(shiftStart) ?? parseTimeToMin('09:00');
  const rows = getAttendanceRecords();

  let present = 0;
  let late = 0;
  let overtime = 0;
  let undertime = 0;
  let netTotal = 0;

  rows.forEach((record) => {
    if (record.status !== 'Present') return;
    present += 1;

    const inMin = parseTimeToMin(record.checkIn);
    const outMin = parseTimeToMin(record.checkOut) ?? parseTimeToMin(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }));
    if (inMin === null || outMin === null) return;

    const gross = Math.max(outMin - inMin, 0);
    const breakMin = (record.breaks || []).reduce((sum, item) => {
      const s = parseTimeToMin(item.s);
      const e = parseTimeToMin(item.e);
      if (s === null || e === null || e < s) return sum;
      return sum + (e - s);
    }, 0);

    const net = Math.max(gross - breakMin, 0);
    netTotal += net;

    if (shiftStartMin !== null && inMin - shiftStartMin > 0) late += 1;
    if (net - targetMin > 30) overtime += 1;
    if (targetMin - net > 30) undertime += 1;
  });

  res.json({
    success: true,
    data: {
      totalRecords: rows.length,
      present,
      late,
      overtime,
      undertime,
      avgNetHours: present ? toHm(Math.round(netTotal / present)) : '0h 0m',
      totalNetHours: toHm(netTotal),
      targetHours,
      shiftStart,
    },
  });
});

router.post('/announcements', (req, res) => {
  const { title, message, audience, priority } = req.body;
  if (!title || !message) {
    return res.status(400).json({ success: false, message: 'Title and message are required' });
  }

  const announcement = {
    id: announcements.length + 1,
    title,
    message,
    audience: audience || 'All Employees',
    priority: priority || 'Medium',
    createdAt: new Date().toISOString().slice(0, 10),
  };

  announcements = [announcement, ...announcements];
  res.status(201).json({ success: true, data: announcement });
});

router.post('/tasks', (req, res) => {
  const { title, category, assignee, status } = req.body;
  if (!title) {
    return res.status(400).json({ success: false, message: 'Task title is required' });
  }

  const task = {
    id: tasks.length + 1,
    title,
    category: category || 'Operations',
    assignee: assignee || 'Unassigned',
    status: status || 'Pending',
    time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
  };

  tasks = [task, ...tasks];
  res.status(201).json({ success: true, data: task });
});

router.put('/tasks/:id', (req, res) => {
  const task = tasks.find((item) => item.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found' });
  }

  Object.assign(task, req.body);
  res.json({ success: true, data: task });
});

router.post('/applicants', (req, res) => {
  const { name, role, status, stage, date } = req.body;
  if (!name || !role) {
    return res.status(400).json({ success: false, message: 'Applicant name and role are required' });
  }

  const applicant = {
    id: applicants.length + 1,
    name,
    role,
    status: status || 'Pending',
    stage: stage || 'Screening',
    date: date || new Date().toISOString().slice(0, 10),
  };

  applicants = [applicant, ...applicants];
  res.status(201).json({ success: true, data: applicant });
});

router.put('/applicants/:id', (req, res) => {
  const applicant = applicants.find((item) => item.id === Number(req.params.id));
  if (!applicant) {
    return res.status(404).json({ success: false, message: 'Applicant not found' });
  }

  Object.assign(applicant, req.body);
  res.json({ success: true, data: applicant });
});

router.post('/events', (req, res) => {
  const { title, channel, team, time, date } = req.body;
  if (!title || !time || !date) {
    return res.status(400).json({ success: false, message: 'Event title, time, and date are required' });
  }

  const event = {
    id: events.length + 1,
    title,
    channel: channel || 'Google Meet',
    team: team || 'Operations',
    time,
    date,
  };

  events = [event, ...events];
  res.status(201).json({ success: true, data: event });
});

export default router;
