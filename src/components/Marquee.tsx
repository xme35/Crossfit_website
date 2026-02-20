import { motion } from 'motion/react';

export default function Marquee() {
  const modalities = [
    "Musculação", "CrossFit", "Pilates", "Yoga", "Zumba", "Kickboxing", "Spinning", "Personal Training", "Cardio", "HIIT"
  ];

  return (
    <div className="bg-[#ccff00] py-4 overflow-hidden relative z-20 -mt-2 transform -skew-y-2">
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex gap-12 items-center"
          animate={{ x: "-33.33%" }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20,
          }}
        >
          {[...modalities, ...modalities, ...modalities].map((item, index) => (
            <div key={index} className="flex items-center gap-12">
              <span className="text-black font-black text-4xl uppercase italic tracking-tighter">
                {item}
              </span>
              <div className="w-3 h-3 bg-black rounded-full" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
