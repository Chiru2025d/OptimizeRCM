# OptimizeRCM - Getting Started Guide

## 🚀 Installation (Windows)

1. **Open Command Prompt in the OptimizeRCM folder**

2. **Run the setup script:**
   ```
   setup.bat
   ```
   This will automatically install all dependencies.

3. **After setup completes, open 2 separate terminals:**

### Terminal 1 - Start Backend API Server
```bash
cd backend
npm run dev
```
You should see: `✓ Server running on http://localhost:5000`

### Terminal 2 - Start Frontend Dev Server
```bash
cd frontend
npm run dev
```
You should see: `Local: http://localhost:5173`

## 🌐 Access the Application

Open your browser and go to: **http://localhost:5173**

## 🔑 Login

Use these demo credentials:
- **Email**: admin@optimizercm.com
- **Password**: admin123

## 📊 What You Can Do

Once logged in, you can:

✅ **Dashboard**
- View real-time attendance statistics
- Monitor access control events
- See employee overview

✅ **Employee Management**
- View all employees
- Add new employees
- Edit employee details
- Manage shifts and departments

✅ **Attendance Tracking**
- Check-in employees
- Check-out employees
- View attendance records

✅ **Access Control**
- Log access events
- View security events
- Monitor zone entries

✅ **Settings**
- Configure biometric settings
- Set work hour rules
- Manage notifications

## 🛠 Troubleshooting

### Port already in use?
- Backend uses port 5000
- Frontend uses port 5173
- If ports are in use, close other applications

### Dependencies not installing?
```bash
# For backend
cd backend
npm install --no-save

# For frontend
cd frontend
npm install --no-save
```

### CORS errors?
The frontend is configured to proxy API calls to the backend automatically.

## 📝 Project Files

- **Frontend** - `/frontend/src/App.jsx` - Main UI component
- **Backend** - `/backend/server.js` - Express server
- **API Routes** - `/backend/routes/` - API endpoints
- **API Client** - `/frontend/src/services/api.js` - HTTP client config

## 🔄 API Endpoints Available

All API calls happen automatically through the frontend.

**Backend is running on**: `http://localhost:5000/api`

Example endpoints:
- `GET /api/employees`
- `GET /api/attendance`
- `GET /api/access`
- `GET /api/departments`
- `GET /api/shifts`

## 💡 Tips

- Use the sidebar to navigate between pages
- Click the menu icon (≡) to collapse/expand sidebar
- Demo data is reset on each refresh (for testing)
- All data is stored in memory (not persistent yet)

## 🚀 Next Steps

1. Install MongoDB for data persistence
2. Add JWT authentication
3. Deploy to production (Vercel for frontend, Heroku for backend)
4. Add more advanced features

For more details, see **README.md**
