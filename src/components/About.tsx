import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const features = [
    "Equipamento de Última Geração",
    "Acompanhamento Personalizado",
    "Ambiente Motivadore",
    "Planos de Nutrição"
  ];

  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop"
                alt="Gym Interior"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            {/* Decorative background blob */}
            <div className="absolute -top-10 -left-10 w-full h-full bg-[#ccff00]/20 blur-3xl rounded-full -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-[#ccff00] font-bold tracking-widest uppercase mb-2">Sobre Nós</h3>
            <h2 className="text-4xl md:text-5xl font-black uppercase italic mb-6">
              Mais do que um ginásio, <br /> uma comunidade
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Na Leziria Fitness, acreditamos que o fitness é para todos. Fundado em 2015, o nosso espaço foi desenhado para inspirar e motivar. Quer sejas um atleta de elite ou estejas a começar agora, temos o espaço e a equipa certa para ti.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-[#ccff00]" size={20} />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-8">
              <div>
                <span className="block text-4xl font-black text-white">1500+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider">Membros</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-white">25+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider">Treinadores</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-white">40+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider">Aulas/Semana</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
