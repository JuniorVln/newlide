import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-midnight border-t border-white/5 pt-20 pb-10 text-gray-400 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-gold" />
            <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div>
                        <div className="relative h-20 w-64 mb-8">
                            <Image
                                src="/Assets/Logo/logo-branca.png"
                                alt="New Life Logo"
                                fill
                                className="object-contain object-left"
                            />
                        </div>
                        <p className="text-sm leading-relaxed mb-8 text-gray-400 font-light">
                            Unindo saúde, bem-estar e empreendedorismo com propósito. Tecnologia nutricional avançada para sua alta performance.
                        </p>
                        <div className="flex space-x-6">
                            <a href="#" className="text-gray-400 hover:text-gold-start transition-colors transform hover:scale-110 duration-300">
                                <Instagram size={22} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gold-start transition-colors transform hover:scale-110 duration-300">
                                <Facebook size={22} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white text-lg font-serif font-semibold mb-8 border-b border-white/10 pb-2 inline-block">Navegação</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link href="/" className="hover:text-gold-start transition-colors text-sm uppercase tracking-wide">Home</Link>
                            </li>
                            <li>
                                <Link href="/quem-somos" className="hover:text-gold-start transition-colors text-sm uppercase tracking-wide">Quem Somos</Link>
                            </li>
                            <li>
                                <Link href="/produtos" className="hover:text-gold-start transition-colors text-sm uppercase tracking-wide">Produtos</Link>
                            </li>
                            <li>
                                <Link href="/oportunidade" className="hover:text-gold-start transition-colors text-sm uppercase tracking-wide">Oportunidade</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white text-lg font-serif font-semibold mb-8 border-b border-white/10 pb-2 inline-block">Contato</h3>
                        <ul className="space-y-6">
                            <li className="flex items-start group">
                                <div className="p-2 bg-white/5 rounded-lg mr-4 group-hover:bg-gold-start/20 transition-colors">
                                    <Phone className="w-5 h-5 text-gold-start" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Logística</p>
                                    <p className="text-gray-200 group-hover:text-white transition-colors">+55 (81) 8440-5540</p>
                                </div>
                            </li>
                            <li className="flex items-start group">
                                <div className="p-2 bg-white/5 rounded-lg mr-4 group-hover:bg-gold-start/20 transition-colors">
                                    <Phone className="w-5 h-5 text-gold-start" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Suporte</p>
                                    <p className="text-gray-200 group-hover:text-white transition-colors">+55 (81) 9926-2852</p>
                                </div>
                            </li>
                            <li className="flex items-start group">
                                <div className="p-2 bg-white/5 rounded-lg mr-4 group-hover:bg-gold-start/20 transition-colors">
                                    <MapPin className="w-5 h-5 text-gold-start" />
                                </div>
                                <div>
                                    <p className="text-gray-200 group-hover:text-white transition-colors">Rua José Bonifácio, 543</p>
                                    <p className="text-sm">Torre – Recife/PE</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter / CTA */}
                    <div>
                        <h3 className="text-white text-lg font-serif font-semibold mb-8 border-b border-white/10 pb-2 inline-block">Fique Conectado</h3>
                        <p className="text-sm mb-6 font-light">Receba novidades e dicas de saúde exclusivas.</p>
                        <form className="flex flex-col space-y-4">
                            <input
                                type="email"
                                placeholder="Seu e-mail"
                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-gold-start/50 transition-colors text-sm"
                                disabled // Disabled for demo
                            />
                            <button
                                type="button" // Disabled for demo
                                className="bg-gradient-gold text-midnight font-bold py-3 rounded-xl hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all hover:-translate-y-1 text-sm uppercase tracking-wider"
                            >
                                Inscrever-se
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} New Life Oficial. Todos os direitos reservados.</p>
                    <div className="flex space-x-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-gold-start transition-colors">Politica de Privacidade</a>
                        <a href="#" className="hover:text-gold-start transition-colors">Termos de Uso</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
