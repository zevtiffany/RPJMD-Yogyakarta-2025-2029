export default function IndikatorKinerja({ makroData }) {
    if (!makroData || makroData.length === 0) return null;

    return (
        <section id="makro" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-block px-4 py-1.5 bg-rpjmd-blue/10 text-rpjmd-blue font-bold rounded-full mb-4 text-sm tracking-wider uppercase">
                        BAB IV
                    </div>
                    <h2 className="text-4xl text-navy font-bold font-serif mb-4 flex justify-center items-center gap-3">
                        Indikator Kinerja Makro
                    </h2>
                    <p className="text-silver text-lg">Proyeksi target pencapaian kinerja makro pembangunan daerah Kota Yogyakarta pada akhir periode RPJMD (2029).</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-10 justify-center">
                    {makroData.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 hover:-translate-y-2 transition-transform duration-300 text-center flex flex-col items-center border border-slate-100"
                        >
                            <div className="w-20 h-20 bg-teal-custom/10 rounded-full mb-6 flex items-center justify-center">
                                {/* We just use an empty circle to replicate the minimalist previous design */}
                            </div>

                            <h3 className="text-xl font-bold text-navy mb-8 w-full">{item.indikator}</h3>

                            <div className="mt-auto w-full bg-slate-50 rounded-xl p-6 border border-slate-100">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-silver text-sm font-medium">Awal:</span>
                                    <span className="text-slate-600 font-bold">{item.awal} {item.satuan}</span>
                                </div>
                                <div className="flex justify-between items-center border-t border-slate-200 pt-4">
                                    <span className="text-silver text-sm font-medium">Target 2029:</span>
                                    <span className="text-teal-custom font-bold text-lg">{item.target_2029} {item.satuan}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
