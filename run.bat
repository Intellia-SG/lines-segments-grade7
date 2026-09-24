@echo off
title SegmentQuest Grade 7 - Development Server
echo ===================================================
echo   Starting SegmentQuest (Grade 7 Lines and Segments)
echo ===================================================
echo.
cd /d "%~dp0segmentquest-grade7-main"
start "" http://localhost:5173
npm run dev
pause
