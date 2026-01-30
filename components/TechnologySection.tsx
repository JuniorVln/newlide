"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function TechnologySection() {
    return (
        <section className="py-24 bg-midnight relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold-start/5 rounded-full blur-[100px]" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2"
                    >
                        <span className="text-gold-start font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
                            Inovação Científica
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                            O Futuro da Suplementação <br />
                            <span className="text-gradient-gold">Nanotecnológica</span>
                        </h2>
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed font-light">
                            Nossa tecnologia exclusiva de microencapsulação garante que os nutrientes sejam absorvidos onde seu corpo mais precisa. Diferente das cápsulas tradicionais, nossos compostos bioativos possuem <span className="text-white font-medium">biodisponibilidade até 300% superior</span>.
                        </p>

                        <ul className="space-y-4">
                            {[
                                "Absorção Rápida e Eficaz",
                                "Ingredientes 100% Naturais e Certificados",
                                "Fórmulas Desenvolvidas por Especialistas",
                                "Livre de Metais Pesados e Contaminantes"
                            ].map((item, index) => (
                                <li key={index} className="flex items-center text-gray-300">
                                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-4 border border-white/10 text-gold-start">
                                        <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                                    </div>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent z-10" />

                            <Image
                                src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80"
                                alt="Pesquisa Laboratorial New Life"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Float Card */}
                            <div className="absolute bottom-8 left-8 right-8 z-20 glass-premium p-6 rounded-2xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-white font-bold text-sm uppercase tracking-wider">Taxa de Absorção</span>
                                    <span className="text-gold-start font-bold text-xl drop-shadow-sm">98.5%</span>
                                </div>
                                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "98.5%" }}
                                        transition={{ delay: 0.5, duration: 1.5 }}
                                        className="h-full bg-gradient-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-12 -right-12 w-40 h-40 border border-white/5 rounded-full animate-spin-slow opacity-30" />
                        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-gold-start/20 rounded-full blur-2xl animate-pulse delay-700" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
