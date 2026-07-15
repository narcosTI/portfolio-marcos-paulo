import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Twitter, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.email || !formData.mensagem) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({ nome: '', email: '', mensagem: '' });
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <section id="contato" className="py-24 px-6 border-t border-gray-900 bg-black/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
            Vamos <span className="bg-gradient-to-r from-[#f7971e] to-[#ffd200] bg-clip-text text-transparent">conversar</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Sinta-se à vontade para entrar em contato para novas parcerias, propostas de projetos ou apenas para trocar uma ideia.
          </p>
        </div>

        <div className="bg-[#151515] border border-gray-800/80 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white">Informações de Contato</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="p-3 bg-gray-900 rounded-xl border border-gray-800 text-[#ffd200]">
                      <Mail size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-semibold uppercase">E-mail</div>
                      <a href="mailto:marcos.psz.rocha@gmail.com" className="text-sm sm:text-base font-medium hover:text-[#ffd200] transition-colors">
                        marcos.psz.rocha@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="p-3 bg-gray-900 rounded-xl border border-gray-800 text-[#ffd200]">
                      <Phone size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-semibold uppercase">Telefone</div>
                      <a href="tel:+5562993937731" className="text-sm sm:text-base font-medium hover:text-[#ffd200] transition-colors">
                        (62) 99393-7731
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="p-3 bg-gray-900 rounded-xl border border-gray-800 text-[#ffd200]">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-semibold uppercase">Localização</div>
                      <span className="text-sm sm:text-base font-medium">
                        Goiânia - GO, Brasil
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social networks */}
              <div className="space-y-4">
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Redes Sociais</div>
                <div className="flex gap-4">
                  {[
                    { icon: <Github size={20} />, href: '#' },
                    { icon: <Linkedin size={20} />, href: '#' },
                    { icon: <Instagram size={20} />, href: '#' },
                    { icon: <Twitter size={20} />, href: '#' },
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ y: -4 }}
                      className="w-11 h-11 rounded-full bg-gray-950 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-[#ffd200] hover:border-[#f7971e] transition-colors"
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7 bg-gray-900/30 border border-gray-800/50 p-6 sm:p-8 rounded-2xl relative">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1.5">
                  <label htmlFor="nome" className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Seu nome
                  </label>
                  <input
                    type="text"
                    id="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="Como gostaria de ser chamado?"
                    required
                    className="w-full px-4 py-3.5 bg-gray-950 border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#f7971e] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Seu e-mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nome@empresa.com"
                    required
                    className="w-full px-4 py-3.5 bg-gray-950 border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#f7971e] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="mensagem" className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Sua mensagem
                  </label>
                  <textarea
                    id="mensagem"
                    value={formData.mensagem}
                    onChange={handleChange}
                    placeholder="Escreva sua proposta ou mensagem..."
                    required
                    rows={4}
                    className="w-full px-4 py-3.5 bg-gray-950 border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#f7971e] transition-all resize-none"
                  />
                </div>

                <div className="flex items-center gap-4 flex-wrap pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-4 bg-gradient-to-r from-[#f7971e] to-[#ffd200] text-black font-bold rounded-full text-sm transition-all flex items-center gap-2 hover:opacity-95 active:scale-98 disabled:opacity-50"
                  >
                    {submitting ? (
                      <Loader2 className="animate-spin" size={16} />
                    ) : (
                      <Send size={16} />
                    )}
                    <span>{submitting ? 'Enviando...' : 'Enviar Mensagem'}</span>
                  </button>

                  <AnimatePresence>
                    {success && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-emerald-400 text-sm font-semibold"
                      >
                        <CheckCircle2 size={18} />
                        <span>Mensagem enviada com sucesso!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
