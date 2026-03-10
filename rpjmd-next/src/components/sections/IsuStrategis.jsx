export default function IsuStrategis({ isuData }) {
    if (!isuData || isuData.length === 0) return null;

    const icons = ['👥', '📈', '🏛️', '🌱'];
    const borderColors = ['border-rpjmd-blue', 'border-teal-custom', 'border-gold', 'border-green-600'];

    return (
        <section id="isu" className="py-24 relative overflow-hidden bg-white">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl text-navy font-bold font-serif mb-4 flex justify-center items-center gap-3">
                        <span className="w-12 h-1 bg-rpjmd-blue rounded"></span>
                        Isu Strategis Pembangunan
                        <span className="w-12 h-1 bg-rpjmd-blue rounded"></span>
                    </h2>
                    <p className="text-silver text-lg">Fokus utama yang akan diselesaikan dalam kurun 5 tahun (2025-2029)</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {isuData.map((isu, index) => {
                        const borderColor = borderColors[index % borderColors.length];
                        const icon = icons[index % icons.length];

                        return (
                            <div
                                key={index}
                                className={`bg-white rounded-xl p-8 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-l border-r border-b border-slate-100 ${borderColor}`}
                            >
                                <div className="text-4xl mb-6 bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center shadow-sm">
                                    {icon}
                                </div>
                                <h3 className="text-xl font-bold text-navy mb-4 leading-tight">{isu.isu}</h3>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {isu.tags && isu.tags.map((tag, tIndex) => (
                                        <span
                                            key={tIndex}
                                            className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold tracking-wide border border-slate-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Decorative Blob */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-50 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/3"></div>
        </section>
    );
}
