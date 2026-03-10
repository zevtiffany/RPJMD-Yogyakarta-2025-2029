"use client";

import { useState } from 'react';

export default function TujuanSasaran({ tocData }) {
    const [activeTab, setActiveTab] = useState(0);

    if (!tocData || tocData.length === 0) return null;

    const activeTujuan = tocData[activeTab];

    return (
        <section id="toc" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl text-navy font-bold font-serif mb-4 flex justify-center items-center gap-3">
                        <span className="w-12 h-1 bg-rpjmd-blue rounded"></span>
                        Theory of Change: Tujuan & Sasaran
                        <span className="w-12 h-1 bg-rpjmd-blue rounded"></span>
                    </h2>
                    <p className="text-silver text-lg">Alur logika pembangunan yang saling berkaitan</p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">

                    {/* Tabs */}
                    <div className="flex bg-navy px-4 pt-4 border-b border-white/10 overflow-x-auto custom-scrollbar">
                        {tocData.map((tujuan, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveTab(index)}
                                className={`flex-shrink-0 px-8 py-4 font-bold text-lg rounded-t-xl transition-all border-b-4 border-transparent ${activeTab === index
                                        ? 'bg-white text-rpjmd-blue border-rpjmd-blue shadow-t-xl z-20 scale-105 origin-bottom'
                                        : 'text-silver hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {tujuan.id_tujuan}
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="p-8 md:p-12 min-h-[400px]">
                        <div className="mb-10 animate-fadeIn">
                            <div className="inline-block px-4 py-1.5 bg-rpjmd-blue/10 text-rpjmd-blue font-bold rounded-full mb-3 text-sm">
                                Tujuan Strategis ({activeTujuan.id_tujuan})
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold font-serif text-navy leading-relaxed">
                                {activeTujuan.tujuan}
                            </h3>
                        </div>

                        <div className="relative pl-6 md:pl-8 border-l-2 border-slate-200 ml-4 animate-slideUp space-y-8">
                            {activeTujuan.sasaran.map((sasaran, sIndex) => (
                                <div key={sIndex} className="relative transition-all duration-300 hover:ml-2">
                                    <div className="absolute -left-[35px] md:-left-[43px] top-1 w-6 h-6 md:w-8 md:h-8 bg-teal-custom text-white rounded-full flex items-center justify-center font-bold text-xs md:text-sm shadow-md ring-4 ring-white">
                                        {sasaran.id_sasaran.replace('S', '')}
                                    </div>
                                    <div className="bg-slate-50 border border-slate-100 p-6 rounded-xl hover:shadow-lg transition-shadow">
                                        <h4 className="text-xl font-bold text-navy mb-4 leading-tight">{sasaran.sasaran}</h4>

                                        {sasaran.indikator && Object.keys(sasaran.indikator).length > 0 && (
                                            <div className="mt-4 pt-4 border-t border-slate-200">
                                                <div className="text-xs text-silver font-bold uppercase mb-3 flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 bg-rpjmd-blue rounded-full"></span>
                                                    Indikator Kinerja
                                                </div>
                                                <ul className="space-y-2">
                                                    {Object.entries(sasaran.indikator).map(([key, value]) => (
                                                        <li key={key} className="flex flex-col sm:flex-row sm:justify-between text-sm py-1.5 border-b border-slate-100 last:border-0 hover:bg-slate-100/50 rounded px-2 transition-colors">
                                                            <span className="text-slate-600 font-medium">{key}</span>
                                                            <span className="text-teal-custom font-bold">{value}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
