import React, { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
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
                    <h1 className="text-xl uppercase tracking-widest font-light">Foundational SEO & AIO Strategy</h1>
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

                {/* Core Sections */}
                <section className="mb-10">
                    <h2 className="text-xl font-bold text-[#121223] border-b-2 border-[#FF9D2A] mb-4 uppercase">1. Strategy Introduction</h2>
                    <p className="italic text-gray-700 leading-relaxed">
                        "This report defines the SEO foundation and keyword strategy that all ongoing SEO work will follow. By integrating AI Optimization (AIO), we ensure visibility not just in traditional search, but in the evolving landscape of AI-driven answers."
                    </p>
                </section>

                {/* Visual Health Chart */}
                <VisualHealthChart />

                {/* The AIO Component */}
                <AIOChecklist />

                {/* Keyword Bank */}
                <KeywordBank />

                {/* Final Upsell Section */}
                <div className="mt-20 p-8 bg-gray-50 border-t-4 border-[#121223] text-center rounded-b-xl">
                    <h3 className="font-bold text-[#121223] mb-6 uppercase tracking-wider">Recommended Next Steps</h3>
                    <div className="flex justify-center gap-6">
                        <div className="p-6 border-2 border-[#FF9D2A] rounded-2xl bg-white w-1/2 shadow-sm hover:shadow-md transition-shadow">
                            <p className="font-bold text-lg mb-1 text-navy">Monthly Stewardship</p>
                            <p className="text-sm text-gray-600">Continuous SEO & AIO growth, monitoring, and proactive optimization.</p>
                        </div>
                        <div className="p-6 border-2 border-[#121223] rounded-2xl bg-white w-1/2 shadow-sm opacity-60">
                            <p className="font-bold text-lg mb-1 text-navy">Quarterly Maintenance</p>
                            <p className="text-sm text-gray-600">Foundational protection and periodic health checks.</p>
                        </div>
                    </div>
                    <p className="mt-8 text-xs font-medium text-navy/50 uppercase tracking-widest">
                        © {new Date().getFullYear()} My Team Tandem | Visit <a href="https://myteamtandem.com/seo-services" className="text-orange hover:underline">myteamtandem.com/seo-services</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SEOReportApp;
