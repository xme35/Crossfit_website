import { motion } from 'motion/react';
import Button from './Button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Fitness Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[#ccff00] font-bold tracking-widest uppercase mb-4">
              Bem-vindo à Leziria Fitness
            </h2>
            <h1 className="text-6xl md:text-8xl font-black uppercase italic leading-[0.9] mb-8">
              Transforma <br />
              <span className="text-transparent text-stroke">o teu corpo</span> <br />
              Liberta a mente
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
              O ginásio mais completo da região. Equipamentos de topo, treinadores especializados e um ambiente que te vai fazer superar todos os limites.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button>
                Começar Agora <ArrowRight size={20} />
              </Button>
              <Button variant="outline">
                Ver Horários
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10" />
    </section>
  );
}
