import { motion } from "framer-motion";

export function PageLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#02040d]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
    >
      <div className="relative flex flex-col items-center gap-6 text-center">
        <motion.div
          className="absolute h-44 w-44 rounded-full bg-blue-500/20 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.95, 0.5] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="relative flex h-20 w-20 items-center justify-center rounded-[28px] border border-cyan-300/25 bg-white/[0.06] font-display text-3xl font-bold text-white"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          V
        </motion.div>
        <div className="relative space-y-2">
          <p className="font-display text-2xl font-semibold tracking-[0.24em] text-white">
            VELNIX
          </p>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
            Innovating the Future.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
