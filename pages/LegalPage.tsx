import React, { useEffect } from 'react';
import SectionTitle from '../components/SectionTitle';
import { PageType } from '../types';

interface LegalPageProps {
  type: PageType;
}

const LEGAL_CONTENT: Record<string, { title: string; content: string[] }> = {
    disclaimer: {
        title: 'Software Disclaimer & Risk Statement',
        content: [
            "**1. SOFTWARE PROVIDER STATUS**",
            "Global Algo IT is a technology development firm specializing in algorithmic trading software, APIs, and data analytics tools. We are **NOT** a registered investment advisor, broker-dealer, or financial institution in any jurisdiction.",
            "The software outputs, including signals, charts, and data points, are generated purely by mathematical models for educational and demonstrative purposes. They do not constitute financial advice, investment recommendations, or an offer to buy/sell any asset.",
            
            "**2. HIGH-RISK INVESTMENT WARNING**",
            "Trading in financial markets (Stocks, Forex, Crypto, Derivatives) involves a high degree of risk and may result in the loss of your entire capital. The use of automated trading software ('bots') introduces additional risks, including software failure, internet latency, and execution errors.",
            "By using this software, you acknowledge that you are solely responsible for your trading decisions and that Global Algo IT bears no liability for any financial losses incurred.",

            "**3. SIMULATED PERFORMANCE DISCLOSURE**",
            "Hypothetical or simulated performance results have certain limitations. Unlike an actual performance record, simulated results do not represent actual trading. No representation is being made that any account will or is likely to achieve profit or losses similar to those shown."
        ]
    },
    terms: {
        title: 'End User License Agreement (EULA)',
        content: [
            "**1. GRANT OF LICENSE**",
            "Global Algo IT grants you a revocable, non-exclusive, non-transferable, limited license to download, install, and use the Software solely for your personal, non-commercial purposes strictly in accordance with the terms of this Agreement.",

            "**2. RESTRICTIONS ON USE**",
            "You agree not to, and you will not permit others to: (a) license, sell, rent, lease, assign, distribute, transmit, host, outsource, disclose or otherwise commercially exploit the Software; (b) reverse engineer, decompile, decode, decrypt, disassemble, or derive any source code from the Software.",

            "**3. INTELLECTUAL PROPERTY**",
            "The Software, including without limitation all copyrights, patents, trademarks, trade secrets, and other intellectual property rights are, and shall remain, the sole and exclusive property of Global Algo IT.",

            "**4. TERMINATION**",
            "This Agreement is effective until terminated. Your rights under this Agreement will terminate automatically without notice from Global Algo IT if you fail to comply with any provision of this Agreement. Upon termination, you shall cease all use of the Software and delete all copies."
        ]
    },
    privacy: {
        title: 'Data Processing & Privacy Protocol',
        content: [
            "**1. DATA COLLECTION**",
            "We collect technical telemetry data to improve system stability. This includes: IP Addresses, Device IDs, Browser Types, and Operating System versions.",
            
            "**2. USER CREDENTIALS**",
            "We do not store your brokerage credentials. API Keys and Secrets used for automated execution are stored locally on your device or encrypted in transit using AES-256 standards.",

            "**3. THIRD-PARTY SHARING**",
            "We do not sell, trade, or rent Users' personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners."
        ]
    },
    refund: {
        title: 'License Refund Policy',
        content: [
            "**1. DIGITAL GOODS**",
            "Since Global Algo IT provides non-tangible, irrevocable digital goods (software licenses and API access keys), we do not issue refunds once the order is accomplished and the product is sent. As a customer, you are responsible for understanding this upon purchasing any item at our site.",

            "**2. EXCEPTIONS**",
            "We only make exceptions with this rule when the product appears to be not-as-described on a case-by-case basis at our sole discretion. The deadline for any refund claim is one week after the delivery date."
        ]
    }
};

const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
    const data = LEGAL_CONTENT[type] || LEGAL_CONTENT['disclaimer'];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [type]);
    
    return (
        <div className="pt-24 md:pt-32 pb-12 md:pb-20 px-6 min-h-screen animate-fade-in text-slate-800 dark:text-slate-300 transition-colors duration-300">
            <div className="max-w-5xl mx-auto bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-8 md:p-16 rounded-sm shadow-2xl border border-slate-200 dark:border-slate-800 transition-colors">
                <div className="scroll-hidden">
                    <SectionTitle title={data.title} />
                </div>
                
                <div className="prose prose-sm md:prose-base max-w-none text-slate-600 dark:text-slate-400 leading-relaxed text-justify font-mono">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 scroll-hidden delay-100">
                        <div className="text-xs text-cyan-600 uppercase tracking-widest font-bold">
                            DOC_ID: GLB-{type.toUpperCase()}-V4.2
                        </div>
                        <div className="text-xs text-slate-500 bg-slate-50 dark:bg-slate-950 px-3 py-1 rounded-sm border border-slate-200 dark:border-slate-800">
                            Last Updated: 2024-12-01
                        </div>
                    </div>

                    {data.content.map((paragraph, index) => (
                        <div key={index} className={`mb-8 group scroll-hidden delay-${(index % 3) * 100}`}>
                            {paragraph.split('**').map((part, i) => 
                                i % 2 === 1 ? (
                                    <h4 key={i} className="text-lg font-bold text-slate-900 dark:text-white mt-8 mb-4 block border-l-2 border-cyan-600 dark:border-cyan-500 pl-4 uppercase tracking-wider transition-colors">
                                        {part}
                                    </h4>
                                ) : (
                                    <span key={i} className="block mb-2">
                                        {part}
                                    </span>
                                )
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LegalPage;