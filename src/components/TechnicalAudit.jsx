import React, { useState } from 'react';

const TechnicalAudit = () => {
    const [techStatus, setTechStatus] = useState({
        metaTags: false,
        altTags: false,
        urlStructure: false,
        canonicalTags: false,
        schemaMarkup: false,
        mobileFriendly: false,
        httpsSecurity: false,
    });

    const toggleStatus = (key) => {
        setTechStatus((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const auditItems = [
        { key: 'metaTags', label: 'Meta Tags (Titles & Descriptions)', desc: 'Existence and length of unique meta tags.' },
        { key: 'altTags', label: 'Image Alt Tags', desc: 'Descriptive text for accessibility and SEO.' },
        { key: 'urlStructure', label: 'SEO-Friendly URL Structure', desc: 'Clean, logical, and keyword-rich URLs.' },
        { key: 'canonicalTags', label: 'Canonical Tags', desc: 'Preventing duplicate content issues via canonicalization.' },
        { key: 'schemaMarkup', label: 'Schema Markup (Structured Data)', desc: 'Rich snippets and entity clarity for search engines.' },
        { key: 'mobileFriendly', label: 'Mobile-Friendliness', desc: 'Responsive design and performance on mobile devices.' },
        { key: 'httpsSecurity', label: 'HTTPS Security Status', desc: 'Secure connection via SSL certificate.' },
    ];

    return (
        <section className="my-10">
            <h2 className="text-xl font-bold text-[#121223] border-b-2 border-[#FF9D2A] mb-6 uppercase tracking-tight">
                3. Technical SEO Audit
            </h2>

            <div className="border-2 border-navy rounded-2xl p-8 bg-white shadow-sm overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange/5 rounded-full -mr-16 -mt-16 border-2 border-dashed border-orange/20"></div>

                <div className="space-y-4">
                    {auditItems.map((item) => (
                        <div
                            key={item.key}
                            className="flex items-center justify-between py-4 border-b border-dashed border-gray-200 last:border-0"
                        >
                            <div className="flex flex-col">
                                <span className="font-bold text-[#121223]">{item.label}</span>
                                <span className="text-xs text-gray-400 font-medium italic">{item.desc}</span>
                            </div>

                            <button
                                onClick={() => toggleStatus(item.key)}
                                className={`w-10 h-10 flex items-center justify-center rounded-lg text-xl transition-all duration-200 border-2 ${techStatus[item.key]
                                        ? 'bg-green-50 border-green-500 text-green-600'
                                        : 'bg-red-50 border-red-200 text-red-300 opacity-60'
                                    }`}
                            >
                                {techStatus[item.key] ? '✅' : '❌'}
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-10 p-6 bg-navy text-white rounded-xl">
                    <label className="block font-bold mb-3 uppercase text-xs tracking-widest text-orange">Technical Optimization Notes:</label>
                    <textarea
                        className="w-full p-4 border border-white/20 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange bg-white/5 text-sm placeholder:text-white/20"
                        rows="3"
                        placeholder="Add specific technical recommendations here..."
                    ></textarea>
                </div>
            </div>
        </section>
    );
};

export default TechnicalAudit;
