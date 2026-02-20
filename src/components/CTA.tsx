import { motion } from 'motion/react';
import Button from './Button';

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534258936925-c48947387e3b?q=80&w=2070&auto=format&fit=crop"
          alt="CTA Background"
          className="w-full h-full object-cover grayscale opacity-40"
        />
        <div className="absolute inset-0 bg-[#ccff00]/10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl font-black uppercase italic mb-8 leading-none">
            Pronto para <br />
            <span className="text-[#ccff00]">superar limites?</span>
          </h2>
          <p className="text-xl text-white mb-10 max-w-2xl mx-auto">
            Junta-te hoje à Leziria Fitness e começa a tua jornada de transformação. Primeira aula grátis!
          </p>
          <Button className="!text-lg !px-12 !py-6">
            Inscreve-te Agora
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
