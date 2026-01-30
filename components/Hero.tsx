"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-midnight">
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                >
                    {/* Reliable remote video source: Business Team (Mixkit) */}
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-business-team-working-together-at-a-table-4328-large.mp4" type="video/mp4" />
                </video>
                {/* Dark Overlay for Readability */}
                <div className="absolute inset-0 bg-midnight/60 backdrop-blur-[2px]" />

                {/* Gradient Overlay for Bottom blending */}
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/40" />
            </div>

            <div className="container mx-auto px-4 z-10 text-center relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="inline-block py-2 px-6 rounded-full bg-white/5 border border-white/10 text-gold-start text-xs font-bold tracking-[0.2em] uppercase mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                    >
                        Bem-vindo à Era da Alta Performance
                    </motion.div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-white leading-[1.1] mb-8 drop-shadow-2xl">
                        Nutrição Inteligente. <br />
                        <span className="text-gradient-gold font-bold relative inline-block">
                            Futuro Próspero.
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-gold-start opacity-50" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C2.00025 6.99997 23.6543 1.50005 102.002 2.50001C180.35 3.49997 198.003 7.49997 198.003 7.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-12 leading-relaxed font-light drop-shadow-md">
                        A <span className="text-white font-semibold">New Life</span> une a mais avançada biotecnologia nutricional com um modelo de negócios desenhado para sua liberdade.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/produtos"
                            className="group relative px-8 py-4 bg-gradient-gold rounded-full text-midnight font-bold shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-300 hover:-translate-y-1"
                        >
                            <span className="flex items-center gap-2">
                                Explorar Produtos
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                        <Link
                            href="/oportunidade"
                            className="px-8 py-4 bg-white/5 border border-white/10 rounded-full text-white font-medium hover:bg-white/10 hover:border-gold-start/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
                        >
                            Quero Empreender
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-start to-transparent opacity-50" />
            </motion.div>
        </section>
    );
}
