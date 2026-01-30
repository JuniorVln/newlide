"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Quem Somos", href: "/quem-somos" },
    { name: "Produtos", href: "/produtos" },
    { name: "Oportunidade", href: "/oportunidade" },
    { name: "Contato", href: "/contato" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-500 ${scrolled
                ? "bg-midnight/80 backdrop-blur-xl py-3 shadow-2xl"
                : "bg-transparent py-6"
                }`}
        >
            {/* Infinite Fade Bottom Border */}
            <div className={`absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 relative">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0 relative z-20 group">
                        <div className="relative h-14 w-48 md:w-60 transition-transform duration-300 group-hover:scale-105">
                            <Image
                                src="/Assets/Logo/logo-branca.png"
                                alt="New Life Logo"
                                fill
                                className="object-contain object-left drop-shadow-lg"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop Menu - Centered Links */}
                    <div className="hidden md:flex absolute inset-x-0 justify-center items-center pointer-events-none">
                        <div className="flex items-center space-x-1 pointer-events-auto bg-midnight-light/50 backdrop-blur-md px-6 py-2 rounded-full border border-white/5 shadow-lg shadow-black/20">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-300 hover:text-white px-5 py-2 rounded-full transition-all duration-300 text-xs font-bold tracking-widest uppercase hover:bg-white/5 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] relative group overflow-hidden"
                                >
                                    <span className="relative z-10">{link.name}</span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Right Side - CTA Button */}
                    <div className="hidden md:block relative z-20">
                        <Link
                            href="/oportunidade"
                            className="bg-gradient-gold text-midnight px-8 py-3 rounded-full font-bold text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Seja Consultor
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden relative z-20">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-300 hover:text-white focus:outline-none p-2 rounded-lg hover:bg-white/5 transition-colors"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-midnight/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-4 pt-4 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-gray-300 hover:text-gold-start block px-4 py-3 rounded-xl hover:bg-white/5 text-base font-medium transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-6 pb-2">
                                <Link
                                    href="/oportunidade"
                                    onClick={() => setIsOpen(false)}
                                    className="block w-full bg-gradient-gold text-midnight px-6 py-4 rounded-xl font-bold text-center shadow-lg active:scale-95 transition-transform"
                                >
                                    Seja Consultor
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
