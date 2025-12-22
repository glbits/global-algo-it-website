import React, { useEffect, useRef } from 'react';

interface MarketTickerProps {
  isDarkMode: boolean;
}

const MarketTicker: React.FC<MarketTickerProps> = ({ isDarkMode }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.innerHTML = ''; // Clear existing scripts
      
      const script = document.createElement('script');
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "symbols": [
          { "proName": "NSE:NIFTY", "title": "Nifty 50" },
          { "proName": "NSE:BANKNIFTY", "title": "Bank Nifty" },
          { "proName": "BSE:SENSEX", "title": "Sensex" },
          { "proName": "NSE:RELIANCE", "title": "Reliance" },
          { "proName": "NSE:HDFCBANK", "title": "HDFC Bank" },
          { "proName": "NSE:INFY", "title": "Infosys" },
          { "proName": "NSE:TATASTEEL", "title": "Tata Steel" },
          { "proName": "NSE:SBIN", "title": "SBI" },
          { "proName": "FX_IDC:USDINR", "title": "USD/INR" }
        ],
        "showSymbolLogo": true,
        "isTransparent": false,
        "displayMode": "adaptive",
        "colorTheme": isDarkMode ? "dark" : "light",
        "locale": "in"
      });
      containerRef.current.appendChild(script);
    }
  }, [isDarkMode]);

  return (
    <div className="tradingview-widget-container w-full h-12 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 transition-colors duration-300">
      <div className="tradingview-widget-container__widget" ref={containerRef}></div>
    </div>
  );
};

export default MarketTicker;