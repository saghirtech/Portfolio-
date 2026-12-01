import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
];

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(false);
    const [visible] = useState(true);

    const handleLinkClick = () => {
        setOpenMenu(false);
    };

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ${visible ? 'translate-y-0' : '-translate-y-full'
                }`}
        >
            <nav className="flex items-center justify-between px-4 sm:px-6 py-4 bg-slate-950/90 backdrop-blur-md border-b border-white/10 text-white">
                {/* Brand */}
                <a href="#home" className="flex items-center space-x-2 shrink-0">
                    {/* <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-r from-pink-500 to-blue-500 font-bold text-sm text-white">
                        MS
                    </span> */}
                    <span className="text-lg sm:text-2xl font-semibold text-white">
                        Muhammad Saghir
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-6 font-semibold">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="hover:text-blue-400 transition-colors duration-300"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:block">
                    <a
                        href="#contact"
                        className="bg-linear-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-lg hover:opacity-90 transition-opacity duration-300"
                    >
                        Reach Out
                    </a>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                    type="button"
                    onClick={() => setOpenMenu((prev) => !prev)}
                    className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-400"
                // aria-label={openMenu ? 'Close menu' : 'Open menu'}
                // aria-expanded={openMenu}
                >
                    {openMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </nav>

            {/* Mobile Dropdown Menu */}
            {openMenu && (
                <div className="md:hidden bg-slate-950/95 backdrop-blur-md border-b border-white/10 px-4 pt-2 pb-6 text-white shadow-xl">
                    <div className="flex flex-col space-y-3 font-medium">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={handleLinkClick}
                                className="py-2.5 px-3 rounded-lg hover:bg-white/10 hover:text-blue-400 transition-colors duration-200"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={handleLinkClick}
                            className="mt-2 text-center bg-linear-to-r from-pink-500 to-blue-500 text-white px-5 py-2.5 rounded-full font-semibold shadow-lg hover:opacity-90 transition-opacity duration-300"
                        >
                            Reach Out
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;