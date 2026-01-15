import React, { useState } from 'react';

const AIOChecklist = () => {
    // State to manage the toggle for each AIO item
    const [aioStatus, setAioStatus] = useState({
        llmCrawlability: false,
        perplexityReadiness: false,
        visibilityAudit: false,
        entityRecognition: false,
        sentimentAnalysis: false,
        faqIntegration: false,
        topicalAuthority: false,
    });

    const toggleStatus = (key) => {
        setAioStatus((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const aioItems = [
        { key: 'llmCrawlability', label: 'LLM Crawlability', desc: 'Ensures AI agents (GPTBot, PerplexityBot) can index your content.' },
        { key: 'perplexityReadiness', label: 'Perplexity Readiness', desc: 'Content follows answer-first formatting for AI summaries.' },
        { key: 'visibilityAudit', label: 'LLM Visibility & Citation', desc: 'Tracking brand citations in AI-generated overviews.' },
        { key: 'entityRecognition', label: 'Entity Recognition (Schema)', desc: 'Structured data to help AI identify your business entities.' },
        { key: 'sentimentAnalysis', label: 'Natural Language Sentiment', desc: 'Monitoring how AI models describe your brand sentiment.' },
        { key: 'faqIntegration', label: 'Conversational FAQ Integration', desc: 'Addressing high-value "how-to" and "why" prompts.' },
        { key: 'topicalAuthority', label: 'Topical Authority Mapping', desc: 'Internal linking to signal deep expertise to LLMs.' },
    ];

    return (
        <section className="my-10">
            {/* Doodle Header Style */}
            <h2 className="text-2xl font-bold text-[#121223] border-b-4 border-[#FF9D2A] inline-block mb-6 uppercase tracking-wider">
                AIO: AI Optimization Status
            </h2>

            {/* Doodle-style Container */}
            <div className="border-2 border-[#121223] rounded-[255px_15px_225px_15px/15px_225px_15px_255px] p-8 bg-white shadow-sm">
                <div className="space-y-4">
                    {aioItems.map((item) => (
                        <div
                            key={item.key}
                            className="flex items-center justify-between py-3 border-b border-dashed border-gray-300 last:border-0"
                        >
                            <div className="flex flex-col">
                                <span className="font-bold text-[#121223]">{item.label}</span>
                                <span className="text-xs text-gray-500 italic">{item.desc}</span>
                            </div>

                            <button
                                onClick={() => toggleStatus(item.key)}
                                className={`w-12 h-12 flex items-center justify-center rounded-lg text-2xl transition-all duration-200 ${aioStatus[item.key] ? 'bg-green-100 border-2 border-green-500' : 'bg-red-50 border-2 border-red-300 opacity-50'
                                    }`}
                            >
                                {aioStatus[item.key] ? '✅' : '❌'}
                            </button>
                        </div>
                    ))}
                </div>

                {/* Fillable Recommendation for AIO */}
                <div className="mt-8">
                    <label className="block font-bold text-[#121223] mb-2 uppercase text-sm">AIO Strategic Recommendations:</label>
                    <textarea
                        className="w-full p-4 border-2 border-dashed border-[#FF9D2A] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9D2A] bg-orange-50/30"
                        rows="4"
                        placeholder="e.g., Optimize H2 headers on service pages to answer direct 'What is...' questions to increase Perplexity visibility."
                    ></textarea>
                </div>
            </div>
        </section>
    );
};

export default AIOChecklist;
