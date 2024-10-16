@echo off
set URL=https://d2pp21sqzg3ncu.cloudfront.net/

rem Set the path to your Chrome installation directory
set CHROME_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"

rem Build the Chrome command with kiosk mode, scrolling, and zooming disabled
set CMD_LINE=%CHROME_PATH% --kiosk --disable-pinch --overscroll-history-navigation=0 --noerrdialogs --disable-infobars --disable-session-crashed-bubble --disable-tab-for-desktop-share --lang=en-US %URL%

rem Run the command
start "" %CMD_LINE%

exit