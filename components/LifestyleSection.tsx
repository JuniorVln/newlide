"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Counter = ({ from, to }: { from: number; to: number }) => {
    const [count, setCount] = useState(from);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = from;
            const end = to;
            const duration = 2000; // 2 seconds
            const incrementTime = duration / (end - start);

            const timer = setInterval(() => {
                start += 1;
                setCount(start);
                if (start === end) clearInterval(timer);
            }, incrementTime);

            return () => clearInterval(timer);
        }
    }, [isInView, from, to]);

    return <span ref={ref}>{count}</span>;
};

export default function LifestyleSection() {
    return (
        <section className="py-24 bg-midnight-light relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2"
                    >
                        <span className="text-gold-start font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
                            Equilíbrio & Bem-Estar
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                            Recupere a Energia para <br />
                            <span className="text-gradient-gold">Viver Plenamente</span>
                        </h2>
                        <p className="text-gray-300 text-lg mb-10 leading-relaxed font-light">
                            Não se trata apenas de produtos, mas de um estilo de vida. A New Life te convida a despertar sua melhor versão, com mais disposição, foco e vitalidade para conquistar seus sonhos.
                        </p>

                        <Link
                            href="/produtos"
                            className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-midnight bg-white rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            <span className="flex items-center gap-2">
                                Começar Minha Transformação
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2"
                    >
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4 mt-12">
                                {/* Woman Training Image (Kept as requested) */}
                                <div className="relative h-64 rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
                                    <Image
                                        src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80"
                                        alt="Lifestyle Yoga Exercise"
                                        fill
                                        className="object-cover hover:scale-110 transition-transform duration-700"
                                    />
                                </div>
                                {/* Animated Counter Box */}
                                <div className="relative h-48 rounded-2xl overflow-hidden border border-white/5 shadow-2xl glass-premium flex items-center justify-center">
                                    <div className="text-center p-4">
                                        <span className="block text-5xl md:text-6xl font-bold text-white mb-2 drop-shadow-md">
                                            +<Counter from={0} to={50} />k
                                        </span>
                                        <span className="text-sm md:text-base text-gold-start font-bold uppercase tracking-widest block w-full">Vidas Impactadas</span>
                                    </div>
                                    <div className="absolute inset-0 bg-gold-start/5 animate-pulse" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                {/* Entrepreneur/Business Image (Replaces Gold Circle Box) */}
                                <div className="relative h-48 rounded-2xl overflow-hidden border border-white/5 shadow-2xl group">
                                    <Image
                                        src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80" // Modern business team
                                        alt="Empreendedorismo e Sucesso"
                                        fill
                                        className="object-cover hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 to-transparent" />
                                    <div className="absolute bottom-3 left-4">
                                        <span className="text-white text-xs font-bold uppercase tracking-wider">Negócios</span>
                                    </div>
                                </div>
                                {/* Modern Kitchen Image (Replaces Couple training) */}
                                <div className="relative h-64 rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
                                    <Image
                                        src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80" // Modern Kitchen with fruit
                                        alt="Cozinha Saudável e Moderna"
                                        fill
                                        className="object-cover hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent" />
                                    <div className="absolute bottom-4 left-4">
                                        <span className="text-white text-xs font-bold uppercase tracking-wider">Nutrição Diária</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
