import dynamic from 'next/dynamic';

// Next.js dynamic import untuk menghindari error SSR 'window is not defined' di Leaflet
const MapWidget = dynamic(() => import('@/components/ui/MapWidget'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[400px] bg-slate-100 rounded-2xl flex items-center justify-center animate-pulse border-4 border-white shadow-inner">
            <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-rpjmd-blue border-t-transparent rounded-full animate-spin"></div>
                <span className="text-silver font-medium text-sm">Memuat Peta Interaktif...</span>
            </div>
        </div>
    )
});

export default function PetaKemantren() {
    return (
        <section id="peta" className="py-24 bg-white relative">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="flex flex-col md:flex-row gap-12 items-center">

                    <div className="w-full md:w-1/3">
                        <h2 className="text-4xl text-navy font-bold font-serif mb-6 leading-tight">
                            Peta Sosial<br />
                            <span className="text-teal-custom">Demografi</span>
                        </h2>
                        <div className="w-12 h-1 bg-rpjmd-blue rounded mb-6"></div>

                        <p className="text-silver text-lg mb-8 leading-relaxed">
                            Sebaran interaktif target populasi, isu kemiskinan dan tingkat prevalensi stunting berbasis 14 Kemantren di Kota Yogyakarta.
                        </p>

                        <div className="bg-slate-50 border border-slate-100 p-6 rounded-xl shadow-sm">
                            <h4 className="font-bold text-navy mb-4">Statistik Global Area</h4>
                            <ul className="space-y-3">
                                <li className="flex justify-between items-center text-sm border-b border-slate-200 pb-2">
                                    <span className="text-slate-600">Total Populasi</span>
                                    <span className="font-bold text-rpjmd-blue">400,000+</span>
                                </li>
                                <li className="flex justify-between items-center text-sm border-b border-slate-200 pb-2">
                                    <span className="text-slate-600">Angka Kemiskinan</span>
                                    <span className="font-bold text-gold">6.50 %</span>
                                </li>
                                <li className="flex justify-between items-center text-sm">
                                    <span className="text-slate-600">Wilayah Rawan</span>
                                    <span className="px-2 py-0.5 bg-red-100 text-red-600 rounded text-xs font-bold">2 Kemantren</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="w-full md:w-2/3 h-[400px] rounded-2xl shadow-xl shadow-slate-200/50 relative overflow-hidden bg-slate-50 p-2 border border-slate-100">
                        <MapWidget />
                    </div>

                </div>
            </div>
        </section>
    );
}
