export default function APBDTahunan({ tahunanData }) {
    if (!tahunanData || tahunanData.length === 0) return null;

    // Formatting utilities
    const formatT = (val) => {
        if (val === 0) return '-';
        if (Math.abs(val) >= 1e12) return (val / 1e12).toFixed(2).replace('.', ',') + ' T';
        if (Math.abs(val) >= 1e9) return (val / 1e9).toFixed(1).replace('.', ',') + ' M';
        return val.toLocaleString('id-ID');
    };

    const calculateSurplus = (year) => year.pendapatan - year.belanja_total;

    return (
        <div className="apbd-table-container mt-12 bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-10">
            <div className="text-center mb-10">
                <h3 className="text-2xl md:text-3xl font-bold font-serif text-navy mb-3">
                    Proyeksi Kapasitas Fiskal (2025-2029)
                </h3>
                <p className="text-silver text-lg">Estimasi Pendapatan dan Pembiayaan Daerah per Tahun</p>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200">
                <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-navy text-white">
                                <th className="py-5 px-6 font-semibold uppercase tracking-wider text-sm border-r border-white/10">Tahun</th>
                                <th className="py-5 px-6 font-semibold uppercase tracking-wider text-sm border-r border-white/10">Proyeksi Pendapatan</th>
                                <th className="py-5 px-6 font-semibold uppercase tracking-wider text-sm border-r border-white/10">Proyeksi Belanja</th>
                                <th className="py-5 px-6 font-semibold uppercase tracking-wider text-sm">Surplus / (Defisit)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            {tahunanData.map((year, index) => {
                                const deficit = calculateSurplus(year);
                                return (
                                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                                        <td className="py-5 px-6 text-navy font-bold text-lg border-r border-slate-100">
                                            {year.tahun}
                                        </td>
                                        <td className="py-5 px-6 font-medium text-teal-custom border-r border-slate-100">
                                            Rp {formatT(year.pendapatan)}
                                        </td>
                                        <td className="py-5 px-6 font-medium text-red-500 border-r border-slate-100">
                                            Rp {formatT(year.belanja_total)}
                                        </td>
                                        <td className="py-5 px-6 font-bold">
                                            {deficit < 0 ? (
                                                <span className="text-gold">({formatT(Math.abs(deficit))})</span>
                                            ) : (
                                                <span className="text-teal-custom">{formatT(deficit)}</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 text-sm italic text-center text-slate-500">
                Berdasarkan Tabel 176 RPJMD (Rp Triliun) — Angka di atas merupakan proyeksi makro berjenjang
            </div>
        </div>
    );
}
