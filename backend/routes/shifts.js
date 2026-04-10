import express from 'express';

const router = express.Router();

let shifts = [
  { id: 'S1', name: 'Morning Shift', start: '08:00', end: '17:00', brk: 60, grace: 15, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], color: 0, status: 'Active', desc: 'Standard day shift' },
  { id: 'S2', name: 'Evening Shift', start: '14:00', end: '23:00', brk: 45, grace: 15, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], color: 1, status: 'Active', desc: 'Afternoon to night' },
  { id: 'S3', name: 'General Shift', start: '10:00', end: '19:00', brk: 60, grace: 30, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], color: 2, status: 'Active', desc: 'Flexible hours' }
];

// GET all shifts
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: shifts.length,
    data: shifts
  });
});

// GET shift by ID
router.get('/:id', (req, res) => {
  const shift = shifts.find(s => s.id === req.params.id);
  if (!shift) {
    return res.status(404).json({ success: false, message: 'Shift not found' });
  }
  res.json({ success: true, data: shift });
});

// POST create shift
router.post('/', (req, res) => {
  const { name, start, end, brk, grace, days, color, status, desc } = req.body;

  if (!name || !start || !end) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  const newShift = {
    id: `S${shifts.length + 1}`,
    name,
    start,
    end,
    brk: brk || 60,
    grace: grace || 15,
    days: days || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    color: Number.isInteger(color) ? color : shifts.length % 4,
    status: status || 'Active',
    desc
  };

  shifts.push(newShift);
  res.status(201).json({ success: true, data: newShift, message: 'Shift created' });
});

// PUT update shift
router.put('/:id', (req, res) => {
  const shift = shifts.find(s => s.id === req.params.id);
  if (!shift) {
    return res.status(404).json({ success: false, message: 'Shift not found' });
  }

  Object.assign(shift, req.body);
  res.json({ success: true, data: shift, message: 'Shift updated' });
});

// DELETE shift
router.delete('/:id', (req, res) => {
  const index = shifts.findIndex(s => s.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Shift not found' });
  }

  const deleted = shifts.splice(index, 1);
  res.json({ success: true, message: 'Shift deleted', data: deleted[0] });
});

export default router;
