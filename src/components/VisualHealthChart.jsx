import React, { useState } from 'react';

const VisualHealthChart = () => {
    const [seoScore, setSeoScore] = useState(65);
    const [aioScore, setAioScore] = useState(40);

    return (
        <section className="my-10">
            <h2 className="text-xl font-bold text-[#121223] border-b-2 border-[#FF9D2A] mb-6 uppercase tracking-tight">
                Strategy Readiness Overview
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* SEO Progress */}
                <div className="space-y-2">
                    <div className="flex justify-between items-end">
                        <span className="font-bold text-[#121223]">Foundational SEO</span>
                        <span className="text-[#FF9D2A] font-black text-xl">{seoScore}%</span>
                    </div>
                    <div className="h-4 w-full bg-gray-100 rounded-full border border-[#121223] overflow-hidden">
                        <div
                            className="h-full bg-[#121223] transition-all duration-500"
                            style={{ width: `${seoScore}%` }}
                        ></div>
                    </div>
                    <p className="text-[10px] uppercase text-gray-500 tracking-widest">Technical Health & Keyword Alignment</p>
                    <input
                        type="range" min="0" max="100" value={seoScore}
                        onChange={(e) => setSeoScore(e.target.value)}
                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FF9D2A] print:hidden"
                    />
                </div>

                {/* AIO Progress */}
                <div className="space-y-2">
                    <div className="flex justify-between items-end">
                        <span className="font-bold text-[#121223]">AIO Visibility</span>
                        <span className="text-[#FF9D2A] font-black text-xl">{aioScore}%</span>
                    </div>
                    <div className="h-4 w-full bg-orange-50 rounded-full border border-[#FF9D2A] overflow-hidden">
                        <div
                            className="h-full bg-[#FF9D2A] transition-all duration-500"
                            style={{ width: `${aioScore}%` }}
                        ></div>
                    </div>
                    <p className="text-[10px] uppercase text-gray-500 tracking-widest">LLM Indexing & Citation Readiness</p>
                    <input
                        type="range" min="0" max="100" value={aioScore}
                        onChange={(e) => setAioScore(e.target.value)}
                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#121223] print:hidden"
                    />
                </div>
            </div>

            <div className="mt-6 p-4 bg-[#121223] text-white text-xs rounded-lg text-center">
                <strong>Strategic Note:</strong> A higher AIO score correlates directly with brand citations in AI Search Engines like Perplexity and ChatGPT.
            </div>
        </section>
    );
};

export default VisualHealthChart;
