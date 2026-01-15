import React from 'react';

const ExecutiveSummary = () => {
    return (
        <section className="my-10">
            <h2 className="text-xl font-bold text-[#121223] border-b-2 border-[#FF9D2A] mb-6 uppercase tracking-tight">
                1. Executive Summary
            </h2>

            <div className="space-y-6">
                <div className="border-2 border-navy rounded-xl p-6 bg-white shadow-sm">
                    <label className="block font-bold text-[#121223] mb-2 uppercase text-xs tracking-widest">High-Level SEO Performance Overview:</label>
                    <textarea
                        className="w-full p-4 border-2 border-dashed border-[#FF9D2A] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9D2A] bg-orange-50/10 text-sm"
                        rows="3"
                        placeholder="Summarize the website's current SEO standing..."
                    ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border-2 border-navy rounded-xl p-4 bg-green-50/30">
                        <label className="block font-bold text-green-800 mb-2 uppercase text-[10px] tracking-widest">Key Strengths:</label>
                        <textarea
                            className="w-full p-2 border border-dashed border-green-300 rounded focus:outline-none bg-transparent text-xs"
                            rows="4"
                            placeholder="e.g., Strong brand authority, optimized core pages..."
                        ></textarea>
                    </div>
                    <div className="border-2 border-navy rounded-xl p-4 bg-red-50/30">
                        <label className="block font-bold text-red-800 mb-2 uppercase text-[10px] tracking-widest">Weaknesses:</label>
                        <textarea
                            className="w-full p-2 border border-dashed border-red-300 rounded focus:outline-none bg-transparent text-xs"
                            rows="4"
                            placeholder="e.g., Slow mobile load times, thin content..."
                        ></textarea>
                    </div>
                    <div className="border-2 border-navy rounded-xl p-4 bg-blue-50/30">
                        <label className="block font-bold text-blue-800 mb-2 uppercase text-[10px] tracking-widest">Opportunities:</label>
                        <textarea
                            className="w-full p-2 border border-dashed border-blue-300 rounded focus:outline-none bg-transparent text-xs"
                            rows="4"
                            placeholder="e.g., Untapped long-tail keywords, AIO potential..."
                        ></textarea>
                    </div>
                </div>

                <div className="border-2 border-[#121223] rounded-[255px_15px_225px_15px/15px_225px_15px_255px] p-6 bg-white shadow-sm">
                    <label className="block font-bold text-[#121223] mb-2 uppercase text-xs tracking-widest">Report Findings & Next Steps:</label>
                    <textarea
                        className="w-full p-4 border-b-2 border-dashed border-navy focus:outline-none bg-transparent text-sm"
                        rows="3"
                        placeholder="Define the immediate roadmap..."
                    ></textarea>
                </div>
            </div>
        </section>
    );
};

export default ExecutiveSummary;
