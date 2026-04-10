import express from 'express';

const router = express.Router();

// Mock access logs
let accessLogs = [
  { id: 1, emp: 'Arjun Sharma', zone: 'Server Room', time: '09:05', action: 'Entry', status: 'Granted' },
  { id: 2, emp: 'Unknown', zone: 'Finance Vault', time: '09:12', action: 'Entry', status: 'Denied' }
];

// GET all access logs
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: accessLogs.length,
    data: accessLogs
  });
});

// GET access logs by status
router.get('/status/:status', (req, res) => {
  const filtered = accessLogs.filter(log => log.status === req.params.status);
  res.json({
    success: true,
    status: req.params.status,
    count: filtered.length,
    data: filtered
  });
});

// POST new access log
router.post('/', (req, res) => {
  const { emp, zone, action, status } = req.body;

  if (!emp || !zone) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  const newLog = {
    id: accessLogs.length + 1,
    emp,
    zone,
    action: action || 'Entry',
    time,
    status: status || 'Granted'
  };

  accessLogs.push(newLog);
  res.status(201).json({ success: true, data: newLog, message: 'Access event logged' });
});

// GET zones
router.get('/zones/list', (req, res) => {
  const zones = [
    { id: 'Z1', name: 'Main Entrance', status: 'Active', cameras: 4 },
    { id: 'Z2', name: 'Server Room', status: 'High Security', cameras: 6 },
    { id: 'Z3', name: 'Finance Vault', status: 'High Security', cameras: 4 }
  ];
  res.json({ success: true, data: zones });
});

export default router;
