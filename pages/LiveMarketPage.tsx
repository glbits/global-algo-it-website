import React, { useEffect, useRef, useState } from 'react';
import { Plus, X, TrendingUp, TrendingDown, Target, Eye, EyeOff } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

interface WatchlistItem {
  symbol: string;
  sentiment: 'bullish' | 'bearish';
  target: string;
}

const LiveMarketPage: React.FC = () => {
  // Detect theme from document
  const [isDarkMode, setIsDarkMode] = useState(() => 
    document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    return () => observer.disconnect();
  }, []);
  const chartRef = useRef<HTMLDivElement>(null);
  const marketDataRef = useRef<HTMLDivElement>(null);
  const newsRef = useRef<HTMLDivElement>(null);

  // Watchlist State with migration for legacy string arrays
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('userWatchlist');
      if (!saved) return [
        { symbol: 'NSE:RELIANCE', sentiment: 'bullish', target: '5%' },
        { symbol: 'NSE:TCS', sentiment: 'bearish', target: '2%' }
      ];
      
      const parsed = JSON.parse(saved);
      // Migrate old string array to new object format
      if (Array.isArray(parsed) && typeof parsed[0] === 'string') {
        return parsed.map((s: string) => ({ symbol: s, sentiment: 'bullish', target: '' }));
      }
      return parsed;
    } catch (e) {
      return [
        { symbol: 'NSE:RELIANCE', sentiment: 'bullish', target: '5%' },
        { symbol: 'NSE:TCS', sentiment: 'bearish', target: '2%' }
      ];
    }
  });

  const [newSymbol, setNewSymbol] = useState('');
  const [sentiment, setSentiment] = useState<'bullish' | 'bearish'>('bullish');
  const [target, setTarget] = useState('');
  const [showChart, setShowChart] = useState(true);

  // Persist Watchlist
  useEffect(() => {
    localStorage.setItem('userWatchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const handleAddSymbol = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSymbol.trim()) return;
    
    // Auto-uppercase and simple formatting
    let symbol = newSymbol.trim().toUpperCase();
    if (!symbol.includes(':')) {
      symbol = `NSE:${symbol}`;
    }

    if (!watchlist.some(item => item.symbol === symbol)) {
      setWatchlist(prev => [{ symbol, sentiment, target: target ? `${target}%` : '' }, ...prev]);
    }
    setNewSymbol('');
    setTarget('');
  };

  const handleRemoveSymbol = (symbolToRemove: string) => {
    setWatchlist(prev => prev.filter(item => item.symbol !== symbolToRemove));
  };

  // Load Advanced Chart Widget
  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.innerHTML = '';
      const script = document.createElement('script');
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "autosize": true,
        "symbol": "NASDAQ:AAPL",
        "interval": "D",
        "timezone": "Etc/UTC",
        "theme": isDarkMode ? "dark" : "light",
        "style": "1",
        "locale": "en",
        "enable_publishing": false,
        "allow_symbol_change": true,
        "support_host": "https://www.tradingview.com"
      });
      chartRef.current.appendChild(script);
    }
  }, [isDarkMode]);

  // Load Market Data Widget (Dynamic Watchlist)
  useEffect(() => {
    if (marketDataRef.current) {
      marketDataRef.current.innerHTML = '';
      const script = document.createElement('script');
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js";
      script.async = true;

      const customWatchlistGroup = {
        name: "My Watchlist",
        symbols: watchlist.map(item => ({ name: item.symbol }))
      };

      const defaultGroups = [
        {
          "name": "Global Indices",
          "originalName": "Indices",
          "symbols": [
            { "name": "FOREXCOM:SPXUSD", "displayName": "S&P 500" },
            { "name": "FOREXCOM:NSXUSD", "displayName": "US 100" },
            { "name": "FOREXCOM:DJI", "displayName": "Dow 30" },
            { "name": "INDEX:NKY", "displayName": "Nikkei 225" }
          ]
        },
        {
          "name": "Tech Giants",
          "symbols": [
            { "name": "NASDAQ:AAPL" },
            { "name": "NASDAQ:TSLA" },
            { "name": "NASDAQ:NVDA" },
            { "name": "NASDAQ:MSFT" },
            { "name": "NASDAQ:AMZN" },
            { "name": "NASDAQ:GOOGL" }
          ]
        }
      ];

      script.innerHTML = JSON.stringify({
        "width": "100%",
        "height": "550",
        "symbolsGroups": [customWatchlistGroup, ...defaultGroups],
        "showSymbolLogo": true,
        "isTransparent": false,
        "colorTheme": isDarkMode ? "dark" : "light",
        "locale": "en"
      });
      marketDataRef.current.appendChild(script);
    }
  }, [watchlist, isDarkMode]);

  // Load News Widget
  useEffect(() => {
    if (newsRef.current) {
      newsRef.current.innerHTML = '';
      const script = document.createElement('script');
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "feedMode": "market",
        "market": "crypto",
        "isTransparent": false,
        "displayMode": "regular",
        "width": "100%",
        "height": "500",
        "colorTheme": isDarkMode ? "dark" : "light",
        "locale": "en"
      });
      newsRef.current.appendChild(script);
    }
  }, [isDarkMode]);

  return (
    <div className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-6 min-h-screen animate-fade-in text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="scroll-hidden">
            <SectionTitle title="Live Terminal" subtitle="Global multi-asset data streams." />
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Chart Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-4 rounded-sm shadow-xl border border-slate-200 dark:border-slate-800 scroll-hidden delay-100 transition-colors">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 font-mono text-sm">
                  <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-500 animate-pulse"></span>
                  MAIN_CHART_VIEW
                </h3>
                <button 
                  onClick={() => setShowChart(!showChart)}
                  className="text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-500 transition-colors flex items-center gap-1 text-xs md:text-sm font-medium font-mono"
                >
                  {showChart ? (
                    <>
                      <EyeOff size={16} /> HIDE_GUI
                    </>
                  ) : (
                    <>
                      <Eye size={16} /> SHOW_GUI
                    </>
                  )}
                </button>
              </div>
              
              <div className={`transition-all duration-300 ease-in-out ${showChart ? 'h-[500px] opacity-100' : 'h-0 opacity-0 overflow-hidden'}`}>
                <div className="h-full w-full border border-slate-200 dark:border-slate-800 rounded-sm overflow-hidden relative" ref={chartRef}>
                  <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-sm font-mono">LOADING_MODULE...</div>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-100/90 dark:bg-slate-900/90 border-l-2 border-cyan-600 dark:border-cyan-500 p-4 rounded-sm text-xs font-mono text-cyan-700 dark:text-cyan-400 scroll-hidden delay-200 transition-colors backdrop-blur-sm">
              <strong>&gt; SYSTEM_MSG:</strong> Increased volatility detected in Crypto markets. Algorithm switching to defensive scalping mode.
            </div>

            {/* News Section */}
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-4 rounded-sm shadow-xl border border-slate-200 dark:border-slate-800 scroll-hidden delay-300 transition-colors">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 font-mono text-sm">
                GLOBAL_NEWS_FEED
              </h3>
              <div className="h-[500px] w-full border border-slate-200 dark:border-slate-800 rounded-sm overflow-hidden relative" ref={newsRef}>
                <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-sm font-mono">LOADING_FEED...</div>
              </div>
            </div>
          </div>

          {/* Sidebar - Watchlist */}
          <div className="lg:col-span-1">
             <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-4 rounded-sm shadow-xl border border-slate-200 dark:border-slate-800 h-full flex flex-col scroll-hidden delay-200 transition-colors">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 font-mono text-sm">WATCH_LIST</h3>
                
                {/* Watchlist Manager */}
                <div className="mb-6 bg-slate-50/50 dark:bg-slate-950/50 p-4 rounded-sm border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-semibold text-cyan-600 mb-2 uppercase tracking-wide font-mono">Input Ticker</div>
                  
                  <form onSubmit={handleAddSymbol} className="space-y-3 mb-4">
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={newSymbol}
                        onChange={(e) => setNewSymbol(e.target.value)}
                        placeholder="e.g. BTCUSD"
                        className="flex-1 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-sm px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-cyan-500 font-mono transition-all"
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <div className="flex bg-white dark:bg-slate-900 rounded-sm border border-slate-300 dark:border-slate-700 p-1 flex-1">
                        <button
                          type="button"
                          onClick={() => setSentiment('bullish')}
                          className={`flex-1 flex items-center justify-center p-1 rounded-sm text-[10px] font-bold transition-colors font-mono ${sentiment === 'bullish' ? 'bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400' : 'text-slate-500 hover:text-green-600 dark:hover:text-green-400'}`}
                        >
                          <TrendingUp size={12} className="mr-1" /> LONG
                        </button>
                        <button
                          type="button"
                          onClick={() => setSentiment('bearish')}
                          className={`flex-1 flex items-center justify-center p-1 rounded-sm text-[10px] font-bold transition-colors font-mono ${sentiment === 'bearish' ? 'bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400' : 'text-slate-500 hover:text-red-600 dark:hover:text-red-400'}`}
                        >
                          <TrendingDown size={12} className="mr-1" /> SHORT
                        </button>
                      </div>
                      
                      <div className="relative w-16">
                         <input 
                          type="number" 
                          value={target}
                          onChange={(e) => setTarget(e.target.value)}
                          placeholder="%"
                          className="w-full h-full text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-sm px-2 text-slate-900 dark:text-white outline-none focus:border-cyan-500 font-mono text-center"
                        />
                      </div>
                      
                      <button 
                        type="submit" 
                        className="bg-cyan-600 text-white px-3 rounded-sm hover:bg-cyan-500 transition-colors shadow-sm flex items-center justify-center"
                        title="Add Ticker"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </form>
                  
                  {watchlist.length > 0 && (
                    <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                      {watchlist.map(item => (
                        <div key={item.symbol} className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-2 flex items-center justify-between shadow-sm hover:border-cyan-500/50 transition-all animate-fade-in">
                          <div className="flex items-center gap-3">
                            <div className={`p-1.5 rounded-full ${item.sentiment === 'bullish' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-500' : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-500'}`}>
                              {item.sentiment === 'bullish' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                            </div>
                            <div>
                              <div className="font-bold text-xs text-slate-800 dark:text-slate-300 font-mono">{item.symbol.replace('NSE:', '')}</div>
                              {item.target && (
                                <div className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                                  <Target size={10} /> TP: {item.target}
                                </div>
                              )}
                            </div>
                          </div>
                          <button 
                            onClick={() => handleRemoveSymbol(item.symbol)} 
                            className="text-slate-400 hover:text-red-500 transition-colors p-1"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {watchlist.length === 0 && (
                     <div className="text-[10px] text-slate-500 italic text-center py-4 border border-dashed border-slate-300 dark:border-slate-800 rounded-sm font-mono">
                       &gt; LIST EMPTY
                     </div>
                  )}
                </div>

                <div className="flex-1 min-h-[500px] border-t border-slate-200 dark:border-slate-800 pt-4">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-semibold px-1 font-mono">DATA_STREAM_01</div>
                  <div ref={marketDataRef} className="h-full">
                    {/* Widget loads here */}
                    <div className="flex items-center justify-center h-full text-slate-600 text-sm font-mono">LOADING_STREAM...</div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMarketPage;