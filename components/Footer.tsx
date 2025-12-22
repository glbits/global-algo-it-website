import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Phone, Mail, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-6 border-t border-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
        <div>
          <Link to="/" className="text-xl font-bold text-white mb-4 flex items-center gap-2 font-mono hover:text-cyan-500 transition-colors">
            <Cpu className="text-cyan-500" /> GLOBAL<span className="text-cyan-500">ALGO</span>
          </Link>
          <p className="text-sm mb-6 leading-relaxed">
            Advanced algorithmic trading infrastructure and quantitative market analysis software for the modern institutional and retail trader.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-slate-900 rounded flex items-center justify-center hover:bg-cyan-600 hover:text-white cursor-pointer transition-all border border-slate-800">in</div>
            <div className="w-8 h-8 bg-slate-900 rounded flex items-center justify-center hover:bg-cyan-600 hover:text-white cursor-pointer transition-all border border-slate-800">x</div>
            <div className="w-8 h-8 bg-slate-900 rounded flex items-center justify-center hover:bg-cyan-600 hover:text-white cursor-pointer transition-all border border-slate-800">gh</div>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 font-mono tracking-wider text-sm">SITEMAP</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><Link to="/" className="hover:text-cyan-400 transition-colors">Main Hub</Link></li>
            <li><Link to="/services" className="hover:text-cyan-400 transition-colors">System Status (Coming Soon)</Link></li>
            <li><Link to="/performance" className="hover:text-cyan-400 transition-colors">Metrics</Link></li>
            <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">Tech Support</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 font-mono tracking-wider text-sm">LEGAL</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><Link to="/disclaimer" className="hover:text-cyan-400 transition-colors">EULA & Disclaimer</Link></li>
            <li><Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-cyan-400 transition-colors">Data Privacy</Link></li>
            <li><Link to="/refund" className="hover:text-cyan-400 transition-colors">License Refund Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 font-mono tracking-wider text-sm">REGIONAL NODES</h4>
          <p className="text-sm mb-3 flex items-center gap-3"><Globe size={14} className="text-cyan-500"/> London • New York • Singapore</p>
          <p className="text-sm mb-3 flex items-center gap-3"><Phone size={14} className="text-cyan-500"/> +44 20 7123 4567 (EU)</p>
          <p className="text-sm mb-3 flex items-center gap-3"><Mail size={14} className="text-cyan-500"/> sysadmin@globalalgo.it</p>
          <p className="text-xs text-slate-500 mt-4 font-mono">Server Time: {new Date().toUTCString()}</p>
        </div>
      </div>

      <div className="border-t border-slate-900 pt-8 mt-8">
        <div className="bg-slate-900/50 p-6 rounded border border-slate-800 text-xs text-justify text-slate-500 mb-6 font-mono leading-relaxed">
          <strong>SOFTWARE LICENSE DISCLAIMER:</strong> Global Algo IT is a software development firm. We are NOT registered investment advisors, brokers, or dealers. The software, algorithms, and data points provided are for educational and analytical purposes only. No content herein should be construed as financial advice. Algorithmic trading involves significant risk of capital loss.
        </div>
        <div className="text-center text-xs font-mono text-slate-600">
          &copy; 2024 Global Algo IT Systems. All Rights Reserved. v4.2.0-stable
        </div>
      </div>
    </footer>
  );
};

export default Footer;
