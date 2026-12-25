@echo off
setlocal
cd /d "%~dp0"

rem --- Java 17+ ---
if not defined JAVA_HOME if exist "C:\Program Files\Java\jdk-17\bin\java.exe" set "JAVA_HOME=C:\Program Files\Java\jdk-17"

rem --- Maven: once PATH, yoksa IntelliJ ile gelen ---
set "MVN="
for /f "delims=" %%i in ('where mvn.cmd 2^>nul') do if not defined MVN set "MVN=%%i"
if not defined MVN for /d %%d in ("C:\Program Files\JetBrains\IntelliJ IDEA*") do if exist "%%d\plugins\maven\lib\maven3\bin\mvn.cmd" set "MVN=%%d\plugins\maven\lib\maven3\bin\mvn.cmd"
if not defined MVN (
  echo Maven bulunamadi. https://maven.apache.org adresinden kurup PATH'e ekleyin.
  pause
  exit /b 1
)

if not exist "frontend\node_modules\vite" (
  echo Frontend paketleri kuruluyor...
  pushd frontend
  call npm install
  if errorlevel 1 ( popd & echo npm install basarisiz. & pause & exit /b 1 )
  popd
)

start "Koy - Backend (8080)" /d "%~dp0backend" cmd /k call "%MVN%" spring-boot:run
start "Koy - Frontend (5173)" /d "%~dp0frontend" cmd /k npm run dev -- --open