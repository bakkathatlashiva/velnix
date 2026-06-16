import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const alignClasses = {
  left: "items-start text-left",
  center: "mx-auto items-center text-center",
};

export function SectionHeading({ badge, title, description, align = "left", className }) {
  return (
    <motion.div
      className={cn("mb-12 flex max-w-3xl flex-col gap-4", alignClasses[align], className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      {badge ? <Badge>{badge}</Badge> : null}
      <div className="space-y-4">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
