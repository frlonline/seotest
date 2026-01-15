import React, { useState } from 'react';

const WebsiteOverview = ({ websiteUrl }) => {
    const [tools, setTools] = useState({
        gsc: false,
        ga: false,
        sitemap: false,
    });

    const toggleTool = (key) => {
        setTools((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <section className="my-10">
            <h2 className="text-xl font-bold text-[#121223] border-b-2 border-[#FF9D2A] mb-6 uppercase tracking-tight">
                2. Website Overview
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div className="border-2 border-navy rounded-xl p-6 bg-white shadow-sm">
                        <p className="text-xs font-bold text-navy/50 uppercase tracking-widest mb-1">Target Domain:</p>
                        <p className="text-lg font-bold text-orange truncate">{websiteUrl || 'www.yourwebsite.com'}</p>
                    </div>

                    <div className="border-2 border-navy rounded-xl p-6 bg-white shadow-sm">
                        <label className="block font-bold text-[#121223] mb-2 uppercase text-xs tracking-widest">Audit Summary:</label>
                        <textarea
                            className="w-full p-4 border-2 border-dashed border-[#FF9D2A] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9D2A] bg-orange-50/10 text-sm"
                            rows="4"
                            placeholder="High-level assessment of the site's health and technical status..."
                        ></textarea>
                    </div>
                </div>

                <div className="border-2 border-navy rounded-[15px_225px_15px_255px/255px_15px_225px_15px] p-8 bg-navy text-white shadow-lg">
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-6 border-b border-white/20 pb-2 text-orange">Google Tools Connection</h3>

                    <div className="space-y-4">
                        {[
                            { key: 'gsc', label: 'Google Search Console' },
                            { key: 'ga', label: 'Google Analytics' },
                            { key: 'sitemap', label: 'Sitemap Submitted' },
                        ].map((tool) => (
                            <div key={tool.key} className="flex items-center justify-between group">
                                <span className="text-sm font-medium">{tool.label}</span>
                                <button
                                    onClick={() => toggleTool(tool.key)}
                                    className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold transition-all ${tools[tool.key]
                                            ? 'bg-green-500 text-white'
                                            : 'bg-white/10 text-white/50 hover:bg-white/20'
                                        }`}
                                >
                                    {tools[tool.key] ? 'CONNECTED ✅' : 'NOT CONNECTED ❌'}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 text-[10px] text-white/40 uppercase tracking-widest leading-relaxed">
                        Note: Connection to Google Search Console and Analytics is critical for tracking baseline metrics and measuring growth.
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WebsiteOverview;
