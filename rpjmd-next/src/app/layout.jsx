import './globals.css';

export const metadata = {
    title: 'RPJMD Kota Yogyakarta 2025–2029',
    description: 'Analisis lengkap RPJMD Kota Yogyakarta 2025-2029 (Visi, Misi, Isu Strategis, Program & Kinerja Makro)',
};

export default function RootLayout({ children }) {
    return (
        <html lang="id" className="scroll-smooth">
            <body>
                {children}
            </body>
        </html>
    );
}
