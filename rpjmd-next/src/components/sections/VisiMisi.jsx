export default function VisiMisi({ visiData, misiData }) {
    if (!misiData || misiData.length === 0) return null;

    return (
        <section id="visi-misi" className="py-24 bg-navy text-white text-center relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay pointer-events-none"></div>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rpjmd-blue to-transparent"></div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <h2 className="text-4xl font-bold font-serif mb-8 text-white flex justify-center items-center gap-3">
                    <span className="w-12 h-1 bg-gold rounded"></span>
                    Visi & Misi Pembangunan
                    <span className="w-12 h-1 bg-gold rounded"></span>
                </h2>

                <div className="max-w-4xl mx-auto mb-20 bg-white/5 border border-white/10 p-10 rounded-2xl shadow-2xl backdrop-blur-sm relative">
                    <div className="absolute -top-4 -left-4 text-6xl text-gold/30">"</div>
                    <div className="absolute -bottom-8 -right-4 text-6xl text-gold/30">"</div>

                    <div className="text-gold font-bold text-xl mb-6 tracking-widest uppercase">
                        Visi Kota Yogyakarta 2025-2029
                    </div>
                    <h3 className="text-3xl md:text-4xl font-serif leading-snug drop-shadow-md">
                        "{visiData || 'Kota Yogyakarta yang Inklusif, Berbudaya, dan Maju Mewujudkan Kesejahteraan Bersama'}"
                    </h3>
                </div>

                <div className="text-left mb-8 text-xl font-medium text-silver pl-2 border-l-4 border-rpjmd-blue">
                    Terjemahan Visi ke dalam {misiData.length} Misi Strategis:
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                    {misiData.map((misi, index) => (
                        <div
                            key={index}
                            className="bg-navy-light/80 p-8 rounded-xl border border-white/10 hover:border-rpjmd-blue/50 hover:bg-navy-light transition-all duration-300 shadow-xl group"
                        >
                            <div className="text-gold font-bold text-5xl mb-4 font-serif group-hover:scale-110 transition-transform origin-left inline-block">
                                0{index + 1}
                            </div>
                            <h4 className="text-lg font-bold mb-4 leading-relaxed group-hover:text-rpjmd-blue transition-colors">
                                {misi}
                            </h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
