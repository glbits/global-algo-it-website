import React, { useState } from 'react';
import { Phone, Mail, Globe, CheckCircle } from 'lucide-react';
import Button from '../components/Button';

const ContactPage: React.FC = () => {
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('submitting');
        setTimeout(() => setFormStatus('success'), 1500);
    };

    return (
        <div className="pt-24 md:pt-32 pb-12 md:pb-20 px-6 min-h-screen animate-fade-in text-slate-800 dark:text-slate-200 transition-colors duration-300">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16">
                <div className="scroll-hidden bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-6 rounded-sm">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900 dark:text-white font-mono">INITIATE TICKET</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-8 text-sm leading-relaxed">
                        For API integration support, license inquiries, or system bug reports, please contact our technical team.
                    </p>
                    
                    <div className="space-y-6">
                        <div className="flex items-center gap-5 group border-b border-slate-200 dark:border-slate-800 pb-6">
                            <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-sm flex items-center justify-center text-cyan-600 dark:text-cyan-500 flex-shrink-0 border border-slate-200 dark:border-slate-800 group-hover:border-cyan-500 transition-colors shadow-sm">
                                <Phone size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-slate-900 dark:text-white font-mono">PRIORITY LINE</h4>
                                <p className="text-slate-500 dark:text-slate-500 text-sm group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors font-mono">+44 20 7123 4567</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 group border-b border-slate-200 dark:border-slate-800 pb-6">
                            <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-sm flex items-center justify-center text-cyan-600 dark:text-cyan-500 flex-shrink-0 border border-slate-200 dark:border-slate-800 group-hover:border-cyan-500 transition-colors shadow-sm">
                                <Mail size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-slate-900 dark:text-white font-mono">SYSADMIN EMAIL</h4>
                                <p className="text-slate-500 dark:text-slate-500 text-sm group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors font-mono">support@globalalgo.it</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 group">
                            <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-sm flex items-center justify-center text-cyan-600 dark:text-cyan-500 flex-shrink-0 border border-slate-200 dark:border-slate-800 group-hover:border-cyan-500 transition-colors shadow-sm">
                                <Globe size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-slate-900 dark:text-white font-mono">HQ LOCATION</h4>
                                <p className="text-slate-500 dark:text-slate-500 text-sm group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors font-mono">
                                    One Canada Square, Canary Wharf,<br/>London, E14 5AB, UK.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-8 rounded-sm shadow-2xl scroll-hidden delay-200 border border-slate-200 dark:border-slate-800 transition-colors">
                    {formStatus === 'success' ? (
                        <div className="text-center py-12 animate-fade-in">
                            <CheckCircle size={48} className="text-green-500 mx-auto mb-4 animate-bounce" />
                            <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white font-mono">TICKET #4920 CREATED</h3>
                            <p className="text-slate-500 text-sm">Our support engineers will respond within 4 hours.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-cyan-600 dark:text-cyan-500 mb-2 font-mono">USER IDENTITY</label>
                                <input required type="text" className="w-full p-3 bg-slate-50/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:border-cyan-500 outline-none transition-all font-mono text-sm" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-cyan-600 dark:text-cyan-500 mb-2 font-mono">CONTACT LINK (PHONE)</label>
                                <input required type="tel" className="w-full p-3 bg-slate-50/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:border-cyan-500 outline-none transition-all font-mono text-sm" placeholder="+1..." />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-cyan-600 dark:text-cyan-500 mb-2 font-mono">INQUIRY TYPE</label>
                                <select className="w-full p-3 bg-slate-50/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-sm text-slate-900 dark:text-white focus:border-cyan-500 outline-none transition-all font-mono text-sm">
                                    <option>API Documentation Access</option>
                                    <option>License Key Activation</option>
                                    <option>Enterprise Deployment</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-cyan-600 dark:text-cyan-500 mb-2 font-mono">LOG / MESSAGE</label>
                                <textarea className="w-full p-3 bg-slate-50/50 dark:bg-slate-950/50 border border-slate-300 dark:border-slate-700 rounded-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:border-cyan-500 outline-none h-32 resize-none transition-all font-mono text-sm" placeholder="Describe issue..."></textarea>
                            </div>
                            <Button primary className="w-full">
                                {formStatus === 'submitting' ? 'TRANSMITTING...' : 'SUBMIT TICKET'}
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContactPage;