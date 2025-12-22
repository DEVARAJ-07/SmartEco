# Git Push Instructions for SmartEco

## Issue Detected
Git is not currently available in your system's PATH. You have two options:

## Option 1: Install Git (Recommended)
1. Download Git from: https://git-scm.com/download/win
2. Install with default settings
3. Restart your terminal/VS Code
4. Then run the commands below

## Option 2: Use Git from VS Code
If Git is already installed but not in PATH, you can use VS Code's integrated terminal or Source Control panel.

---

## Commands to Push to GitHub

Once Git is available, run these commands in PowerShell from the SmartEco directory:

### 1. Initialize Git Repository (if not already done)
```powershell
cd "c:\Users\vetri\OneDrive\Documents\SmartEco"
git init
```

### 2. Add Remote Repository
```powershell
git remote add origin https://github.com/renishandrick/SmartEco.git
```

Or if remote already exists:
```powershell
git remote set-url origin https://github.com/renishandrick/SmartEco.git
```

### 3. Create .gitignore File
Before adding files, create a `.gitignore` file to exclude unnecessary files:

```gitignore
# Dependencies
node_modules/
__pycache__/
*.pyc
*.pyo
*.pyd
.Python

# Environment variables
.env
.env.local
.env.*.local

# Database files
*.db
*.sqlite
*.sqlite3

# IDE
.vscode/*
!.vscode/settings.json
!.vscode/tasks.json
!.vscode/launch.json
!.vscode/extensions.json

# Build outputs
dist/
build/
*.egg-info/

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# OS
.DS_Store
Thumbs.db

# ML Models (large files)
*.pkl
*.h5
*.joblib
ml_models_trained/

# Temporary files
*.tmp
*.temp
```

### 4. Stage Files
To add backend and .vscode folders specifically:
```powershell
git add smarteco/backend/
git add .vscode/
```

Or to add all files:
```powershell
git add .
```

### 5. Commit Changes
```powershell
git commit -m "Add backend with Cascadeur physics animations and VS Code config"
```

### 6. Push to GitHub
First time push:
```powershell
git branch -M main
git push -u origin main
```

Subsequent pushes:
```powershell
git push
```

---

## Alternative: Use VS Code Source Control

1. Open VS Code
2. Click on the Source Control icon (left sidebar, looks like a branch)
3. Click "Initialize Repository"
4. Stage files by clicking the "+" next to them
5. Enter commit message
6. Click "Commit"
7. Click "..." menu → "Remote" → "Add Remote"
8. Enter: `https://github.com/renishandrick/SmartEco.git`
9. Click "..." menu → "Push"

---

## Files Being Pushed

### Backend Folder Contents:
- `main.py` - FastAPI server with WebSocket support
- `Control3DPopup.jsx` - Enhanced with Cascadeur physics animations
- All ML models and automation scripts
- Database configurations
- API endpoints for controls

### .vscode Folder Contents:
- Workspace settings
- Launch configurations
- Task definitions
- Extensions recommendations

---

## Authentication

When pushing, you'll be prompted for GitHub credentials:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your password)

To create a Personal Access Token:
1. Go to GitHub.com → Settings → Developer settings → Personal access tokens
2. Click "Generate new token (classic)"
3. Select scopes: `repo` (full control of private repositories)
4. Copy the token and use it as your password

---

## Verify Push

After pushing, visit:
https://github.com/renishandrick/SmartEco

You should see your backend and .vscode folders with all the latest changes including the Cascadeur-style physics animations!
