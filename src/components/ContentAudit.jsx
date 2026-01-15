import React, { useState } from 'react';

const ContentAudit = () => {
    const [contentStatus, setContentStatus] = useState({
        titleMeta: false,
        headerTags: false,
        internalLinking: false,
        duplicateContent: false,
    });

    const toggleStatus = (key) => {
        setContentStatus((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const auditItems = [
        { key: 'titleMeta', label: 'Title Tags & Meta Descriptions', desc: 'Keyword-optimized and compelling click-through prompts.' },
        { key: 'headerTags', label: 'Header Tags (H1, H2, etc.)', desc: 'Proper hierarchy and semantic structure.' },
        { key: 'internalLinking', label: 'Internal Linking Strategy', desc: 'Supporting topical authority and link equity distribution.' },
        { key: 'duplicateContent', label: 'Duplicate Content Issues', desc: 'Ensuring unique value across all indexed pages.' },
    ];

    return (
        <section className="my-10">
            <h2 className="text-xl font-bold text-[#121223] border-b-2 border-[#FF9D2A] mb-6 uppercase tracking-tight">
                4. Content & On-Page SEO
            </h2>

            <div className="space-y-8">
                {/* Content Optimization Checklist */}
                <div className="border-2 border-navy rounded-[15px_15px_225px_15px/15px_225px_15px_255px] p-8 bg-white shadow-sm">
                    <h3 className="font-bold text-navy uppercase text-sm mb-6 tracking-widest border-l-4 border-orange pl-3">Optimization Checklist</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                        {auditItems.map((item) => (
                            <div
                                key={item.key}
                                className="flex items-center justify-between py-3 border-b border-dashed border-gray-200"
                            >
                                <div className="flex flex-col">
                                    <span className="font-bold text-navy text-xs">{item.label}</span>
                                    <span className="text-[10px] text-gray-400 italic leading-tight">{item.desc}</span>
                                </div>

                                <button
                                    onClick={() => toggleStatus(item.key)}
                                    className={`px-3 py-1 rounded text-[10px] font-black transition-all border-2 ${contentStatus[item.key]
                                            ? 'bg-green-500 border-green-500 text-white'
                                            : 'bg-white border-navy/10 text-navy/30 hover:border-navy/30'
                                        }`}
                                >
                                    {contentStatus[item.key] ? 'OPTIMIZED' : ' PENDING '}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Text Areas for Detailed Analysis */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border-2 border-navy rounded-xl p-6 bg-orange-50/20">
                        <label className="block font-bold text-navy mb-2 uppercase text-[10px] tracking-widest">Primary & Secondary Keywords:</label>
                        <textarea
                            className="w-full p-4 border-2 border-dashed border-orange/30 rounded-lg focus:outline-none bg-white/50 text-sm"
                            rows="4"
                            placeholder="List targeted keywords and their intent..."
                        ></textarea>
                    </div>
                    <div className="border-2 border-navy rounded-xl p-6 bg-navy text-white">
                        <label className="block font-bold text-orange mb-2 uppercase text-[10px] tracking-widest">Keyword Ranking Analysis:</label>
                        <textarea
                            className="w-full p-4 border border-white/10 rounded-lg focus:outline-none bg-white/5 text-sm"
                            rows="4"
                            placeholder="Identify current rankings for target pages..."
                        ></textarea>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContentAudit;
