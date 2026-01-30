"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Túlio Souza Freitas",
        title: "Imperial Black Diamond",
        image: "/Assets/Images/Foto do depoimento.jpeg",
        quote: "A New Life não é apenas uma empresa de suplementos. É uma escola de liderança e prosperidade. Aqui, encontrei a saúde que precisava e a liberdade financeira que sempre sonhei."
    },
    {
        id: 2,
        name: "Mariana Silva",
        title: "Double Diamond",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80",
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
    },
    {
        id: 3,
        name: "Carlos Mendes",
        title: "Royal Diamond",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80",
        quote: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident."
    }
];

export default function SocialProof() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    // Auto-advance
    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-24 relative overflow-hidden bg-[radial-gradient(circle_at_center,#0f172a_0%,#020617_100%)]">
            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="relative glass-premium rounded-3xl p-12 md:p-16 overflow-hidden">
                    {/* Decorative Top Border */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-gold opacity-50" />

                    <div className="flex items-center justify-between absolute top-1/2 -translate-y-1/2 left-4 right-4 z-20 pointer-events-none">
                        <button
                            onClick={prev}
                            className="p-2 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/5 transition-colors pointer-events-auto"
                        >
                            <ChevronLeft className="w-6 h-6 text-white" />
                        </button>
                        <button
                            onClick={next}
                            className="p-2 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/5 transition-colors pointer-events-auto"
                        >
                            <ChevronRight className="w-6 h-6 text-white" />
                        </button>
                    </div>

                    <div className="relative z-10">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col md:flex-row items-center gap-12"
                            >
                                <div className="w-40 h-40 md:w-56 md:h-56 relative flex-shrink-0">
                                    <div className="absolute inset-0 bg-gradient-gold rounded-full blur-md opacity-20 animate-pulse" />
                                    <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
                                        <Image
                                            src={testimonials[currentIndex].image}
                                            alt={`Depoimento de ${testimonials[currentIndex].name}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <div className="flex gap-1 mb-6 justify-center md:justify-start">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <svg key={star} className="w-5 h-5 text-gold-start fill-current drop-shadow-md" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>

                                    <blockquote className="text-xl md:text-2xl font-serif text-gray-200 leading-relaxed mb-8 italic font-light">
                                        "{testimonials[currentIndex].quote}"
                                    </blockquote>

                                    <div>
                                        <cite className="not-italic text-lg font-bold text-white block mb-1">
                                            {testimonials[currentIndex].name}
                                        </cite>
                                        <span className="text-gold-start font-medium text-xs tracking-widest uppercase bg-white/5 px-3 py-1 rounded-full border border-white/10">
                                            {testimonials[currentIndex].title}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Dots indicator */}
                    <div className="flex justify-center mt-8 gap-2">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-gold-start w-6" : "bg-white/20 hover:bg-white/40"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
