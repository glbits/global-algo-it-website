import React from 'react';
import { Cpu, Globe, Zap, Server, Activity } from 'lucide-react';
import { ServiceData, TestimonialData, PerformanceData, StepData, FaqData } from './types';

export const TESTIMONIALS: TestimonialData[] = [
  { id: 1, name: "James Carter", role: "Quant Trader, London", text: "The latency on their HFT signals is unmatched. Global Algo IT's infrastructure allowed me to automate my execution workflow seamlessly." },
  { id: 2, name: "Hiroshi Tanaka", role: "Asset Manager, Tokyo", text: "We integrated their API into our proprietary dashboard. The predictive neural networks for Asian markets are frighteningly accurate." },
  { id: 3, name: "Elena Rodriguez", role: "Prop Desk, New York", text: "Unlike manual advisory services, this is pure data. The backtested results matched the live environment perfectly. True institutional grade." }
];

export const SERVICES: ServiceData[] = [
  {
    title: "HFT Alpha Bot",
    icon: <Zap className="w-8 h-8 text-cyan-500" />,
    desc: "Low-latency execution algorithms for intraday volatility.",
    features: ["Sub-millisecond latency", "Sentiment Analysis AI", "Auto-Hedge Protocols", "Dark Pool Logic"],
    price: "$199 / mo"
  },
  {
    title: "Neural Net Macro",
    icon: <Globe className="w-8 h-8 text-cyan-500" />,
    desc: "AI-driven positional strategies for global indices.",
    features: ["Global Macro Inputs", "Currency Correlation", "Multi-Timeframe Logic", "Risk-Adjusted Sizing"],
    price: "$349 / mo"
  },
  {
    title: "Quantum Portfolio",
    icon: <Server className="w-8 h-8 text-cyan-500" />,
    desc: "Long-term asset allocation based on quantitative modeling.",
    features: ["Factor Investing", "Variance Minimization", "Auto-Rebalancing", "Dividend Capture Algo"],
    price: "$999 / yr"
  }
];

export const RESEARCH_STEPS: StepData[] = [
  { title: "Data Ingestion", desc: "We ingest 5TB+ of tick-by-tick market data and alternative datasets (satellite, social sentiment) daily." },
  { title: "Algorithmic Backtesting", desc: "Strategies are run against 10 years of historical data to verify statistical significance and Sharpe Ratios." },
  { title: "Forward Testing", desc: "Paper trading in a live environment to measure slippage and latency impact." },
  { title: "AI Optimization", desc: "Machine learning models fine-tune parameters dynamically based on current volatility regimes." },
  { title: "Signal Execution", desc: "Final signals are pushed via API/Webhooks to client terminals instantly." }
];

export const PERFORMANCE_DATA: PerformanceData[] = [
  { month: "November 2025", calls: 1402, targets: 1150, sl: 252, accuracy: "82%" },
  { month: "October 2025", calls: 1350, targets: 1080, sl: 270, accuracy: "80%" },
  { month: "September 2025", calls: 1290, targets: 990, sl: 300, accuracy: "76%" },
  { month: "August 2025", calls: 1410, targets: 1120, sl: 290, accuracy: "79%" },
  { month: "July 2025", calls: 1380, targets: 1100, sl: 280, accuracy: "79%" },
  { month: "June 2025", calls: 1250, targets: 980, sl: 270, accuracy: "78%" },
  { month: "May 2025", calls: 1500, targets: 1200, sl: 300, accuracy: "80%" },
  { month: "April 2025", calls: 1450, targets: 1150, sl: 300, accuracy: "79%" },
  { month: "March 2025", calls: 1320, targets: 1050, sl: 270, accuracy: "79%" },
  { month: "February 2025", calls: 1280, targets: 990, sl: 290, accuracy: "77%" },
  { month: "January 2025", calls: 1400, targets: 1120, sl: 280, accuracy: "80%" },
  { month: "December 2024", calls: 1350, targets: 1080, sl: 270, accuracy: "80%" },
  { month: "November 2024", calls: 1420, targets: 1150, sl: 270, accuracy: "81%" },
  { month: "October 2024", calls: 1300, targets: 1000, sl: 300, accuracy: "76%" },
  { month: "September 2024", calls: 1350, targets: 1050, sl: 300, accuracy: "77%" },
  { month: "August 2024", calls: 1480, targets: 1200, sl: 280, accuracy: "81%" },
  { month: "July 2024", calls: 1300, targets: 1000, sl: 300, accuracy: "76%" }
];

export const FAQ_DATA: FaqData[] = [
  {
    question: "Is this a registered financial advisory?",
    answer: "No. Global Algo IT is a software and technology provider. We license algorithms and market analysis tools. We do not provide personalized financial advice or manage client funds."
  },
  {
    question: "Do I need coding knowledge to use the system?",
    answer: "No. Our 'Black Box' solutions are plug-and-play. You receive actionable signals via our dashboard or API without needing to write a single line of Python."
  },
  {
    question: "What markets does the algorithm cover?",
    answer: "Our systems are global. We cover NYSE, NASDAQ, LSE, and major Asian indices, along with specific modules for Forex and Crypto derivatives."
  },
  {
    question: "What is the system latency?",
    answer: "Our enterprise-tier data feeds have a latency of less than 20ms. However, end-user execution depends on your broker's API speed."
  },
  {
    question: "Is there a refund policy for the software license?",
    answer: "Due to the digital nature of the proprietary code and signals, all license fees are non-refundable once access keys are generated."
  }
];