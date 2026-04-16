@echo off
title Quiz Management System Setup
echo =======================================================
echo Starting Quiz Management System (Frontend ^& Backend) ...
echo =======================================================

echo Launching Backend Server...
start "Quiz Backend" cmd /k "cd backend && npm run dev"

echo Launching Frontend Server...
start "Quiz Frontend" cmd /k "cd frontend && npm run dev"

echo Successfully initiated both applications!
echo Two new terminal windows have been opened for the services.
echo You may close this window.
exit
