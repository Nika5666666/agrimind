@echo off
echo Starting AgriMind Application...
echo.
echo Please ensure MongoDB is running (e.g. at mongodb://127.0.0.1:27017)
echo.

:: Start Backend Dev Server
echo Launching Backend Server (Port 5000)...
start "AgriMind Backend" cmd /c "cd backend && npm run dev"

:: Start Frontend Dev Server
echo Launching Frontend Dev Server (Port 5173)...
start "AgriMind Frontend" cmd /c "cd frontend && npm run dev"

echo.
echo Application launched! 
echo Frontend is opening at http://localhost:5173
echo Backend API is running at http://localhost:5000
echo.
pause
