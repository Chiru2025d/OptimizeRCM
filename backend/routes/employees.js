import express from 'express';

const router = express.Router();

let employees = [
  { id: 'EMP001', name: 'Arjun Sharma', ini: 'AS', av: 'av0', dept: 'Engineering', role: 'Senior Developer', shift: 'Morning Shift', status: 'Active', access: 'Level 3', join: '2022-03-15', phone: '9876543210', email: 'arjun@co.com' },
  { id: 'EMP002', name: 'Priya Nair', ini: 'PN', av: 'av1', dept: 'HR', role: 'HR Manager', shift: 'Morning Shift', status: 'Active', access: 'Level 4', join: '2021-07-20', phone: '9876543211', email: 'priya@co.com' },
  { id: 'EMP003', name: 'Rohan Mehta', ini: 'RM', av: 'av2', dept: 'Finance', role: 'Analyst', shift: 'General Shift', status: 'Active', access: 'Level 2', join: '2023-01-10', phone: '9876543212', email: 'rohan@co.com' }
];

const FIRST_NAMES = ['Arjun', 'Priya', 'Rohan', 'Sneha', 'Vikram', 'Ananya', 'Karthik', 'Meera', 'Rahul', 'Isha', 'Neha', 'Aman', 'Ritu', 'Deepak', 'Akash', 'Nikita', 'Sonal', 'Abhishek', 'Pooja', 'Nitin'];
const LAST_NAMES = ['Sharma', 'Nair', 'Mehta', 'Iyer', 'Rao', 'Pillai', 'Bose', 'Joshi', 'Kumar', 'Patel', 'Gupta', 'Singh', 'Verma', 'Das', 'Mishra', 'Chopra'];
const DEPARTMENTS = ['Engineering', 'HR', 'Finance', 'Operations', 'Security', 'Marketing', 'Sales', 'Support'];
const ROLES = ['Senior Developer', 'Developer', 'Analyst', 'HR Manager', 'Team Lead', 'Security Lead', 'QA Engineer', 'Designer', 'Operations Executive', 'DevOps Engineer'];
const SHIFTS = ['Morning Shift', 'Evening Shift', 'Night Shift', 'General Shift'];
const STATUSES = ['Active', 'On Leave', 'Inactive'];
const ACCESS_LEVELS = ['Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5'];

let employeeCounter = Math.max(
  ...employees.map((e) => Number.parseInt((e.id || '').replace('EMP', ''), 10)).filter(Number.isFinite),
  0,
);

function nextEmployeeId() {
  employeeCounter += 1;
  return `EMP${String(employeeCounter).padStart(3, '0')}`;
}

function toInitials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function generateEmployee(index) {
  const first = FIRST_NAMES[index % FIRST_NAMES.length];
  const last = LAST_NAMES[Math.floor(index / FIRST_NAMES.length) % LAST_NAMES.length];
  const name = `${first} ${last}`;
  const joinDate = new Date();
  joinDate.setDate(joinDate.getDate() - (index % 720));

  return {
    id: nextEmployeeId(),
    name,
    ini: toInitials(name),
    av: `av${index % 8}`,
    dept: DEPARTMENTS[index % DEPARTMENTS.length],
    role: ROLES[index % ROLES.length],
    shift: SHIFTS[index % SHIFTS.length],
    status: STATUSES[index % STATUSES.length],
    access: ACCESS_LEVELS[index % ACCESS_LEVELS.length],
    join: joinDate.toISOString().slice(0, 10),
    phone: `98${String(10000000 + index).slice(-8)}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}${index}@co.com`,
  };
}

router.get('/', (req, res) => {
  const { search = '', dept = 'All', status = 'All', shift = 'All', page, limit, sortBy = 'name', sortOrder = 'asc' } = req.query;

  let filtered = employees.filter((employee) => {
    const matchesSearch =
      !search ||
      employee.name.toLowerCase().includes(String(search).toLowerCase()) ||
      employee.id.toLowerCase().includes(String(search).toLowerCase()) ||
      employee.email.toLowerCase().includes(String(search).toLowerCase());

    const matchesDept = dept === 'All' || employee.dept === dept;
    const matchesStatus = status === 'All' || employee.status === status;
    const matchesShift = shift === 'All' || employee.shift === shift;

    return matchesSearch && matchesDept && matchesStatus && matchesShift;
  });

  filtered = filtered.sort((a, b) => {
    const direction = sortOrder === 'desc' ? -1 : 1;
    const left = String(a[sortBy] ?? '').toLowerCase();
    const right = String(b[sortBy] ?? '').toLowerCase();
    if (left < right) return -1 * direction;
    if (left > right) return 1 * direction;
    return 0;
  });

  const total = filtered.length;
  const hasPagination = Number.isFinite(Number(page)) || Number.isFinite(Number(limit));

  if (hasPagination) {
    const safePage = Math.max(Number.parseInt(page, 10) || 1, 1);
    const safeLimit = Math.min(Math.max(Number.parseInt(limit, 10) || 50, 1), 5000);
    const start = (safePage - 1) * safeLimit;
    const end = start + safeLimit;

    return res.json({
      success: true,
      count: filtered.slice(start, end).length,
      total,
      pagination: {
        page: safePage,
        limit: safeLimit,
        totalPages: Math.max(Math.ceil(total / safeLimit), 1),
      },
      data: filtered.slice(start, end),
    });
  }

  res.json({
    success: true,
    count: total,
    total,
    data: filtered,
  });
});

router.post('/seed', (req, res) => {
  const requestedCount = Number.parseInt(req.body?.count, 10);
  const count = Number.isFinite(requestedCount) ? Math.min(Math.max(requestedCount, 1), 10000) : 2000;

  const generated = [];
  for (let i = 0; i < count; i += 1) {
    generated.push(generateEmployee(i));
  }

  employees = [...employees, ...generated];

  res.status(201).json({
    success: true,
    message: `Seeded ${generated.length} employees`,
    count: generated.length,
    totalEmployees: employees.length,
  });
});

router.get('/:id', (req, res) => {
  const employee = employees.find(e => e.id === req.params.id);
  if (!employee) {
    return res.status(404).json({ success: false, message: 'Employee not found' });
  }
  res.json({ success: true, data: employee });
});

router.post('/', (req, res) => {
  const { name, dept, role, shift, status, access, phone, email, ini, av } = req.body;

  if (!name || !role || !email) {
    return res.status(400).json({ success: false, message: 'Required fields missing' });
  }

  const newEmployee = {
    id: nextEmployeeId(),
    name,
    ini: ini || name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
    av: av || `av${employees.length % 8}`,
    dept,
    role,
    shift,
    status,
    access,
    phone,
    email,
    join: new Date().toISOString().split('T')[0]
  };

  employees.push(newEmployee);
  res.status(201).json({ success: true, data: newEmployee, message: 'Employee created successfully' });
});

router.put('/:id', (req, res) => {
  const employee = employees.find(e => e.id === req.params.id);
  if (!employee) {
    return res.status(404).json({ success: false, message: 'Employee not found' });
  }

  Object.assign(employee, req.body);
  res.json({ success: true, data: employee, message: 'Employee updated successfully' });
});

router.delete('/:id', (req, res) => {
  const index = employees.findIndex(e => e.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Employee not found' });
  }

  const deleted = employees.splice(index, 1);
  res.json({ success: true, message: 'Employee deleted successfully', data: deleted[0] });
});

export default router;
