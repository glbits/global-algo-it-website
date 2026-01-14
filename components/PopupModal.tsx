import React, { useState, useEffect } from 'react';
import { X, Key } from 'lucide-react';
import Button from './Button';

interface PopupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PopupModal: React.FC<PopupModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSuccess(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (!name.trim() || !cleanPhone || cleanPhone.length !== 10) return;
    setLoading(true);
    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbxmoRBHpR_oIYAHZyQvQeO5xXrI2b-2XLpX7Q2AAWY78XBZgp9S0nH2Kn798LsI_N3F/exec', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone: cleanPhone })
      });
      if (response.ok) {
        setSuccess(true);
        setName('');
        setPhone('');
      } else {
        console.error('Error:', response.status);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in transition-colors duration-300">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-cyan-500/30 rounded-sm shadow-xl dark:shadow-[0_0_50px_rgba(6,182,212,0.2)] max-w-md w-full relative overflow-hidden transition-colors">
        
        {/* Tech decorative line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-500"></div>

        <div className="bg-slate-100 dark:bg-slate-800 p-6 text-slate-900 dark:text-white text-center border-b border-slate-200 dark:border-slate-700 transition-colors">
          <div className="mx-auto w-12 h-12 bg-cyan-100 dark:bg-cyan-500/10 rounded-full flex items-center justify-center mb-3">
             <Key className="text-cyan-600 dark:text-cyan-400" />
          </div>
          <h3 className="text-xl font-bold font-mono tracking-wider">REQUEST DEMO KEY</h3>
          <p className="text-xs text-cyan-700 dark:text-cyan-300/80 mt-1 font-mono">Limited Time Access: 48 Hours</p>
        </div>
        
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors">
          <X size={20} />
        </button>

        <div className="p-8">
          {success ? (
            <div className="text-center">
              <p className="text-slate-900 dark:text-white font-mono">We will reach out to you shortly.</p>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-mono text-cyan-700 dark:text-cyan-500 mb-1">USER_ID / NAME</label>
                <input type="text" placeholder="Enter Full Name" required value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-sm text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-all font-mono text-sm" />
              </div>
              
              <div>
                <label className="block text-xs font-mono text-cyan-700 dark:text-cyan-500 mb-1">COMM_CHANNEL (WHATSAPP)</label>
                <input type="tel" placeholder="+1..." required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-sm text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-all font-mono text-sm" />
              </div>

              <div className="text-[10px] text-slate-500 text-center font-mono">
                By initiating this request, you agree to the EULA and Data Processing Agreement.
              </div>
              
              <Button primary className="w-full" disabled={loading}>
                {loading ? 'GENERATING...' : 'GENERATE ACCESS KEY'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PopupModal;