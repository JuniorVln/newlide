"use client";

import { motion } from "framer-motion";
import { Users, Globe, Award, TrendingUp } from "lucide-react";

const stats = [
    {
        id: 1,
        label: "Vidas Transformadas",
        value: "+50k",
        icon: Users,
        description: "Pessoas impactadas por nossos produtos"
    },
    {
        id: 2,
        label: "Consultores Ativos",
        value: "+2.500",
        icon: Globe,
        description: "Empreendedores em 12 estados"
    },
    {
        id: 3,
        label: "Reconhecimento",
        value: "Top 3",
        icon: Award,
        description: "Marca de maior crescimento em 2025"
    },
    {
        id: 4,
        label: "Crescimento Médio",
        value: "210%",
        icon: TrendingUp,
        description: "Crescimento anual de consultores"
    }
];

export default function StatsSection() {
    return (
        <section className="py-20 relative overflow-hidden bg-midnight">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-start/5 rounded-full blur-[100px]" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="relative group p-6 rounded-2xl glass-card text-center"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-gold p-[1px]">
                                <div className="w-full h-full bg-midnight rounded-xl flex items-center justify-center">
                                    <stat.icon className="w-6 h-6 text-gold-start" />
                                </div>
                            </div>

                            <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 font-serif tracking-tight">
                                {stat.value}
                            </h3>
                            <p className="text-gold-start font-medium text-lg mb-2">
                                {stat.label}
                            </p>
                            <p className="text-sm text-gray-400">
                                {stat.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
