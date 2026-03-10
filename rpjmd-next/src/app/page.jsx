"use client";

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

// Impor Bagian Komponen
import Hero from '@/components/sections/Hero';
import IsuStrategis from '@/components/sections/IsuStrategis';
import Problematika from '@/components/sections/Problematika';
import VisiMisi from '@/components/sections/VisiMisi';
import TujuanSasaran from '@/components/sections/TujuanSasaran';
import ProgramPrioritas from '@/components/sections/ProgramPrioritas';
import IndikatorKinerja from '@/components/sections/IndikatorKinerja';
import Anggaran from '@/components/sections/Anggaran';
import APBDTahunan from '@/components/sections/APBDTahunan';
import PetaKemantren from '@/components/sections/PetaKemantren';


export default function Home() {
    const [data, setData] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/data.json')
            .then(res => res.json())
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                console.error("Gagal memuat data:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-navy flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-rpjmd-blue border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!data) return <div className="p-8 text-center text-red-500 font-bold">Gagal memuat Database JSON RPJMD.</div>;

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar onSearch={setSearchQuery} />

            <main className="flex-grow pt-[80px]"> {/* Memberi ruang bagi Navbar statik */}
                <Hero />
                <IsuStrategis isuData={data.isu_strategis} />
                <Problematika masalahData={data.permasalahan} />
                <VisiMisi visiData={data.visi} misiData={data.misi} />

                <IndikatorKinerja makroData={data.indikator_makro} />
                <TujuanSasaran tocData={data.tujuan_sasaran} />

                <ProgramPrioritas
                    programData={data.program}
                    misiData={data.misi}
                    searchQuery={searchQuery}
                />

                <Anggaran anggaranData={data.anggaran} />

                {/* Kontainer tambahan untuk tabel APBD agar tidak terlalu melebar */}
                <div className="bg-slate-100 pb-24">
                    <div className="container mx-auto px-6 max-w-7xl">
                        <APBDTahunan tahunanData={data.anggaran.tahunan} />
                    </div>
                </div>

                <PetaKemantren />
            </main>

            <Footer />
        </div>
    );
}
