import { motion } from 'motion/react';
import Button from './Button';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#050505] border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-[#ccff00] font-bold tracking-widest uppercase mb-2">Fala Connosco</h3>
            <h2 className="text-4xl md:text-5xl font-black uppercase italic mb-8">Estamos à tua espera</h2>
            <p className="text-gray-400 mb-12">
              Tens dúvidas sobre os nossos planos ou modalidades? Envia-nos uma mensagem ou visita-nos pessoalmente.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-[#1a1a1a] p-3 rounded-lg text-[#ccff00]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase mb-1">Localização</h4>
                  <p className="text-gray-400">Rua do Fitness, 123<br />2600-000 Vila Franca de Xira</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#1a1a1a] p-3 rounded-lg text-[#ccff00]">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase mb-1">Telefone</h4>
                  <p className="text-gray-400">+351 912 345 678</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#1a1a1a] p-3 rounded-lg text-[#ccff00]">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase mb-1">Email</h4>
                  <p className="text-gray-400">info@leziriafitness.pt</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white hover:bg-[#ccff00] hover:text-black transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white hover:bg-[#ccff00] hover:text-black transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#111] p-8 md:p-10 rounded-3xl border border-white/5"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Nome</label>
                  <input type="text" className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-[#ccff00] transition-colors" placeholder="Teu nome" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Email</label>
                  <input type="email" className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-[#ccff00] transition-colors" placeholder="Teu email" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Assunto</label>
                <select className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-[#ccff00] transition-colors">
                  <option>Informações Gerais</option>
                  <option>Marcação de Aula</option>
                  <option>Preços e Planos</option>
                  <option>Outro</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Mensagem</label>
                <textarea rows={4} className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-[#ccff00] transition-colors" placeholder="Como podemos ajudar?"></textarea>
              </div>

              <Button className="w-full">Enviar Mensagem</Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
