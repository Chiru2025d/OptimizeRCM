import express from 'express';

const router = express.Router();

function nowHHMM() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
}

// Mock attendance data
let attendanceRecords = [
  { empId: 'EMP001', name: 'Arjun Sharma', checkIn: '09:02', checkOut: null, breaks: [{ s: '13:05', e: '13:35' }], status: 'Present', method: 'Fingerprint' },
  { empId: 'EMP002', name: 'Priya Nair', checkIn: '08:55', checkOut: '17:00', breaks: [{ s: '13:00', e: '13:30' }], status: 'Present', method: 'Face ID' },
  { empId: 'EMP003', name: 'Rohan Mehta', checkIn: '09:30', checkOut: null, breaks: [], status: 'Present', method: 'RFID' }
];

export function getAttendanceRecords() {
  return attendanceRecords;
}

export function upsertAttendanceRecords(records = []) {
  records.forEach((record) => {
    const existingIndex = attendanceRecords.findIndex(
      (item) => item.empId === record.empId && item.checkIn === record.checkIn,
    );

    if (existingIndex >= 0) {
      attendanceRecords[existingIndex] = {
        ...attendanceRecords[existingIndex],
        ...record,
        breaks: Array.isArray(record.breaks)
          ? record.breaks
          : attendanceRecords[existingIndex].breaks || [],
      };
    } else {
      attendanceRecords.unshift({
        ...record,
        breaks: Array.isArray(record.breaks) ? record.breaks : [],
      });
    }
  });

  return attendanceRecords;
}

// GET all attendance records
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: attendanceRecords.length,
    data: attendanceRecords
  });
});

// GET attendance by date
router.get('/date/:date', (req, res) => {
  // For demo, return all records
  res.json({
    success: true,
    date: req.params.date,
    count: attendanceRecords.length,
    data: attendanceRecords
  });
});

// POST check-in
router.post('/checkin', (req, res) => {
  const { empId, name, method } = req.body;

  if (!empId || !name) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  const active = attendanceRecords.find((r) => r.empId === empId && !r.checkOut);
  if (active) {
    return res.status(409).json({ success: false, message: 'Employee already checked in' });
  }

  const time = nowHHMM();
  const checkIn = { empId, name, checkIn: time, checkOut: null, breaks: [], status: 'Present', method: method || 'Manual' };

  attendanceRecords.push(checkIn);
  res.status(201).json({ success: true, data: checkIn, message: 'Check-in recorded' });
});

// POST check-out
router.post('/checkout/:empId', (req, res) => {
  const record = attendanceRecords.find(r => r.empId === req.params.empId && !r.checkOut);

  if (!record) {
    return res.status(404).json({ success: false, message: 'No active check-in found' });
  }

  const time = nowHHMM();
  record.checkOut = time;
  res.json({ success: true, data: record, message: 'Check-out recorded' });
});

router.post('/break-start/:empId', (req, res) => {
  const { empId } = req.params;
  const { name, method } = req.body || {};
  const time = nowHHMM();

  let record = attendanceRecords.find((r) => r.empId === empId && !r.checkOut);
  if (!record) {
    record = { empId, name: name || empId, checkIn: time, checkOut: null, breaks: [], status: 'Present', method: method || 'Biometric' };
    attendanceRecords.push(record);
  }

  const breaks = Array.isArray(record.breaks) ? record.breaks : [];
  if (breaks.some((b) => !b.e)) {
    return res.status(409).json({ success: false, message: 'Break already started' });
  }

  breaks.push({ s: time, e: null });
  record.breaks = breaks;
  res.json({ success: true, data: record, message: 'Break started' });
});

router.post('/break-end/:empId', (req, res) => {
  const { empId } = req.params;
  const record = attendanceRecords.find((r) => r.empId === empId && !r.checkOut);

  if (!record) {
    return res.status(404).json({ success: false, message: 'No active attendance record found' });
  }

  const breaks = Array.isArray(record.breaks) ? [...record.breaks] : [];
  const openIndex = breaks.findIndex((b) => !b.e);
  if (openIndex === -1) {
    return res.status(409).json({ success: false, message: 'No active break found' });
  }

  breaks[openIndex] = { ...breaks[openIndex], e: nowHHMM() };
  record.breaks = breaks;
  res.json({ success: true, data: record, message: 'Break ended' });
});

export default router;
