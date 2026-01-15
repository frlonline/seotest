import React, { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import ExecutiveSummary from './ExecutiveSummary';
import WebsiteOverview from './WebsiteOverview';
import TechnicalAudit from './TechnicalAudit';
import ContentAudit from './ContentAudit';
import AIOChecklist from './AIOChecklist';
import KeywordBank from './KeywordBank';
import VisualHealthChart from './VisualHealthChart';

const SEOReportApp = () => {
    const reportRef = useRef();
    const [clientName, setClientName] = useState("");
    const [websiteUrl, setWebsiteUrl] = useState("");

    // Logic to trigger the PDF download
    const handleDownload = useReactToPrint({
        contentRef: reportRef,
        documentTitle: `${clientName || 'Client'}_SEO_AIO_Report`,
    });

    return (
        <div className="min-h-screen bg-gray-100 py-10 selection:bg-orange selection:text-white">
            {/* Floating Action Button */}
            <div className="fixed bottom-8 right-8 z-50">
                <button
                    onClick={handleDownload}
                    className="bg-[#FF9D2A] hover:bg-[#e68a25] text-white font-bold py-4 px-8 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                    <span>📥</span> Download PDF Report
                </button>
            </div>

            {/* Report Paper Container */}
            <div
                ref={reportRef}
                className="bg-white w-[8.5in] mx-auto p-[0.5in] shadow-lg print:shadow-none print:m-0"
            >
                {/* Header */}
                <header className="bg-[#121223] text-white p-8 -mx-[0.5in] -mt-[0.5in] mb-10 border-b-8 border-[#FF9D2A] text-center">
                    <img
                        src="https://myteamtandem.com/assets/logo-white-BHPgLM2N.png"
                        alt="Tandem"
                        className="w-48 mx-auto mb-4"
                    />
                    <h1 className="text-xl uppercase tracking-widest font-light">SEO & AIO Audit Report</h1>
                </header>

                {/* Client Info Section */}
                <div className="border-2 border-[#121223] rounded-[255px_15px_225px_15px/15px_225px_15px_255px] p-6 mb-10 bg-white/50">
                    <input
                        type="text"
                        placeholder="[Client Name]"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="text-2xl font-bold w-full focus:outline-none border-b border-transparent focus:border-orange/30 bg-transparent"
                    />
                    <input
                        type="text"
                        placeholder="[Website URL]"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        className="text-[#FF9D2A] w-full mt-2 focus:outline-none bg-transparent font-medium"
                    />
                </div>

                {/* 1. Executive Summary */}
                <ExecutiveSummary />

                {/* 2. Website Overview */}
                <WebsiteOverview websiteUrl={websiteUrl} />

                {/* Visual Health Chart */}
                <VisualHealthChart />

                {/* 3. Technical SEO Audit */}
                <TechnicalAudit />

                {/* 4. Content & On-Page SEO */}
                <ContentAudit />

                {/* AIO Optimization Section */}
                <AIOChecklist />

                {/* Keyword Bank */}
                <KeywordBank />

                {/* Final Upsell Section */}
                <div className="mt-20 p-10 bg-gray-50 border-t-4 border-navy rounded-b-2xl">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="text-center md:text-left">
                            <h3 className="font-bold text-navy text-xl uppercase tracking-wider mb-2">Ready to scale?</h3>
                            <p className="text-sm text-gray-600 max-w-md">Our monthly SEO & AIO stewardship programs are designed for businesses looking to dominate both traditional and AI-driven search results.</p>
                        </div>
                        <a
                            href="https://myteamtandem.com/seo-services"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-orange hover:bg-orange-hover text-white font-black py-4 px-10 rounded-xl shadow-lg transition-all hover:-translate-y-1 block text-center"
                        >
                            EXPLORE SEO PACKAGES
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12">
                        {[
                            { title: 'Technical SEO Fixes', desc: 'Resolve crawl errors and site speed' },
                            { title: 'Content Creation', desc: 'Authority-building blog & page content' },
                            { title: 'Link Building', desc: 'High-authority backlink campaigns' },
                            { title: 'Local SEO', desc: 'GMB optimization and citations' },
                        ].map((service, i) => (
                            <div key={i} className="p-4 border border-navy/10 rounded-lg bg-white shadow-sm">
                                <p className="font-bold text-navy text-xs mb-1">{service.title}</p>
                                <p className="text-[10px] text-gray-400 leading-tight">{service.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-[10px] font-medium text-navy/30 uppercase tracking-[0.2em]">
                            © {new Date().getFullYear()} My Team Tandem | Visit <a href="https://myteamtandem.com" className="text-navy/50 hover:text-orange transition-colors">myteamtandem.com</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SEOReportApp;
