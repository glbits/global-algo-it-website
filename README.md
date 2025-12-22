# Global Algo IT Website

A modern React website for algorithmic trading platform with React Router, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)

### Installation & Running

1. **Install Node.js** (if not already installed)
   - Visit https://nodejs.org/
   - Download and install the LTS version
   - Restart your terminal after installation

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - The app will be available at: `http://localhost:3000`
   - Your browser should open automatically

## 📋 Available Scripts

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🗂️ Project Structure

```
├── components/       # Reusable UI components
├── pages/           # Page components (Home, Services, etc.)
├── contexts/         # React contexts
├── App.tsx          # Main app with React Router
├── index.tsx        # Entry point
└── vite.config.ts   # Vite configuration
```

## 🌐 Routes

- `/` - Home page
- `/services` - Services page
- `/live-market` - Live market terminal
- `/about` - About page
- `/process` - Research process
- `/performance` - Performance metrics
- `/contact` - Contact page
- `/disclaimer`, `/terms`, `/privacy`, `/refund` - Legal pages

## 🛠️ Technologies

- **React 19** - UI library
- **React Router DOM** - Routing
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## 📖 Detailed Setup Guide

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed installation and troubleshooting instructions.

## ⚠️ Troubleshooting

**npm not found?**
- Install Node.js from https://nodejs.org/
- Restart your terminal after installation

**Port 3000 already in use?**
- Change port in `vite.config.ts` or close the application using port 3000

**Dependencies not installing?**
- Delete `node_modules` folder
- Run `npm install` again
