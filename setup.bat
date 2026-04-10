@echo off
echo.
echo ========================================
echo  OptimizeRCM - Startup Script
echo ========================================
echo.

echo Step 1: Installing backend dependencies...
cd backend
call npm install
echo Backend dependencies installed!
echo.

echo Step 2: Installing frontend dependencies...
cd ../frontend
call npm install
echo Frontend dependencies installed!
echo.

echo.
echo ========================================
echo  Ready to run! Open two terminals:
echo ========================================
echo.
echo Terminal 1 - Start Backend:
echo   cd backend && npm run dev
echo.
echo Terminal 2 - Start Frontend:
echo   cd frontend && npm run dev
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:5000
echo.
echo Login with:
echo   Email: admin@optimizercm.com
echo   Pass:  admin123
echo.
pause
