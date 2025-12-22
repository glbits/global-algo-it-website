import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Users } from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import PopupModal from './components/PopupModal';
import MarketTicker from './components/MarketTicker';
import TermsAcceptanceModal from './components/TermsAcceptanceModal';
import { PopupProvider, usePopup } from './contexts/PopupContext';

import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ResearchProcessPage from './pages/ResearchProcessPage';
import PerformancePage from './pages/PerformancePage';
import ContactPage from './pages/ContactPage';
import LiveMarketPage from './pages/LiveMarketPage';
import LegalPage from './pages/LegalPage';

import { PageType } from './types';

// Layout component that wraps pages with Header, Footer, etc.
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    const { isPopupOpen, closePopup } = usePopup();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
    const [theme, setTheme] = useState<'dark' | 'light'>('dark');

    // Map URL path to PageType for Header highlighting
    const getCurrentPage = (): PageType => {
        const path = location.pathname;
        if (path === '/') return 'home';
        if (path === '/services') return 'services';
        if (path === '/live-market' || path === '/terminal') return 'live-market';
        if (path === '/about') return 'about';
        if (path === '/process' || path === '/logic') return 'process';
        if (path === '/performance' || path === '/metrics') return 'performance';
        if (path === '/contact' || path === '/support') return 'contact';
        if (path === '/disclaimer') return 'disclaimer';
        if (path === '/terms') return 'terms';
        if (path === '/privacy') return 'privacy';
        if (path === '/refund') return 'refund';
        return 'home';
    };

    const currentPage = getCurrentPage();

    // Theme Toggle Logic
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };
    
    // Auto open popup logic - Only if terms accepted
    const { openPopup } = usePopup();
    useEffect(() => {
        if (hasAcceptedTerms) {
            const timer = setTimeout(() => openPopup(), 15000); 
            return () => clearTimeout(timer);
        }
    }, [hasAcceptedTerms, openPopup]);

    // Global Scroll Animation Observer
    useEffect(() => {
        if (!hasAcceptedTerms) return;

        const timeoutId = setTimeout(() => {
            const observerOptions = {
                root: null,
                rootMargin: '0px 0px -50px 0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('scroll-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            const elements = document.querySelectorAll('.scroll-hidden');
            elements.forEach(el => observer.observe(el));
            
            return () => observer.disconnect();
        }, 100);

        return () => clearTimeout(timeoutId);
    }, [location.pathname, hasAcceptedTerms]);

    // Scroll to top on route change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className={`font-sans text-slate-900 dark:text-slate-200 min-h-screen flex flex-col transition-colors duration-300 relative ${!hasAcceptedTerms ? 'h-screen overflow-hidden' : ''}`}>
            
            {/* GLOBAL VIDEO BACKGROUND */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                {/* 
                   Video Logic:
                   - Source is dark (Black bg, light lines).
                   - Dark Mode: Show as is (opacity adjusted for readability).
                   - Light Mode: Invert colors (Black bg -> White, Light lines -> Dark lines).
                */}
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover transition-all duration-1000 opacity-20 dark:opacity-30 filter invert dark:invert-0"
                >
                    {/* Abstract Digital/Financial Graph Background */}
                    <source src="https://cdn.pixabay.com/video/2023/10/22/186175-877232264_large.mp4" type="video/mp4" />
                </video>
                {/* Overlay to ensure text readability */}
                <div className="absolute inset-0 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-[1px] transition-colors duration-300"></div>
            </div>

            {/* Main Content Wrapper (z-10 to sit above video) */}
            <div className="relative z-10 flex flex-col min-h-screen">
                {!hasAcceptedTerms && (
                    <TermsAcceptanceModal onAccept={() => setHasAcceptedTerms(true)} />
                )}

                <Header 
                    currentPage={currentPage}
                    isMenuOpen={isMenuOpen}
                    onToggleMenu={() => setIsMenuOpen(!isMenuOpen)}
                    onOpenPopup={openPopup}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                />

                {/* Sticky Ticker below header */}
                <div className="fixed top-[64px] md:top-[72px] w-full z-40 animate-slide-down">
                    <MarketTicker isDarkMode={theme === 'dark'} />
                </div>

                {/* Added extra padding-top to account for the ticker height */}
                <main className="flex-grow pt-12">
                    {children}
                </main>

                <div className="scroll-hidden">
                    <Footer onNavigate={() => {}} />
                </div>
            </div>

            {/* Sticky WhatsApp Button */}
            <a 
                href="https://wa.me/919202101318" 
                target="_blank" 
                rel="noreferrer"
                className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:-translate-y-2 hover:shadow-green-500/30 z-40 flex items-center justify-center animate-fade-in delay-500 border-2 border-white dark:border-slate-900"
            >
                <Users size={24} />
            </a>

            <PopupModal 
                isOpen={isPopupOpen} 
                onClose={closePopup} 
            />
        </div>
    );
};

const App: React.FC = () => {
    return (
        <BrowserRouter>
            <PopupProvider>
                <Layout>
                    <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/live-market" element={<LiveMarketPage />} />
                    <Route path="/terminal" element={<LiveMarketPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/process" element={<ResearchProcessPage />} />
                    <Route path="/logic" element={<ResearchProcessPage />} />
                    <Route path="/performance" element={<PerformancePage />} />
                    <Route path="/metrics" element={<PerformancePage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/support" element={<ContactPage />} />
                    <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />
                    <Route path="/terms" element={<LegalPage type="terms" />} />
                    <Route path="/privacy" element={<LegalPage type="privacy" />} />
                    <Route path="/refund" element={<LegalPage type="refund" />} />
                    {/* Catch all - redirect to home */}
                    <Route path="*" element={<HomePage />} />
                    </Routes>
                </Layout>
            </PopupProvider>
        </BrowserRouter>
    );
};

export default App;
