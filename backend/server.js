import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import employeeRouter from './routes/employees.js';
import attendanceRouter from './routes/attendance.js';
import accessRouter from './routes/access.js';
import departmentRouter from './routes/departments.js';
import shiftRouter from './routes/shifts.js';
import dashboardRouter from './routes/dashboard.js';
import esslRouter from './routes/essl.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// API Routes
app.use('/api/employees', employeeRouter);
app.use('/api/attendance', attendanceRouter);
app.use('/api/access', accessRouter);
app.use('/api/departments', departmentRouter);
app.use('/api/shifts', shiftRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/essl', esslRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

export default app;

// Start server only for local/dev runtime.
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`);
    console.log(`✓ API available at http://localhost:${PORT}/api`);
  });
}
