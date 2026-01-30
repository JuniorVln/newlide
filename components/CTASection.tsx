"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CTASection() {
    return (
        <section className="py-32 relative overflow-hidden">
            {/* Background Image - Cinematic Happy Family */}
            <div className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&q=80"
                    alt="Família feliz correndo na grama"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Heavy Dark Overlay for contrasting text */}
                <div className="absolute inset-0 bg-midnight/80 backdrop-blur-[2px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" />
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight drop-shadow-xl">
                        Seu Futuro Começa com uma <br />
                        <span className="text-gradient-gold">Decisão Estratégica.</span>
                    </h2>

                    <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
                        Não estamos apenas vendendo produtos. Estamos construindo um legado de saúde e liberdade financeira. Você vem com a gente?
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/oportunidade"
                            className="group relative px-10 py-5 bg-gradient-gold rounded-full text-midnight font-bold text-lg shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:shadow-[0_0_60px_rgba(212,175,55,0.6)] hover:scale-105 transition-all duration-300"
                        >
                            <span className="flex items-center gap-3">
                                Quero Ser Consultor
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </span>
                            <div className="absolute inset-0 rounded-full bg-white/20 blur opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>

                        <Link
                            href="/produtos"
                            className="px-10 py-5 bg-white/10 border border-white/20 rounded-full text-white font-medium text-lg hover:bg-white/20 hover:border-gold-start/30 transition-all duration-300 backdrop-blur-md shadow-lg"
                        >
                            Ver Catálogo
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
