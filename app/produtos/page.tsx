"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useRef } from "react";

const products = [
    {
        id: 1,
        name: "BioBalance",
        fullName: "BioBalance Pro",
        category: "Saúde Intestinal",
        description: "Equilíbrio total da flora intestinal com tecnologia probiótica de liberação retardada.",
        price: "R$ 149,90",
        image: "/Assets/Products/biobalance_probitic_supplement_blue_bottle_mockup.png",
        color: "text-blue-500",
        bgGradient: "from-blue-900/20 to-transparent"
    },
    {
        id: 2,
        name: "ThermoGold",
        fullName: "ThermoActive Gold",
        category: "Metabolismo",
        description: "Acelerador metabólico natural para queima de gordura e energia explosiva.",
        price: "R$ 189,90",
        image: "/Assets/Products/thermo_active_gold_supplement_black_bottle_mockup.png",
        color: "text-amber-500",
        bgGradient: "from-amber-900/20 to-transparent"
    },
    {
        id: 3,
        name: "VitaSupreme",
        fullName: "VitaSupreme Daily",
        category: "Vitalidade",
        description: "O multivitamínico mais completo do mercado. Energia, imunidade e foco em uma dose.",
        price: "R$ 129,90",
        image: "/Assets/Products/vita_supreme_daily_supplement_green_bottle_mockup.png",
        color: "text-emerald-500",
        bgGradient: "from-emerald-900/20 to-transparent"
    },
    {
        id: 4,
        name: "NeuroFocus",
        fullName: "NeuroFocus Elite",
        category: "Performance Mental",
        description: "Nootrópico avançado para máxima concentração, memória e clareza mental.",
        price: "R$ 199,90",
        image: "/Assets/Products/neuro_focus_elite_supplement_purple_bottle_mockup.png",
        color: "text-purple-500",
        bgGradient: "from-purple-900/20 to-transparent"
    }
];

const ProductSection = ({ product, index }: { product: any, index: number }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

    return (
        <section ref={ref} className="min-h-screen relative flex items-center justify-center overflow-hidden py-24 border-b border-white/5">
            {/* Ambient Background */}
            <div className={`absolute inset-0 bg-gradient-radial ${product.bgGradient} opacity-30`} />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">

                    {/* Left Content (or Alternating) */}
                    <div className={`w-full md:w-1/3 order-2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-3 text-right items-end'}`}>
                        <motion.div
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col"
                        >
                            <span className={`text-sm font-bold tracking-[0.2em] uppercase mb-4 ${product.color}`}>
                                {product.category}
                            </span>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                                {product.fullName}
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
                                {product.description}
                            </p>
                            <div className="flex items-center gap-6">
                                <span className="text-2xl font-bold text-white">{product.price}</span>
                                <button className="group flex items-center gap-2 bg-white text-midnight px-8 py-3 rounded-full font-bold hover:bg-gold-start transition-all duration-300">
                                    <ShoppingBag size={18} />
                                    <span>Comprar</span>
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Center Image with Massive Text Behind */}
                    <div className="w-full md:w-1/3 order-1 md:order-2 relative h-[500px] flex items-center justify-center">
                        {/* Massive Background Text */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                            <h1 className="text-[12rem] md:text-[15rem] font-black text-white/[0.03] uppercase tracking-tighter leading-none whitespace-nowrap blur-sm">
                                {product.name}
                            </h1>
                        </div>

                        {/* Floating Product Image */}
                        <motion.div style={{ y, scale, opacity }} className="relative w-64 h-96 md:w-80 md:h-[500px] z-10">
                            <div className={`absolute inset-0 bg-gradient-to-b ${product.bgGradient} rounded-full blur-[60px] opacity-60`} />
                            <Image
                                src={product.image}
                                alt={product.fullName}
                                fill
                                className="object-cover rounded-3xl shadow-2xl z-20 hover:scale-105 transition-transform duration-700"
                            />
                            {/* Reflection/Shine effect */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/10 to-transparent opacity-50 z-30 pointer-events-none" />
                        </motion.div>
                    </div>

                    {/* Spacer for 3-column layout balance if needed, or empty div */}
                    <div className={`hidden md:block w-1/3 ${index % 2 === 0 ? 'order-3' : 'order-1'}`} />

                </div>
            </div>
        </section>
    );
};

export default function ProductsPage() {
    return (
        <div className="bg-midnight min-h-screen">
            {/* Header */}
            <div className="pt-32 pb-10 text-center">
                <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">
                    Coleção <span className="text-gradient-gold">New Life</span>
                </h1>
                <p className="text-gray-400 max-w-xl mx-auto">
                    Nutrição de alta performance para quem exige o melhor.
                </p>
            </div>

            <div className="flex flex-col">
                {products.map((product, index) => (
                    <ProductSection key={product.id} product={product} index={index} />
                ))}
            </div>
        </div>
    );
}
