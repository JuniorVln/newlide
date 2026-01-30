"use client";

import { motion } from "framer-motion";
import { Activity, ShieldCheck, Zap, Globe, Leaf, Microscope } from "lucide-react";
import Image from "next/image";

const BentoItem = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className={`relative overflow-hidden rounded-3xl p-8 glass-card group ${className}`}
    >
        {children}
    </motion.div>
);

export default function BentoGridFeatures() {
    return (
        <section className="py-24 bg-midnight-light relative">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-gold-start font-semibold tracking-widest uppercase text-sm mb-4 block">
                        Por que New Life?
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
                        O Ecossistema da <br />
                        <span className="text-gradient-gold">Sua Melhor Versão.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto md:grid-rows-3 gap-6 max-w-7xl mx-auto h-auto md:h-[800px]">

                    {/* Item 1: Large Feature (Top Left) */}
                    <BentoItem className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-blue-900/20 to-midnight flex flex-col justify-between" delay={0.1}>
                        <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity z-10">
                            <Microscope size={120} />
                        </div>
                        <div className="relative z-20">
                            <div className="w-12 h-12 bg-gold-start/20 rounded-xl flex items-center justify-center mb-6">
                                <Activity className="text-gold-start" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Nanotecnologia Exclusiva</h3>
                            <p className="text-gray-400 leading-relaxed max-w-sm">
                                Nossos suplementos utilizam sistemas de entrega de nutrientes em nanoescala, garantindo absorção até 5x superior aos produtos tradicionais do mercado.
                            </p>
                        </div>
                        <div className="mt-8 relative h-48 w-full rounded-xl overflow-hidden border border-white/5 shadow-inner">
                            <Image
                                src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80"
                                alt="Nanotecnologia Celular"
                                fill
                                className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 via-transparent to-transparent" />
                            <div className="absolute bottom-4 left-4">
                                <span className="text-xs text-white bg-black/60 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-lg font-medium">
                                    Absorção Celular Otimizada
                                </span>
                            </div>
                        </div>
                    </BentoItem>

                    {/* Item 2: Business (Top Right) */}
                    <BentoItem className="md:col-span-2 md:row-span-1 bg-gradient-to-br from-blue-900/20 to-midnight" delay={0.2}>
                        <div className="flex flex-col h-full justify-between">
                            <div className="flex items-start justify-between">
                                <div className="max-w-md relative z-10">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 bg-gold-start/20 rounded-lg flex items-center justify-center">
                                            <Zap className="text-gold-start" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white">Plano de Carreira Acelerado</h3>
                                    </div>
                                    <p className="text-sm text-gray-400 mb-4">
                                        Conquiste sua independência financeira com um sistema que valoriza seu esforço.
                                    </p>
                                </div>
                            </div>

                            {/* Benefits List */}
                            <div className="grid grid-cols-3 gap-2">
                                {["Bonificações Trimestrais", "Viagens Exclusivas", "Mentoria de Líderes"].map((item, i) => (
                                    <div key={i} className="bg-white/5 rounded-lg p-2 text-center border border-white/5 backdrop-blur-sm">
                                        <span className="text-[10px] font-medium text-gray-300 block leading-tight">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </BentoItem>

                    {/* Item 3: Quality (Middle Right) */}
                    <BentoItem className="md:col-span-1 md:row-span-1 bg-gradient-to-br from-blue-900/20 to-midnight flex flex-col justify-between" delay={0.3}>
                        <div>
                            <ShieldCheck className="w-10 h-10 text-emerald-400 mb-4" />
                            <h3 className="text-lg font-bold text-white mb-2">Qualidade Comprovada</h3>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Processos rigorosos de controle de qualidade e certificações de segurança.
                            </p>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <span className="text-[10px] sm:text-xs font-bold text-white/50 border border-white/10 px-2 py-1 rounded">ANVISA</span>
                            <span className="text-[10px] sm:text-xs font-bold text-white/50 border border-white/10 px-2 py-1 rounded">GMP</span>
                            <span className="text-[10px] sm:text-xs font-bold text-white/50 border border-white/10 px-2 py-1 rounded">ISO 9001</span>
                        </div>
                    </BentoItem>

                    {/* Item 4: Global (Middle Right 2) */}
                    <BentoItem className="md:col-span-1 md:row-span-1 bg-gradient-to-br from-blue-900/20 to-midnight flex flex-col justify-between" delay={0.4}>
                        <div>
                            <Globe className="w-10 h-10 text-blue-400 mb-4" />
                            <h3 className="text-lg font-bold text-white mb-2">Logística Nacional</h3>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Centros de distribuição estratégicos para entregas ágeis em todo o Brasil.
                            </p>
                        </div>
                        <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 w-3/4 animate-pulse relative">
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                            </div>
                        </div>
                    </BentoItem>

                    {/* Item 5: Wide Bottom (Bottom Row) */}
                    <BentoItem className="md:col-span-4 md:row-span-1 group overflow-hidden relative" delay={0.5}>
                        {/* Background Image for Raw Materials */}
                        <div className="absolute inset-0 z-0">
                            <Image
                                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80"
                                alt="Ingredientes Naturais Premium"
                                fill
                                className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/80 to-transparent" />
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 items-center w-full relative z-10 h-full p-4">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">
                                    Matéria-Prima <span className="text-gold-start">Premium</span>
                                </h3>
                                <p className="text-gray-300 text-sm md:text-base max-w-lg">
                                    Selecionamos os ingredientes mais puros ao redor do mundo. Do Colágeno Hidrolisado importado aos compostos bioativos da Amazônia.
                                </p>
                            </div>
                            <div className="flex gap-4 justify-end opacity-50">
                                <Leaf className="w-12 h-12 text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                                <div className="h-12 w-[1px] bg-white/20" />
                                <div className="relative">
                                    <ShieldCheck className="w-12 h-12 text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" />
                                </div>
                            </div>
                        </div>
                    </BentoItem>

                </div>
            </div>
        </section>
    );
}
