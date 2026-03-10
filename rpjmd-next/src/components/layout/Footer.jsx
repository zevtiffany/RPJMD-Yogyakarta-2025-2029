export default function Footer() {
    return (
        <footer className="bg-navy py-8 mt-auto border-t border-white/10 text-white">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex justify-between items-center flex-col md:flex-row gap-6">
                    <div className="flex items-center gap-3">
                        <div className="text-2xl bg-white/10 w-10 h-10 rounded-lg flex items-center justify-center">
                            🏛️
                        </div>
                        <div>
                            <div className="font-bold text-lg font-sans">Bappeda Kota Yogyakarta</div>
                            <div className="text-silver text-sm">Dokumen Perencanaan Pembangunan</div>
                        </div>
                    </div>

                    <div className="text-center md:text-right">
                        <div className="text-silver mb-1">
                            Sumber Data: <a href="https://ppid-files.jogjakota.go.id/assets/instansi/ppid-files/files/perda-rpjmd-kota-yogyakarta-2025-2029-19925.pdf" target="_blank" rel="noopener noreferrer" className="text-rpjmd-blue hover:text-white transition-colors underline">Perda RPJMD 2025-2029</a>
                        </div>
                        <div className="text-sm text-silver">
                            © {new Date().getFullYear()} Pemerintah Kota Yogyakarta. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
