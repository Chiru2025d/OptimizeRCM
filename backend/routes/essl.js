import express from 'express';
import esslClient from '../services/esslClient.js';
import { upsertAttendanceRecords } from './attendance.js';

const router = express.Router();

router.get('/status', (req, res) => {
  res.json({ success: true, data: esslClient.getStatus() });
});

router.post('/config', (req, res) => {
  esslClient.setConfig(req.body || {});
  res.json({ success: true, data: esslClient.getStatus(), message: 'ESSL configuration saved' });
});

router.post('/connect', async (req, res, next) => {
  try {
    if (req.body && Object.keys(req.body).length) {
      esslClient.setConfig(req.body);
    }

    const status = await esslClient.connect();
    res.json({ success: true, data: status, message: 'ESSL machine connected' });
  } catch (error) {
    next(error);
  }
});

router.post('/disconnect', async (req, res, next) => {
  try {
    const status = await esslClient.disconnect();
    res.json({ success: true, data: status, message: 'ESSL machine disconnected' });
  } catch (error) {
    next(error);
  }
});

router.post('/pull-logs', async (req, res, next) => {
  try {
    const logs = await esslClient.pullLogs();
    res.json({ success: true, count: logs.length, data: logs });
  } catch (error) {
    next(error);
  }
});

router.post('/sync', async (req, res, next) => {
  try {
    const result = await esslClient.syncAttendance(upsertAttendanceRecords);
    res.json({ success: true, data: result, message: 'ESSL attendance synced successfully' });
  } catch (error) {
    next(error);
  }
});

export default router;
