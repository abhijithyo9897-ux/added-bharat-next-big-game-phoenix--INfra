@echo off
echo ===================================================
echo PHOENIX / NBT MASTER GAME FRANCHISE - GITHUB PUSHER
echo ===================================================
echo.

cd /d "c:\Users\sabhi\.gemini\antigravity-ide\scratch\phoenix-bharat-next-big-game"

set GIT_BIN="C:\Users\sabhi\.gemini\antigravity-ide\scratch\git\cmd\git.exe"

echo Initializing Git repository...
%GIT_BIN% init

echo Adding all project files...
%GIT_BIN% add .

echo Committing files...
%GIT_BIN% commit -m "feat: Phoenix/NBT Master Game Franchise with 100%% attachment integrity"

echo Setting main branch...
%GIT_BIN% branch -M main

echo Setting GitHub remote URL...
%GIT_BIN% remote add origin https://github.com/abhijithyo9897-ux/added-bharat-next-big-game-phoenix--INfra.git

echo Pushing codebase to GitHub...
%GIT_BIN% push -u origin main

echo.
echo ===================================================
echo DONE! Check https://github.com/abhijithyo9897-ux/added-bharat-next-big-game-phoenix--INfra
echo ===================================================
pause

