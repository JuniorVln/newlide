"use client";

import Link from "next/link";
import { CheckCircle, DollarSign, Globe, TrendingUp, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";

const slides = [
    {
        title: "Baixo Investimento",
        subtitle: "ACESSIBILIDADE NA ENTRADA",
        text: "Comece seu negócio próprio com um kit acessível e alto potencial de retorno imediato. O risco é mínimo, a oportunidade é gigante.",
        image: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&q=80",
        id: 1,
    },
    {
        title: "Plano de Carreira",
        subtitle: "CRESCIMENTO CONSTANTE",
        text: "Sistema de graduação meritocrático com prêmios, viagens e bônus. Aqui, seu esforço é diretamente recompensado com ascensão real.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80",
        id: 2,
    },
    {
        title: "Suporte Total",
        subtitle: "MENTORIA E EDUCAÇÃO",
        text: "Acesso à Universidade New Life, treinamentos semanais e materiais de apoio. Você nunca estará sozinho nesta jornada.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80",
        id: 3,
    },
    {
        title: "Expansão Global",
        subtitle: "SEM FRONTEIRAS",
        text: "Uma marca em constante crescimento. Construa sua rede em todo o Brasil e prepare-se para nossa expansão internacional.",
        image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80",
        id: 4,
    },
    {
        title: "Pronto para Mudar?",
        subtitle: "O MOMENTO É AGORA",
        text: "Não espere o momento perfeito. Cadastre-se e receba o contato de um de nossos líderes.",
        image: "https://images.unsplash.com/photo-1533227297464-601705844960?auto=format&fit=crop&q=80", // Success/Meeting
        isCTA: true,
        id: 5,
    },
];

const HorizontalScrollCarousel = () => {
    const targetRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]); // -80% because we have 5 slides and we want to show the last one fully. 100/5 = 20% width each. Moving 4 slots = 80%.

    const scrollNext = () => {
        window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    };

    const scrollPrev = () => {
        window.scrollBy({ top: -window.innerHeight, behavior: 'smooth' });
    };

    return (
        <section ref={targetRef} className="relative h-[500vh] bg-neutral-900">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                <motion.div style={{ x }} className="flex">
                    {slides.map((slide) => (
                        <div key={slide.id} className="relative h-screen w-screen flex-shrink-0">
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ backgroundImage: `url(${slide.image})` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/80 to-transparent" />
                                <div className="absolute inset-0 bg-black/40" />
                            </div>

                            {/* Content */}
                            <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center">
                                <div className="max-w-4xl">
                                    <div className="flex items-center gap-4 mb-6">
                                        <span className="h-[2px] w-16 md:w-24 bg-gold-start"></span>
                                        <span className="text-gold-start uppercase tracking-[0.3em] text-sm md:text-base font-bold shadow-black drop-shadow-md">
                                            {slide.subtitle}
                                        </span>
                                    </div>
                                    <h2 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight drop-shadow-xl">
                                        {slide.title}
                                    </h2>
                                    <p className="text-xl md:text-2xl text-gray-200 border-l-4 border-white/20 pl-6 max-w-2xl drop-shadow-md mb-12">
                                        {slide.text}
                                    </p>

                                    {slide.isCTA ? (
                                        <Link
                                            href="/contato"
                                            className="px-10 py-5 bg-gradient-gold text-midnight font-bold rounded-full text-lg hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] hover:scale-105 transition-all duration-300 inline-block"
                                        >
                                            FAZER CADASTRO AGORA
                                        </Link>
                                    ) : (
                                        <Link
                                            href="/contato"
                                            className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full hover:bg-white hover:text-midnight transition-colors inline-block"
                                        >
                                            Saiba Mais
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Navigation Controls (Floating) */}
                <div className="absolute bottom-12 right-12 flex gap-4 z-20">
                    <button
                        onClick={scrollPrev}
                        className="w-16 h-16 rounded-full border border-white/20 bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-midnight transition-all group"
                        title="Anterior"
                    >
                        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <button
                        onClick={scrollNext}
                        className="w-16 h-16 rounded-full border border-white/20 bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-midnight transition-all group"
                        title="Próximo"
                    >
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default function OpportunityPage() {
    return (
        <div className="bg-midnight min-h-screen text-white">
            {/* Hero Opportunity */}
            <section className="relative py-32 text-center container mx-auto px-4 pb-48">
                <h1 className="text-4xl md:text-7xl font-serif font-bold mb-8">
                    Seu Sucesso <br /><span className="text-gradient-gold">Começa Aqui</span>
                </h1>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
                    Role para baixo e descubra como transformamos vidas através do empreendedorismo.
                </p>
                <div className="animate-bounce mt-10">
                    <ArrowRight className="w-6 h-6 rotate-90 mx-auto text-gold-start" />
                </div>
            </section>

            <HorizontalScrollCarousel />

        </div>
    );
}
