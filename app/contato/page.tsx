"use client";


import { useForm } from "react-hook-form";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Linkedin } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";


export default function ContactPage() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmit = async (data: any) => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        alert(JSON.stringify(data));
        setIsSubmitting(false);
    };

    return (
        <div className="bg-midnight min-h-screen">
            {/* Header */}
            <div className="pt-32 pb-16 text-center container mx-auto px-4">
                <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
                    Fale <span className="text-gradient-gold">Conosco</span>
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                    Estamos prontos para atender você. Tire suas dúvidas, envie sugestões ou inicie sua jornada conosco.
                </p>
            </div>

            {/* Main Content Area */}
            <div className="bg-[#0b0f19] pb-32">
                <div className="container mx-auto px-4">

                    {/* Contact Info Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32 relative">
                        {/* Vertical Dividers for Desktop */}
                        <div className="hidden md:block absolute top-10 bottom-10 left-1/3 w-[1px] bg-gradient-to-b from-transparent via-gold-start/50 to-transparent" />
                        <div className="hidden md:block absolute top-10 bottom-10 right-1/3 w-[1px] bg-gradient-to-b from-transparent via-gold-start/50 to-transparent" />

                        {/* Phone */}
                        <div className="flex flex-col items-center text-center p-6 group">
                            <Phone className="w-10 h-10 text-gold-start mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-sm font-bold tracking-widest text-gold-start uppercase mb-4">Telefones</h3>
                            <p className="text-gray-400 font-light">+55 (81) 8440-5540</p>
                            <p className="text-gray-400 font-light">+55 (81) 9926-2852</p>
                        </div>

                        {/* Address */}
                        <div className="flex flex-col items-center text-center p-6 group">
                            <MapPin className="w-10 h-10 text-gold-start mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-sm font-bold tracking-widest text-gold-start uppercase mb-4">Endereço</h3>
                            <p className="text-gray-400 font-light max-w-xs">
                                Rua José Bonifácio, 543, Torre<br />
                                Recife - PE, Brasil
                            </p>
                        </div>

                        {/* Email */}
                        <div className="flex flex-col items-center text-center p-6 group">
                            <Mail className="w-10 h-10 text-gold-start mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-sm font-bold tracking-widest text-gold-start uppercase mb-4">E-mail</h3>
                            <p className="text-gray-400 font-light">contato@newlifeoficial.com.br</p>
                            <p className="text-gray-400 font-light">suporte@newlifeoficial.com.br</p>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="max-w-4xl mx-auto mb-32">
                        <div className="text-center mb-12">
                            <p className="text-gray-400 uppercase tracking-wider text-sm font-medium mb-2">Se você tiver alguma dúvida</p>
                            <p className="text-white uppercase tracking-widest font-bold">Por favor, não hesite em nos enviar uma mensagem.</p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-6">
                                <input
                                    {...register("name", { required: true })}
                                    className="w-full bg-white/5 border-b border-white/10 px-4 py-4 text-white focus:outline-none focus:border-gold-start transition-colors placeholder-gray-600 rounded-none hover:bg-white/[0.07]"
                                    placeholder="Seu Nome"
                                />
                                <input
                                    type="email"
                                    {...register("email", { required: true })}
                                    className="w-full bg-white/5 border-b border-white/10 px-4 py-4 text-white focus:outline-none focus:border-gold-start transition-colors placeholder-gray-600 rounded-none hover:bg-white/[0.07]"
                                    placeholder="Seu E-mail"
                                />
                                <input
                                    {...register("subject")}
                                    className="w-full bg-white/5 border-b border-white/10 px-4 py-4 text-white focus:outline-none focus:border-gold-start transition-colors placeholder-gray-600 rounded-none hover:bg-white/[0.07]"
                                    placeholder="Assunto"
                                />
                                <textarea
                                    rows={6}
                                    {...register("message", { required: true })}
                                    className="w-full bg-white/5 border-b border-white/10 px-4 py-4 text-white focus:outline-none focus:border-gold-start transition-colors placeholder-gray-600 resize-none rounded-none hover:bg-white/[0.07]"
                                    placeholder="Mensagem"
                                />
                            </div>

                            <div className="flex justify-center pt-8">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="bg-gold-start text-midnight font-bold px-12 py-4 text-sm tracking-widest uppercase hover:bg-white transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Socials */}
                    <div className="text-center mb-20">
                        <h3 className="text-3xl font-serif text-gold-start italic mb-8">
                            Conecte-se conosco !
                        </h3>
                        <div className="flex justify-center gap-6">
                            {[
                                { icon: Instagram, href: "#" },
                                { icon: Facebook, href: "#" },
                                { icon: Youtube, href: "#" },
                                { icon: Linkedin, href: "#" }
                            ].map((social, idx) => (
                                <Link
                                    key={idx}
                                    href={social.href}
                                    className="w-12 h-12 bg-gold-start rounded-md flex items-center justify-center text-midnight hover:bg-white hover:-translate-y-1 transition-all"
                                >
                                    <social.icon size={24} />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Google Map Section */}
            <div className="w-full h-[500px] relative border-t border-white/5 grayscale hover:grayscale-0 transition-all duration-700">
                <iframe
                    width="100%"
                    height="100%"
                    src="https://maps.google.com/maps?q=Rua+Jos%C3%A9+Bonif%C3%A1cio,+543,+Torre,+Recife+-+PE&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                    allowFullScreen
                    loading="lazy"
                    title="Localização New Life"
                    className="w-full h-full"
                ></iframe>
                {/* Click overlay to remove filters if needed, handled by hover on parent */}
            </div>
        </div>
    );
}
