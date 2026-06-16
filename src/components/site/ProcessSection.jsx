import { motion } from "framer-motion";

import { SectionHeading } from "@/components/site/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { processSteps } from "@/data/site";

export function ProcessSection() {
  return (
    <section className="section-padding">
      <div className="section-shell">
        <SectionHeading
          badge="Process"
          title="A clear timeline from first conversation to long-term growth."
          description="Every engagement is designed to keep momentum high, decisions sharp, and execution aligned with real business goals."
          align="center"
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-6 left-[1.1rem] top-6 w-px bg-gradient-to-b from-cyan-300/20 via-cyan-300/50 to-transparent sm:left-7" />
          <div className="space-y-5">
            {processSteps.map((item, index) => (
              <motion.div
                key={item.step}
                className="relative pl-12 sm:pl-16"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.07 * index }}
              >
                <div className="absolute left-0 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-cyan-300/30 bg-slate-950 text-xs font-semibold tracking-[0.16em] text-cyan-200 sm:h-14 sm:w-14">
                  {item.step}
                </div>
                <Card className="bg-white/[0.03]">
                  <CardContent className="p-6 sm:p-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/70">
                          Step {item.step}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
