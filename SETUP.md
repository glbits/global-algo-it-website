# Setup Guide - Running the React Website

## Step 1: Install Node.js

This project requires Node.js to run. If you don't have it installed:

1. **Download Node.js:**
   - Visit: https://nodejs.org/
   - Download the **LTS (Long Term Support)** version (recommended)
   - Choose the Windows Installer (.msi) for your system (64-bit recommended)

2. **Install Node.js:**
   - Run the installer
   - Follow the installation wizard (accept defaults)
   - Make sure "Add to PATH" is checked (should be by default)
   - Complete the installation

3. **Verify Installation:**
   - Open a new terminal/command prompt (close and reopen Cursor's terminal)
   - Run: `node --version` (should show something like v20.x.x)
   - Run: `npm --version` (should show something like 10.x.x)

## Step 2: Install Dependencies

Once Node.js is installed, open a terminal in Cursor and run:

```bash
npm install
```

This will install all required packages (React, Vite, React Router, etc.)

## Step 3: Run the Development Server

After dependencies are installed, run:

```bash
npm run dev
```

The app will start and you'll see output like:
```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Step 4: Open in Browser

The app will automatically open in your default browser, or you can manually navigate to:
- **http://localhost:3000**

## Troubleshooting

### If npm is not recognized:
1. Close and reopen Cursor's terminal
2. Restart Cursor completely
3. Verify Node.js is installed: `node --version`
4. Check PATH: Node.js should be in your system PATH

### If port 3000 is already in use:
The server will automatically use the next available port (3001, 3002, etc.)

### If you see module errors:
Run `npm install` again to ensure all dependencies are installed

## Quick Start (Once Node.js is Installed)

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
