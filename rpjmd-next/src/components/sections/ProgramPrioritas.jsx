"use client";

import { useState, useMemo } from 'react';

export default function ProgramPrioritas({ programData, misiData, searchQuery = '' }) {
    const [activeMisi, setActiveMisi] = useState('Semua');

    const filteredPrograms = useMemo(() => {
        if (!programData) return [];

        // Convert to lowercase for case-insensitive search
        const query = searchQuery.toLowerCase().trim();

        return programData.filter((program) => {
            // 1. Filter by Misi Tab
            const matchesMisi = activeMisi === 'Semua' || `Misi ${program.misi}` === activeMisi;

            // 2. Filter by Search Query
            const matchesSearch = !query ||
                (program.nama && program.nama.toLowerCase().includes(query)) ||
                (program.opd && program.opd.toLowerCase().includes(query)) ||
                (program.misi && `misi ${program.misi}`.includes(query));

            return matchesMisi && matchesSearch;
        });
    }, [programData, activeMisi, searchQuery]);

    if (!programData) return null;

    return (
        <section id="program" className="py-24 bg-white relative">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b-2 border-slate-100 pb-6 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-4xl text-navy font-bold font-serif mb-4">Program Prioritas</h2>
                        <p className="text-silver text-lg">Daftar Program Pembangunan Kota Yogyakarta yang disusun berdasarkan 6 Misi utama.</p>
                    </div>
                    <div className="text-right">
                        <div className="text-4xl font-bold text-rpjmd-blue">{filteredPrograms.length}</div>
                        <div className="text-sm font-bold text-silver uppercase tracking-wider">Program Ditemukan</div>
                    </div>
                </div>

                {/* Misi Filters */}
                <div className="flex flex-wrap gap-3 mb-12">
                    <button
                        onClick={() => setActiveMisi('Semua')}
                        className={`px-6 py-2 rounded-full font-bold text-sm transition-all shadow-sm border ${activeMisi === 'Semua'
                            ? 'bg-navy text-white border-navy scale-105'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-rpjmd-blue hover:text-rpjmd-blue'
                            }`}
                    >
                        Semua Misi
                    </button>
                    {misiData && misiData.map((misi, index) => {
                        const misiId = `Misi ${index + 1}`;
                        return (
                            <button
                                key={index}
                                onClick={() => setActiveMisi(misiId)}
                                className={`px-6 py-2 rounded-full font-bold text-sm transition-all shadow-sm border ${activeMisi === misiId
                                    ? 'bg-rpjmd-blue text-white border-rpjmd-blue scale-105 shadow-md shadow-blue-500/20'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-rpjmd-blue hover:text-rpjmd-blue'
                                    }`}
                            >
                                {misiId}
                            </button>
                        );
                    })}
                </div>

                {/* Program Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPrograms.length > 0 ? (
                        filteredPrograms.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white border rounded-xl p-6 shadow-sm border-slate-100 hover:shadow-xl hover:border-rpjmd-blue/30 transition-all duration-300 flex flex-col group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full -z-10 group-hover:bg-blue-50 transition-colors"></div>

                                <span className="inline-block px-3 py-1 bg-teal-custom/10 text-teal-custom font-bold text-xs rounded-full mb-4 w-max">
                                    Misi {item.misi}
                                </span>

                                <h3 className="text-lg font-bold text-navy mb-2 leading-relaxed group-hover:text-rpjmd-blue transition-colors">
                                    {item.nama}
                                </h3>

                                <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-slate-600 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 w-max">
                                    <span className="text-rpjmd-blue">🏛️</span> {item.opd}
                                </div>

                                <p className="text-sm text-silver line-clamp-3 mb-6">
                                    {item.desc}
                                </p>

                                <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center">
                                    <div className="text-xs text-silver uppercase tracking-wider font-semibold">Pagu Anggaran</div>
                                    <div className="font-bold text-teal-custom">{item.pagu || '-'}</div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-16 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                            <div className="text-5xl mb-4">🔍</div>
                            <h3 className="text-xl font-bold text-navy mb-2">Program Tidak Ditemukan</h3>
                            <p className="text-silver">Coba ubah kata kunci pencarian atau filter misi yang sedang aktif.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
