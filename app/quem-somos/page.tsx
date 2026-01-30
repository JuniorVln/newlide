import Image from "next/image";
import { Award, Heart, Lightbulb } from "lucide-react";

export const metadata = {
    title: "Quem Somos | New Life",
    description: "Conheça a história e os fundadores da New Life.",
};

export default function AboutPage() {
    return (
        <div className="bg-midnight min-h-screen pb-20">
            {/* Header */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-midnight z-0" />
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
                        Nossa <span className="text-gradient-gold">História</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-gray-300 text-lg">
                        Uma década de excelência, evoluindo para transformar vidas através da saúde e do empreendedorismo.
                    </p>
                </div>
            </section>

            {/* Founders Section - Premium Overlap Layout */}
            <section className="container mx-auto px-4 mb-32 relative">
                <div className="flex flex-col lg:flex-row items-center justify-center relative">
                    {/* Image Column */}
                    <div className="w-full lg:w-7/12 relative z-0">
                        {/* Decorative background element behind image */}
                        <div className="absolute top-10 -left-10 w-full h-full bg-gold-start/10 rounded-3xl blur-3xl -z-10" />

                        <div className="relative aspect-[3/4] md:aspect-[4/3] lg:aspect-[3/4] lg:h-[700px] w-full rounded-3xl overflow-hidden border border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                            <Image
                                src="/Assets/Images/Fundadores.jpeg"
                                alt="Fundadores New Life - Anne & Rico Cavalcante"
                                fill
                                className="object-cover"
                                priority
                            />
                            {/* Overlay gradient on image for better integration */}
                            <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent" />
                        </div>
                    </div>

                    {/* Content Card - Overlapping */}
                    <div className="w-full lg:w-1/2 relative z-10 mt-[-100px] lg:mt-0 lg:ml-[-100px]">
                        <div className="glass-premium p-10 md:p-14 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-3xl bg-midnight/60">
                            <span className="text-gold-start font-bold tracking-[0.2em] uppercase text-xs mb-6 block flex items-center gap-2">
                                <span className="w-8 h-[1px] bg-gold-start"></span>
                                Liderança Visionária
                            </span>

                            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
                                Anne & Rico <br />
                                <span className="text-gray-400 italic font-light">Cavalcante</span>
                            </h2>

                            <div className="space-y-6 text-gray-300 leading-relaxed font-light text-lg">
                                <p>
                                    Com mais de <strong className="text-white font-medium">10 anos de experiência</strong> no mercado de saúde e bem-estar, Anne e Rico construíram a New Life com a visão de democratizar o acesso à nutrição de alta performance.
                                </p>
                                <p>
                                    Sua transição estratégica para o <strong className="text-white font-medium">Marketing Multinível (MMN)</strong> não foi apenas uma decisão de negócios, mas um compromisso em criar oportunidades reais de prosperidade para milhares de famílias brasileiras.
                                </p>
                            </div>

                            {/* Decorative Signature or Quote */}
                            <div className="mt-10 pt-8 border-t border-white/5">
                                <p className="text-white/60 font-serif italic text-sm">
                                    "Nosso legado é construído em cada vida transformada."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission / Vision / Values - Premium Cards */}
            <section className="container mx-auto px-4 pb-32">
                <div className="text-center mb-16">
                    <span className="text-gold-start font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Nossa Essência</span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">
                        Pilares que Sustentam <br /> <span className="text-gradient-gold">Nosso Legado</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Missão",
                            icon: Heart,
                            text: "Levar saúde e prosperidade para o maior número de pessoas possível, transformando vidas através da nutrição e oportunidade."
                        },
                        {
                            title: "Visão",
                            icon: Lightbulb,
                            text: "Ser reconhecida mundialmente como referência em inovação nutricional e como o modelo de negócio mais ético do mercado."
                        },
                        {
                            title: "Valores",
                            icon: Award,
                            text: "Transparência inegociável, Qualidade superior, Meritocracia real, Inovação constante e Respeito à família."
                        },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            className="group relative p-8 rounded-3xl overflow-hidden border border-white/10 bg-midnight/40 backdrop-blur-md shadow-xl hover:shadow-2xl hover:border-blue-400/50 transition-all duration-500"
                        >
                            {/* Hover Glow Effect */}
                            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/20 rounded-full blur-[80px] group-hover:bg-blue-500/30 transition-colors duration-500" />

                            {/* Glass Surface Highlight */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50 pointer-events-none" />

                            <div className="relative z-10 flex flex-col items-start text-left h-full">
                                {/* Glassmorphic Icon */}
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] group-hover:scale-110 transition-transform duration-500 group-hover:border-blue-400/50">
                                    <item.icon className="w-8 h-8 text-blue-400 group-hover:text-blue-200 transition-colors" />
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-200 transition-colors">{item.title}</h3>
                                <p className="text-gray-300 leading-relaxed group-hover:text-white transition-colors font-light">
                                    {item.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
