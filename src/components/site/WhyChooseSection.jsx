import { motion } from "framer-motion";

import { SectionHeading } from "@/components/site/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { reasons } from "@/data/site";

export function WhyChooseSection() {
  return (
    <section className="section-padding">
      <div className="section-shell">
        <SectionHeading
          badge="Why Choose VELNIX"
          title="A technology partner built for speed, quality, and long-term growth."
          description="We combine startup agility with premium execution so your digital presence feels sharper, performs better, and scales with confidence."
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.07 * index }}
              >
                <Card className="h-full bg-white/[0.03]">
                  <CardContent className="p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                      <Icon className="h-5 w-5 text-cyan-200" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {reason.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300">
                      {reason.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
