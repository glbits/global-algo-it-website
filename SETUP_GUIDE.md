# Setup Guide - Running Global Algo IT Website Locally

## Prerequisites

You need **Node.js** installed on your computer. Node.js includes `npm` (Node Package Manager) which is required to install dependencies and run the development server.

### Step 1: Install Node.js (if not already installed)

1. **Check if Node.js is installed:**
   - Open Command Prompt or PowerShell
   - Type: `node --version`
   - If you see a version number (e.g., `v18.0.0`), Node.js is installed ✅
   - If you get an error, continue to step 2

2. **Download and Install Node.js:**
   - Visit: https://nodejs.org/
   - Download the **LTS (Long Term Support)** version (recommended)
   - Run the installer and follow the installation wizard
   - Make sure to check "Add to PATH" during installation
   - Restart your terminal/command prompt after installation

3. **Verify Installation:**
   - Open a new Command Prompt or PowerShell window
   - Run: `node --version` (should show version number)
   - Run: `npm --version` (should show version number)

---

## Step 2: Install Project Dependencies

1. **Open Terminal/Command Prompt:**
   - Navigate to the project folder:
     ```bash
     cd "c:\Users\HP\Downloads\global-algo-it-website"
     ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```
   
   This will install all required packages including:
   - React
   - React Router DOM
   - Vite
   - TypeScript
   - Lucide React (icons)
   - And other dependencies

   **Expected output:** You should see packages being downloaded and installed. This may take 1-3 minutes.

---

## Step 3: Run the Development Server

1. **Start the Development Server:**
   ```bash
   npm run dev
   ```

2. **Access the Website:**
   - The terminal will show something like:
     ```
     VITE v6.x.x  ready in xxx ms
     
     ➜  Local:   http://localhost:3000/
     ➜  Network: use --host to expose
     ```
   
   - **Open your browser** and go to: `http://localhost:3000`
   - The website should load automatically!

3. **Hot Reload:**
   - The development server has **hot module replacement (HMR)**
   - Any changes you make to the code will automatically refresh in the browser
   - No need to manually refresh the page

---

## Step 4: Stop the Server

- Press `Ctrl + C` in the terminal to stop the development server

---

## Troubleshooting

### Issue: "npm is not recognized"
**Solution:** 
- Node.js is not installed or not in PATH
- Reinstall Node.js and make sure to check "Add to PATH"
- Restart your terminal after installation

### Issue: "Port 3000 is already in use"
**Solution:**
- Another application is using port 3000
- Either close that application, or
- Change the port in `vite.config.ts`:
  ```typescript
  server: {
    port: 3001, // Change to any available port
  }
  ```

### Issue: "Cannot find module 'react-router-dom'"
**Solution:**
- Dependencies weren't installed properly
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

### Issue: "TypeScript errors"
**Solution:**
- Make sure all dependencies are installed: `npm install`
- The TypeScript compiler will show errors but won't prevent the app from running in dev mode

---

## Available Scripts

- `npm run dev` - Start development server (port 3000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

---

## Project Structure

```
global-algo-it-website/
├── components/       # Reusable UI components
├── pages/           # Page components
├── contexts/        # React contexts (PopupContext)
├── App.tsx          # Main app component with routing
├── index.tsx        # Entry point
├── index.html       # HTML template
├── package.json     # Dependencies and scripts
└── vite.config.ts   # Vite configuration
```

---

## Quick Start (TL;DR)

```bash
# 1. Navigate to project folder
cd "c:\Users\HP\Downloads\global-algo-it-website"

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open browser to http://localhost:3000
```

---

## Need Help?

If you encounter any issues:
1. Make sure Node.js is installed: `node --version`
2. Make sure you're in the correct directory
3. Try deleting `node_modules` and running `npm install` again
4. Check the terminal for specific error messages
