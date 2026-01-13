@echo off
echo ============================================
echo MongoDB Setup Helper for Future Flow Careers
echo ============================================
echo.
echo This script will help you set up MongoDB.
echo.
echo Option 1: Local MongoDB
echo -----------------------
echo 1. Download MongoDB Community Server from:
echo    https://www.mongodb.com/try/download/community
echo.
echo 2. Install MongoDB and start the service
echo.
echo 3. Your connection string will be:
echo    mongodb://localhost:27017
echo.
echo.
echo Option 2: MongoDB Atlas (Cloud - FREE)
echo ---------------------------------------
echo 1. Create free account at:
echo    https://www.mongodb.com/cloud/atlas
echo.
echo 2. Create a free cluster (M0)
echo.
echo 3. Click "Connect" and get your connection string
echo.
echo 4. Update .env file with your connection string:
echo    MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/
echo.
echo.
echo ============================================
echo Current .env MongoDB Configuration:
echo ============================================
type .env | findstr MONGODB
echo.
echo.
echo Press any key to exit...
pause >nul
