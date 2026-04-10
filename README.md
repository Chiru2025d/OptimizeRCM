# OptimizeRCM - Full Stack Web Application

**Workforce Control & Resource Management System**

A complete full-stack web application for managing employee attendance, access control, departments, and shifts.

## 🏗 Project Structure

```
OptimizeRCM/
├── frontend/                  # React + Vite frontend
│   ├── src/
│   │   ├── main.jsx          # React entry point
│   │   ├── App.jsx           # Main application component
│   │   └── services/
│   │       └── api.js        # API client configuration
│   ├── index.html            # HTML template
│   ├── package.json
│   └── vite.config.js        # Vite configuration
├── backend/                   # Express.js API
│   ├── server.js             # Express server setup
│   ├── routes/
│   │   ├── employees.js      # Employee endpoints
│   │   ├── attendance.js     # Attendance endpoints
│   │   ├── access.js         # Access control endpoints
│   │   ├── departments.js    # Department endpoints
│   │   └── shifts.js         # Shift endpoints
│   ├── middleware/           # Custom middleware (for future use)
│   ├── models/               # Database models (for future use)
│   ├── package.json
│   └── .env.example          # Environment variables template
└── OptimizeRCM.jsx           # Original component
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm installed

### Installation

1. **Install Backend Dependencies**
```bash
cd backend
npm install
```

2. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

### Running the Application

**Terminal 1 - Start Backend Server:**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Start Frontend Development Server:**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

### Login Credentials
- **Email**: admin@optimizercm.com  
- **Password**: admin123

## 📦 Available Features

### Dashboard
- Real-time statistics
- Employee attendance overview
- Access control logs
- Department and shift management

### Employee Management
- Add/Edit/Delete employees
- Department assignment
- Shift scheduling
- Access level control

### Attendance Tracking
- Check-in/Check-out system
- Break time tracking
- Biometric terminal simulation
- Manual time entry

### Access Control
- Zone management
- Entry/Exit logging
- Security event tracking
- Authorized/Denied access monitoring

### Departments & Shifts
- Create and manage departments
- Configure work shifts
- Assign employees to shifts
- Location tracking

## 🔧 Backend API Endpoints

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Attendance
- `GET /api/attendance` - Get all attendance records
- `POST /api/attendance/checkin` - Record check-in
- `POST /api/attendance/checkout/:empId` - Record check-out

### Access Control
- `GET /api/access` - Get all access logs
- `POST /api/access` - Log access event
- `GET /api/access/zones/list` - Get zones

### Departments
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department

### Shifts
- `GET /api/shifts` - Get all shifts
- `POST /api/shifts` - Create shift
- `PUT /api/shifts/:id` - Update shift
- `DELETE /api/shifts/:id` - Delete shift

## 🎨 Technologies Used

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **CSS3** - Styling with custom design system

### Backend
- **Express.js** - Web framework
- **Node.js** - Runtime
- **CORS** - Cross-origin support
- **Dotenv** - Environment configuration

## 📝 Environment Variables

Create `.env` file in backend folder (use `.env.example` as template):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/optimize-rcm
JWT_SECRET=your_jwt_secret_key_here
FRONTEND_URL=http://localhost:5173
```

## 🔐 Future Enhancements

- [ ] MongoDB integration for data persistence
- [ ] JWT authentication
- [ ] Real biometric integration
- [ ] Advanced reporting and analytics
- [ ] Email notifications
- [ ] Mobile app version
- [ ] Real-time notifications using WebSockets
- [ ] Performance metrics dashboard

## 📱 Responsive Design

The application is fully responsive and works on:
- ✓ Desktop (1920px+)
- ✓ Tablets (768px - 1024px)
- ✓ Mobile devices (320px - 768px)

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📄 License

This project is open source and available under the MIT License.

---

**Version**: 1.0.0  
**Last Updated**: 2024
