import { motion } from 'motion/react';
import { Dumbbell, HeartPulse, Users, Zap } from 'lucide-react';

const classes = [
  {
    icon: <Dumbbell size={32} />,
    title: "Musculação",
    description: "Área de peso livre e máquinas de alta performance para construíres a tua melhor versão.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: <Zap size={32} />,
    title: "CrossFit",
    description: "Treinos funcionais de alta intensidade para desafiar os teus limites diariamente.",
    image: "https://images.unsplash.com/photo-1517963879466-e1b549812e35?q=80&w=2068&auto=format&fit=crop"
  },
  {
    icon: <HeartPulse size={32} />,
    title: "Cardio & HIIT",
    description: "Queima calorias e melhora a tua resistência com as nossas aulas de alta energia.",
    image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop"
  },
  {
    icon: <Users size={32} />,
    title: "Aulas de Grupo",
    description: "Zumba, Pilates, Yoga e muito mais. Diverte-te enquanto treinas em grupo.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Classes() {
  return (
    <section id="classes" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-[#ccff00] font-bold tracking-widest uppercase mb-2">O que oferecemos</h3>
          <h2 className="text-4xl md:text-6xl font-black uppercase italic">Nossas Modalidades</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300 group-hover:-translate-y-2">
                <div className="mb-4 text-[#ccff00] bg-white/10 w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black uppercase italic mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
