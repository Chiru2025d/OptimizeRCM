#!/bin/bash

echo "========================================"
echo " OptimizeRCM - Setup Script (Linux/Mac)"
echo "========================================"
echo ""

echo "Step 1: Installing backend dependencies..."
cd backend
npm install
echo "Backend dependencies installed!"
echo ""

echo "Step 2: Installing frontend dependencies..."
cd ../frontend
npm install
echo "Frontend dependencies installed!"
echo ""

echo "========================================"
echo " Setup Complete! Ready to run:"
echo "========================================"
echo ""
echo "Terminal 1 - Start Backend:"
echo "  cd backend && npm run dev"
echo ""
echo "Terminal 2 - Start Frontend:"
echo "  cd frontend && npm run dev"
echo ""
echo "Access the app at: http://localhost:5173"
echo ""
echo "Login credentials:"
echo "  Email: admin@optimizercm.com"
echo "  Password: admin123"
echo ""
