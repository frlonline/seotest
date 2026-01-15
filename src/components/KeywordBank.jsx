import React, { useState } from 'react';

const KeywordBank = () => {
    const [keywords, setKeywords] = useState([
        { term: '', volume: '', difficulty: '', intent: 'Informational' }
    ]);

    const addRow = () => {
        setKeywords([...keywords, { term: '', volume: '', difficulty: '', intent: 'Informational' }]);
    };

    const updateKeyword = (index, field, value) => {
        const newKeywords = [...keywords];
        newKeywords[index][field] = value;
        setKeywords(newKeywords);
    };

    return (
        <section className="my-10 break-before-page">
            <h2 className="text-xl font-bold text-[#121223] border-b-2 border-[#FF9D2A] mb-4 uppercase">
                Appendix: Keyword Strategy Bank
            </h2>
            <p className="text-sm text-gray-600 mb-6">
                The following keywords have been identified as primary targets for foundational growth and AIO visibility.
            </p>

            <div className="border-2 border-[#121223] rounded-lg overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-[#121223] text-white">
                        <tr>
                            <th className="p-3 text-sm">Target Keyword / Phrase</th>
                            <th className="p-3 text-sm">Est. Volume</th>
                            <th className="p-3 text-sm">Difficulty</th>
                            <th className="p-3 text-sm">Search Intent</th>
                        </tr>
                    </thead>
                    <tbody>
                        {keywords.map((kw, index) => (
                            <tr key={index} className="border-b border-dashed border-gray-300">
                                <td className="p-2">
                                    <input
                                        type="text"
                                        placeholder="e.g., SEO Services"
                                        className="w-full bg-transparent focus:outline-none focus:text-[#FF9D2A]"
                                        value={kw.term}
                                        onChange={(e) => updateKeyword(index, 'term', e.target.value)}
                                    />
                                </td>
                                <td className="p-2">
                                    <input
                                        type="text"
                                        placeholder="1.2k"
                                        className="w-full bg-transparent focus:outline-none"
                                        value={kw.volume}
                                        onChange={(e) => updateKeyword(index, 'volume', e.target.value)}
                                    />
                                </td>
                                <td className="p-2">
                                    <input
                                        type="text"
                                        placeholder="Med"
                                        className="w-full bg-transparent focus:outline-none"
                                        value={kw.difficulty}
                                        onChange={(e) => updateKeyword(index, 'difficulty', e.target.value)}
                                    />
                                </td>
                                <td className="p-2">
                                    <select
                                        className="w-full bg-transparent focus:outline-none text-xs"
                                        value={kw.intent}
                                        onChange={(e) => updateKeyword(index, 'intent', e.target.value)}
                                    >
                                        <option>Informational</option>
                                        <option>Commercial</option>
                                        <option>Transactional</option>
                                        <option>Navigational</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Row Button - Hidden during print */}
            <button
                onClick={addRow}
                className="mt-4 text-sm font-bold text-[#FF9D2A] border-2 border-[#FF9D2A] px-4 py-2 rounded-full hover:bg-orange-50 print:hidden transition-colors"
            >
                + Add Keyword
            </button>
        </section>
    );
};

export default KeywordBank;
