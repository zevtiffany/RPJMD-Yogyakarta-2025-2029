"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar({ onSearch }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        if (onSearch) {
            onSearch(e.target.value);
        }
    };

    const navLinks = [
        { name: 'Beranda', href: '#hero' },
        { name: 'Isu Strategis', href: '#isu' },
        { name: 'Permasalahan', href: '#permasalahan' },
        { name: 'Visi & Misi', href: '#visi-misi' },
        { name: 'Theory of Change', href: '#toc' },
        { name: 'Program', href: '#program' },
        { name: 'Anggaran', href: '#anggaran' },
    ];

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy/95 backdrop-blur-md shadow-lg py-3' : 'bg-navy py-4'
                    }`}
            >
                <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
                    {/* Logo Brand */}
                    <div className="flex items-center gap-4 text-white">
                        <div className="text-3xl bg-white/10 w-12 h-12 rounded-lg flex items-center justify-center">
                            🏛️
                        </div>
                        <div>
                            <div className="font-bold text-xl tracking-wide font-sans">RPJMD</div>
                            <div className="text-sm text-silver">Kota Yogyakarta 2025–2029</div>
                        </div>
                    </div>

                    {/* Hamburger Menu (Mobile) */}
                    <button
                        className="md:hidden text-white text-2xl focus:outline-none"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        ☰
                    </button>

                    {/* Desktop Nav Links */}
                    <ul className={`md:flex gap-6 items-center text-sm font-medium ${isMenuOpen ? 'absolute top-full left-0 w-full bg-navy/95 backdrop-blur-md flex-col py-4 px-6 border-b border-white/10 shadow-xl' : 'hidden'}`}>
                        {navLinks.map((link) => (
                            <li key={link.name} className="w-full md:w-auto text-center md:text-left my-2 md:my-0">
                                <Link
                                    href={link.href}
                                    className="block text-silver hover:text-white transition-colors py-2 md:py-0"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* Search Bar - Sticky below navbar */}
            <div className="fixed top-[72px] left-0 w-full z-40 bg-navy py-3 border-b-2 border-rpjmd-blue shadow-md">
                <div className="container mx-auto px-6 max-w-7xl relative">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-silver" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-3 border-none rounded-lg bg-navy-light text-white placeholder-silver focus:outline-none focus:ring-2 focus:ring-rpjmd-blue shadow-inner"
                            placeholder="Cari program, isu strategis, atau kata kunci (contoh: stunting, pendidikan)..."
                            value={searchQuery}
                            onChange={handleSearchChange}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
