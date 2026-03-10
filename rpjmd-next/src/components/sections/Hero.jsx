import Link from 'next/link';

export default function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-navy via-navy-light to-navy w-full text-center">
            {/* Decorative background overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>

            {/* Radial gradient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rpjmd-blue/20 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm md:text-base mb-6 backdrop-blur-sm shadow-xl text-white">
                    <span>📋</span> Analisis Perencanaan Pembangunan Daerah
                </div>

                <h1 className="text-5xl md:text-7xl font-bold font-serif leading-tight mb-2 text-white tracking-tight drop-shadow-lg">
                    RPJMD<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-custom via-teal-custom to-blue-400">
                        Kota Yogyakarta
                    </span>
                </h1>

                <p className="text-2xl md:text-3xl font-medium text-silver tracking-widest mb-6">
                    2025 — 2029
                </p>

                <p className="max-w-2xl mx-auto text-silver/90 text-lg mb-12 leading-relaxed">
                    Rencana Pembangunan Jangka Menengah Daerah Kota Yogyakarta sebagai dokumen perencanaan
                    pembangunan lima tahun yang memuat visi, misi, tujuan, sasaran, strategi, arah kebijakan, dan program pembangunan daerah.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {[
                        { num: 5, label: "Misi Utama" },
                        { num: 3, label: "Tujuan Strategis" },
                        { num: 7, label: "Sasaran Daerah" },
                        { num: 6, label: "Isu Strategis" },
                        { num: 89.1, label: "IPM 2025" }
                    ].map((stat) => (
                        <div key={stat.label} className="bg-white/5 border border-white/10 backdrop-blur-md px-6 py-4 rounded-xl min-w-[140px] shadow-lg transform transition-transform hover:-translate-y-2 hover:bg-white/10">
                            <div className="text-3xl font-bold text-teal-custom drop-shadow-sm mb-1">{stat.num}</div>
                            <div className="text-xs text-silver tracking-wider uppercase font-semibold">{stat.label}</div>
                        </div>
                    ))}
                </div>

                <Link
                    href="#isu"
                    className="inline-block px-8 py-4 bg-gradient-to-r from-rpjmd-blue to-teal-custom text-white font-bold rounded-xl shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all"
                >
                    Mulai Eksplorasi &darr;
                </Link>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70 animate-pulse">
                <div className="w-6 h-10 border-2 border-silver rounded-full p-1 flex justify-center">
                    <div className="w-1.5 h-3 bg-silver rounded-full animate-bounce"></div>
                </div>
                <span className="text-xs tracking-[0.2em] text-silver font-semibold">SCROLL</span>
            </div>
        </section>
    );
}
