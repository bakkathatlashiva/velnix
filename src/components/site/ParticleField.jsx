import { motion, useReducedMotion } from "framer-motion";

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  size: index % 3 === 0 ? 8 : 4,
  top: `${8 + ((index * 13) % 78)}%`,
  left: `${5 + ((index * 19) % 90)}%`,
  duration: 5 + (index % 4),
  delay: (index % 5) * 0.35,
}));

export function ParticleField() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-r from-cyan-300/70 to-blue-500/70 shadow-[0_0_18px_rgba(0,212,255,0.4)]"
          style={{
            top: particle.top,
            left: particle.left,
            width: particle.size,
            height: particle.size,
          }}
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, -18, 0],
                  x: [0, 8, 0],
                  opacity: [0.35, 1, 0.35],
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
