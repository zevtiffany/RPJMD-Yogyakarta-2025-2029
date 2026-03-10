"use client";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

export default function Anggaran({ anggaranData }) {
    if (!anggaranData) return null;

    // Formatting utility
    const formatT = (val) => {
        if (val === 0) return '-';
        if (Math.abs(val) >= 1e12) return (val / 1e12).toFixed(2).replace('.', ',') + ' T';
        if (Math.abs(val) >= 1e9) return (val / 1e9).toFixed(1).replace('.', ',') + ' M';
        return val.toLocaleString('id-ID');
    };

    // 1. Setup Data Pagu Per Misi (Bar Chart)
    const paguMisiLabels = Object.keys(anggaranData.pagu_per_misi || {});
    const paguMisiValues = Object.values(anggaranData.pagu_per_misi || {});

    const barData = {
        labels: paguMisiLabels,
        datasets: [
            {
                label: 'Nilai Pagu (Rp)',
                data: paguMisiValues,
                backgroundColor: '#0d9488', // bg-teal-custom
                borderRadius: 4,
            },
        ],
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: (ctx) => `Rp ${formatT(ctx.raw)}`,
                },
            },
        },
        scales: {
            y: {
                ticks: {
                    callback: (value) => formatT(value),
                },
                grid: { color: 'rgba(0,0,0,0.05)' }
            },
            x: {
                grid: { display: false }
            }
        },
    };

    // 2. Setup Data Proporsi Belanja (Doughnut Chart)
    const belanjaLabels = Object.keys(anggaranData.jenis_belanja || {});
    const belanjaValues = Object.values(anggaranData.jenis_belanja || {});
    const totalBelanja = belanjaValues.reduce((a, b) => a + b, 0);

    const doughnutData = {
        labels: belanjaLabels,
        datasets: [
            {
                data: belanjaValues,
                backgroundColor: ['#2563eb', '#0d9488', '#d97706', '#64748b'],
                borderWidth: 0,
                hoverOffset: 10,
            },
        ],
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom', labels: { padding: 20 } },
            tooltip: {
                callbacks: {
                    label: (ctx) => {
                        const val = ctx.raw;
                        const percentage = ((val / totalBelanja) * 100).toFixed(1) + '%';
                        return ` ${percentage} (Rp ${formatT(val)})`;
                    },
                },
            },
        },
        cutout: '70%',
    };

    return (
        <section id="anggaran" className="py-24 bg-slate-100 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl text-navy font-bold font-serif mb-4 flex justify-center items-center gap-3">
                        <span className="w-12 h-1 bg-rpjmd-blue rounded"></span>
                        Pagu Pendanaan
                        <span className="w-12 h-1 bg-rpjmd-blue rounded"></span>
                    </h2>
                    <p className="text-silver text-lg">Distribusi alokasi pendanaan berdasarkan Misi dan Jenis Belanja (2025-2029)</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Pagu Per Misi Chart */}
                    <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col h-[500px]">
                        <h3 className="text-xl font-bold text-navy mb-6 font-serif">Pagu Anggaran per Misi (5 Tahun)</h3>
                        <div className="flex-grow relative">
                            <Bar data={barData} options={barOptions} />
                        </div>
                    </div>

                    {/* Proporsi Belanja Chart */}
                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col h-[500px]">
                        <h3 className="text-xl font-bold text-navy mb-6 font-serif text-center">Proporsi Jenis Belanja</h3>
                        <div className="flex-grow relative flex items-center justify-center">
                            <Doughnut data={doughnutData} options={doughnutOptions} />

                            {/* Inner Center Content */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-[-30px]">
                                <div className="text-sm text-silver font-semibold uppercase tracking-wider mb-1">Total</div>
                                <div className="text-2xl font-bold text-navy">{formatT(totalBelanja)}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
