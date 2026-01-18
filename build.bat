@echo off
cd /d "d:\Batch 4 10 websites\martcrm\martcrm"
echo Installing dependencies...
call npm install --legacy-peer-deps
echo.
echo Building application...
call npm run build
echo.
echo Build complete!
pause
