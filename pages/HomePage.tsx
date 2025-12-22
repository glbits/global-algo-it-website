import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Server, ChevronRight, Plus, Minus, Cpu, Globe, Zap } from 'lucide-react';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import AnimatedCounter from '../components/AnimatedCounter';
import { SERVICES, TESTIMONIALS, FAQ_DATA } from '../constants';
import { usePopup } from '../contexts/PopupContext';

const HomePage: React.FC = () => {
  const { openPopup } = usePopup();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="text-slate-800 dark:text-slate-200 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative pt-28 md:pt-40 pb-20 md:pb-32 px-6 overflow-hidden">
        {/* Transparent background to let video show */}
        
        {/* Animated Grid Lines - Lower opacity for video visibility */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="scroll-hidden">
            <div className="inline-flex items-center gap-2 bg-cyan-100/50 dark:bg-cyan-900/20 px-4 py-1.5 rounded-sm text-cyan-700 dark:text-cyan-400 text-xs font-mono mb-6 border border-cyan-500/30 animate-fade-in backdrop-blur-sm">
               <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full animate-pulse"></span> SYSTEM STATUS: ONLINE
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in delay-100 font-mono tracking-tighter text-slate-900 dark:text-white">
              ALGORITHMIC <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-700 dark:from-cyan-400 dark:to-blue-600">DOMINANCE</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg mb-8 max-w-lg animate-fade-in delay-200 font-light leading-relaxed">
              Institutional-grade HFT systems, Neural Network predictions, and Quantitative Alpha strategies. 
              Deploy capital with the precision of a machine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in delay-300">
              <Button primary onClick={openPopup}>REQUEST ACCESS</Button>
              <Button onClick={() => window.open('https://wa.me/919202101318', '_blank')}>CONTACT SYSADMIN</Button>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row gap-6 text-slate-500 dark:text-slate-500 text-xs font-mono animate-fade-in delay-400 border-t border-slate-300/50 dark:border-slate-800/50 pt-6">
              <div className="flex items-center gap-2">
                <Cpu size={14} className="text-cyan-600 dark:text-cyan-500" /> &lt;10ms Latency
              </div>
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-cyan-600 dark:text-cyan-500" /> AES-256 Encryption
              </div>
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-cyan-600 dark:text-cyan-500" /> Global Data Feeds
              </div>
            </div>
          </div>

          {/* Hero Metrics / Visual */}
          <div className="grid grid-cols-2 gap-4 mt-8 md:mt-0 scroll-hidden delay-200">
              <div className="bg-white/60 dark:bg-slate-900/60 p-6 rounded-sm border border-slate-200 dark:border-slate-800 backdrop-blur-md shadow-lg dark:shadow-none">
                  <h3 className="text-4xl font-mono font-bold text-slate-900 dark:text-white mb-1">
                    <AnimatedCounter end={99} suffix="%" duration={1500} />
                  </h3>
                  <p className="text-cyan-600 dark:text-cyan-500 text-xs font-mono uppercase">Uptime</p>
              </div>
              <div className="bg-white/60 dark:bg-slate-900/60 p-6 rounded-sm border border-slate-200 dark:border-slate-800 backdrop-blur-md shadow-lg dark:shadow-none">
                  <h3 className="text-4xl font-mono font-bold text-slate-900 dark:text-white mb-1">
                    <AnimatedCounter end={12} suffix="ms" duration={1500} />
                  </h3>
                  <p className="text-cyan-600 dark:text-cyan-500 text-xs font-mono uppercase">Avg Execution</p>
              </div>
              <div className="bg-white/60 dark:bg-slate-900/60 p-6 rounded-sm border border-slate-200 dark:border-slate-800 col-span-2 backdrop-blur-md relative overflow-hidden group shadow-lg dark:shadow-none">
                  <div className="absolute top-0 left-0 w-full h-1 bg-cyan-600 dark:bg-cyan-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
                  <h3 className="text-4xl font-mono font-bold text-slate-900 dark:text-white mb-1">
                    <AnimatedCounter end={4} suffix=".2B" />
                  </h3>
                  <p className="text-cyan-600 dark:text-cyan-500 text-xs font-mono uppercase">Data Points Processed / Day</p>
              </div>
          </div>
        </div>
      </section>

      {/* Services / Systems */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="scroll-hidden">
             <SectionTitle title="Core Modules" subtitle="Deployable algorithmic strategies for various market conditions." />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
              {SERVICES.map((s, idx) => (
                  <div key={idx} className={`scroll-hidden ${idx === 1 ? 'delay-100' : idx === 2 ? 'delay-200' : ''}`}>
                    <Link to="/services">
                      <Card className="group cursor-pointer h-full bg-white/70 dark:bg-slate-950/70 backdrop-blur-sm border-slate-200 dark:border-slate-800 hover:border-cyan-500 transition-all shadow-md dark:shadow-none">
                        <div className="mb-6 bg-slate-100/80 dark:bg-slate-900/80 p-3 w-fit rounded-sm border border-slate-200 dark:border-slate-800 group-hover:border-cyan-500/50 transition-colors">{s.icon}</div>
                        <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white font-mono">{s.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed">{s.desc}</p>
                        <ul className="space-y-3 mb-8">
                            {s.features.slice(0, 2).map((f, i) => (
                                <li key={i} className="flex items-center text-xs text-slate-500 dark:text-slate-500 font-mono">
                                    <ChevronRight size={12} className="text-cyan-600 dark:text-cyan-500 mr-2" /> {f}
                                </li>
                            ))}
                        </ul>
                        <div className="text-cyan-700 dark:text-cyan-400 font-bold text-sm group-hover:text-cyan-500 dark:group-hover:text-cyan-300 flex items-center gap-2 font-mono tracking-wider">
                            [ VIEW SPECS ]
                        </div>
                      </Card>
                    </Link>
                  </div>
              ))}
          </div>
        </div>
      </section>

      {/* Tech Stack / Why Choose Us */}
      <section className="py-20 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
              <div className="order-2 md:order-1 scroll-hidden">
                  <div className="relative group p-2 border border-slate-300 dark:border-slate-800 rounded-sm bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm shadow-xl dark:shadow-none">
                    <img 
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" 
                        alt="Data Dashboard" 
                        className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 opacity-90 hover:opacity-100"
                    />
                    <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-black/80 text-cyan-700 dark:text-cyan-400 text-xs font-mono px-3 py-1 border border-cyan-500/50 shadow-sm">
                        LIVE_FEED :: CONNECTED
                    </div>
                  </div>
              </div>
              <div className="order-1 md:order-2 scroll-hidden delay-200">
                  <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-900 dark:text-white font-mono">CODE &gt; EMOTION</h2>
                  <div className="space-y-8">
                      <div className="flex gap-5 group">
                          <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-sm h-fit flex-shrink-0 border border-slate-200 dark:border-slate-800 group-hover:border-cyan-500 transition-colors shadow-sm"><Server className="text-cyan-600 dark:text-cyan-500"/></div>
                          <div>
                              <h4 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors font-mono">Quantitative Modeling</h4>
                              <p className="text-slate-600 dark:text-slate-500 text-sm mt-1">We don't predict. We calculate probabilities using historical variance and volume delta.</p>
                          </div>
                      </div>
                      <div className="flex gap-5 group">
                          <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-sm h-fit flex-shrink-0 border border-slate-200 dark:border-slate-800 group-hover:border-cyan-500 transition-colors shadow-sm"><Zap className="text-cyan-600 dark:text-cyan-500"/></div>
                          <div>
                              <h4 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors font-mono">Latency Arbitrage</h4>
                              <p className="text-slate-600 dark:text-slate-500 text-sm mt-1">Our infrastructure is co-located with major exchanges to ensure minimal slippage.</p>
                          </div>
                      </div>
                      <div className="flex gap-5 group">
                          <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-sm h-fit flex-shrink-0 border border-slate-200 dark:border-slate-800 group-hover:border-cyan-500 transition-colors shadow-sm"><Globe className="text-cyan-600 dark:text-cyan-500"/></div>
                          <div>
                              <h4 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors font-mono">Global Macro AI</h4>
                              <p className="text-slate-600 dark:text-slate-500 text-sm mt-1">Neural networks monitoring global geopolitical events and currency fluctuations 24/7.</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="scroll-hidden">
            <SectionTitle title="System FAQs" subtitle="Operational details and protocol information." />
          </div>
          <div className="space-y-4">
            {FAQ_DATA.map((faq, index) => (
              <div 
                key={index} 
                className={`bg-white/80 dark:bg-slate-950/80 backdrop-blur-md rounded-sm border border-slate-200 dark:border-slate-800 overflow-hidden scroll-hidden delay-${(index % 3) * 100} shadow-sm`}
              >
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                >
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-sm md:text-base pr-4 font-mono">{faq.question}</span>
                  <div className={`transform transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : ''}`}>
                    {openFaqIndex === index ? (
                        <Minus className="text-cyan-600 dark:text-cyan-500 flex-shrink-0" size={18} />
                    ) : (
                        <Plus className="text-cyan-600 dark:text-cyan-500 flex-shrink-0" size={18} />
                    )}
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaqIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 pb-6 pt-0 text-slate-600 dark:text-slate-400 text-sm leading-relaxed border-t border-slate-100 dark:border-slate-900 mt-2 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1),transparent)] pointer-events-none"></div>
          <div className="max-w-7xl mx-auto relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 scroll-hidden font-mono tracking-widest text-slate-900 dark:text-white">USER_LOGS</h2>
              <div className="grid md:grid-cols-3 gap-8">
                  {TESTIMONIALS.map((t, i) => (
                      <div key={t.id} className={`bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-8 rounded-sm border border-slate-200 dark:border-slate-800 scroll-hidden delay-${i*100} hover:border-cyan-500/50 transition-all shadow-md dark:shadow-none`}>
                          <div className="flex text-cyan-500 mb-4 gap-1">
                             {[1,2,3,4,5].map(star => <div key={star} className="w-1 h-1 bg-cyan-600 dark:bg-cyan-500 rounded-full"></div>)}
                          </div>
                          <p className="text-slate-600 dark:text-slate-300 italic mb-6 text-sm font-light">"{t.text}"</p>
                          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                              <h4 className="font-bold text-sm text-slate-900 dark:text-white font-mono">{t.name}</h4>
                              <p className="text-xs text-slate-500 uppercase tracking-wider">{t.role}</p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>
    </div>
  );
};

export default HomePage;