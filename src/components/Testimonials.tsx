import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Ana Silva",
    role: "Membro há 2 anos",
    text: "A Leziria Fitness mudou completamente a minha vida. O ambiente é fantástico e os treinadores estão sempre disponíveis para ajudar.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "João Santos",
    role: "Atleta de CrossFit",
    text: "As instalações são de topo. Nunca encontrei um ginásio com tanta qualidade de equipamento e uma comunidade tão unida.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Marta Ferreira",
    role: "Membro há 6 meses",
    text: "As aulas de grupo são a minha parte favorita do dia. Energia contagiante e resultados visíveis em pouco tempo!",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-[#ccff00] font-bold tracking-widest uppercase mb-2">Testemunhos</h3>
          <h2 className="text-4xl md:text-6xl font-black uppercase italic">O que dizem os nossos atletas</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-[#111] p-8 rounded-2xl border border-white/5 relative group hover:border-[#ccff00]/30 transition-colors"
            >
              <Quote className="absolute top-8 right-8 text-[#ccff00]/20 group-hover:text-[#ccff00]/40 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} className="fill-[#ccff00] text-[#ccff00]" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed relative z-10">"{item.text}"</p>
              
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#ccff00]" />
                <div>
                  <h4 className="font-bold text-white uppercase">{item.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
