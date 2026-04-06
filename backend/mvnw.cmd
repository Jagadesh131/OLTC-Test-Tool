@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.  See the NOTICE file
@REM distributed with this work for additional information
@REM regarding copyright ownership.  The ASF licenses this file
@REM to you under the Apache License, Version 2.0 (the
@REM "License"); you may not use this file except in compliance
@REM with the License.  You may obtain a copy of the License at
@REM
@REM    https://www.apache.org/licenses/LICENSE-2.0
@REM
@REM Unless required by applicable law or agreed to in writing,
@REM software distributed under the License is distributed on an
@REM "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
@REM KIND, either express or implied.  See the NOTICE file
@REM for the specific language governing permissions and
@REM limitations under the License.
@REM ----------------------------------------------------------------------------

@REM ----------------------------------------------------------------------------
@REM Maven Start Up Batch script
@REM
@REM Required ENV vars:
@REM JAVA_HOME - location of a JDK home dir
@REM
@REM Optional ENV vars
@REM MAVEN_BATCH_ECHO - set to 'on' to enable the echoing of the batch commands
@REM MAVEN_BATCH_PAUSE - set to 'on' to enable pause at the end of the script
@REM MAVEN_OPTS - parameters passed to the Java VM when running Maven
@REM     e.g. to debug Maven itself, use
@REM set MAVEN_OPTS=-Xdebug -Xrunjdwp:transport=dt_socket,server=y,suspend=y,address=8000
@REM ----------------------------------------------------------------------------

@echo off
@setlocal

if "%MAVEN_BATCH_ECHO%" == "on"  echo %MAVEN_BATCH_ECHO%

@REM set %HOME% to equivalent of $HOME
if "%HOME%" == "" (set "HOME=%HOMEDRIVE%%HOMEPATH%")

@REM Execute a user defined script before this one
if not "%MAVEN_SKIP_RC%" == "true" (
  if exist "%HOME%\mavenrc_pre.bat" call "%HOME%\mavenrc_pre.bat"
)

set ERROR_CODE=0

@REM To isolate internal variables from possible wrapper scripts, we use a different name.
set MAVEN_PROJECTBASEDIR=%MAVEN_BASEDIR%
if "%MAVEN_PROJECTBASEDIR%" == "" set MAVEN_PROJECTBASEDIR=%~dp0

set MAVEN_CMD_LINE_ARGS=%*

if not "%MAVEN_SKIP_RC%" == "true" (
  if exist "%MAVEN_PROJECTBASEDIR%\mavenrc_pre.bat" call "%MAVEN_PROJECTBASEDIR%\mavenrc_pre.bat"
)

@REM Search for correct JAR file.
set WRAPPER_JAR="%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar"
set WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain

@REM Extension to allow automatically downloading the wrapper jar, if it doesn't exist.
if not exist %WRAPPER_JAR% (
    echo Downloading Maven Wrapper...
    powershell -Command "Invoke-WebRequest -Uri 'https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar' -OutFile '%WRAPPER_JAR%'"
    if not exist %WRAPPER_JAR% (
        echo Error: Could not download Maven Wrapper.
        exit /b 1
    )
)

@REM Check if JAVA_HOME is set.
if not "%JAVA_HOME%" == "" goto javaHomeSet

@REM Fallback to 'java' from PATH
set JAVA_EXE=java
where %JAVA_EXE% >nul 2>&1
if %ERRORLEVEL% equ 0 goto run

echo Error: JAVA_HOME is not set and no 'java' command could be found in your PATH.
exit /b 1

:javaHomeSet
set JAVA_EXE="%JAVA_HOME%\bin\java.exe"
if exist %JAVA_EXE% goto run
set JAVA_EXE=java

:run
@REM Remove trailing backslash from MAVEN_PROJECTBASEDIR to prevent quote escaping
set "MAVEN_PROJECTBASEDIR=%MAVEN_PROJECTBASEDIR:~0,-1%"

"%JAVA_EXE%" %MAVEN_OPTS% %MAVEN_DEBUG_OPTS% "-Dmaven.multiModuleProjectDirectory=%MAVEN_PROJECTBASEDIR%" -classpath %WRAPPER_JAR% %WRAPPER_LAUNCHER% %MAVEN_CMD_LINE_ARGS%
if ERRORLEVEL 1 set ERROR_CODE=1

:end
@endlocal & set ERROR_CODE=%ERROR_CODE%

if not "%MAVEN_SKIP_RC%" == "true" (
  if exist "%MAVEN_PROJECTBASEDIR%\mavenrc_post.bat" call "%MAVEN_PROJECTBASEDIR%\mavenrc_post.bat"
)

if not "%MAVEN_SKIP_RC%" == "true" (
  if exist "%HOME%\mavenrc_post.bat" call "%HOME%\mavenrc_post.bat"
)

if "%MAVEN_BATCH_PAUSE%" == "on" pause

if "%MAVEN_TERMINATE_CMD%" == "on" exit %ERROR_CODE%

exit /b %ERROR_CODE%
