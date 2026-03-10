export default function Problematika({ masalahData }) {
    if (!masalahData || masalahData.length === 0) return null;

    return (
        <section id="permasalahan" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl text-navy font-bold font-serif mb-4 flex justify-center items-center gap-3">
                        <span className="w-12 h-1 bg-rpjmd-blue rounded"></span>
                        Permasalahan Daerah
                        <span className="w-12 h-1 bg-rpjmd-blue rounded"></span>
                    </h2>
                    <p className="text-silver text-lg">Berdasarkan Standar Target Nasional dan Realisasi Capaian 2023</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {masalahData.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 shadow-md border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                        >
                            <div className="text-3xl mb-4 bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center border border-slate-100 shadow-sm">
                                📑
                            </div>

                            <h3 className="text-lg font-bold text-navy mb-6 leading-snug flex-grow">
                                {item.masalah}
                            </h3>

                            <div className="mt-auto pt-4 border-t border-slate-100 space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-silver uppercase tracking-wider text-xs font-semibold">Target</span>
                                    <span className="font-bold text-navy">{item.target}</span>
                                </div>

                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-silver uppercase tracking-wider text-xs font-semibold">Realisasi</span>
                                    <span className="font-bold text-teal-custom px-2 py-1 bg-teal-custom/10 rounded">{item.realisasi}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
