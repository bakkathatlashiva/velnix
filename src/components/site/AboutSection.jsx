import { motion } from "framer-motion";

import { CountUp } from "@/components/site/CountUp";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { aboutCards, stats } from "@/data/site";

export function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="section-shell">
        <SectionHeading
          badge="About VELNIX"
          title="Built to bridge bold ideas with sharp execution."
          description="VELNIX is a technology-driven digital solutions company dedicated to helping startups, businesses, and entrepreneurs establish, grow, and scale their digital presence."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <Card className="border-gradient surface-highlight h-full bg-slate-950/70">
              <CardHeader>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
                  Company Overview
                </p>
                <CardTitle className="text-3xl leading-tight text-white">
                  Affordable technology solutions with premium ambition.
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5 text-base leading-7 text-slate-300">
                <p>
                  We specialize in website development, AI-powered solutions,
                  business automation, branding, digital marketing, and startup
                  consulting.
                </p>
                <p>
                  Our mission is to bridge the gap between innovative ideas and
                  successful execution by delivering affordable, scalable, and
                  impactful technology solutions.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Investor-ready digital presence",
                    "Modern websites and automation",
                    "Brand strategy with execution depth",
                    "Growth systems built to scale",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-slate-200"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {aboutCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: 0.08 * index }}
                >
                  <Card className="h-full bg-white/[0.04]">
                    <CardHeader>
                      <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10">
                        <Icon className="h-6 w-6 text-cyan-200" />
                      </div>
                      <CardTitle className="text-white">{card.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="leading-7 text-slate-300">{card.body}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.06 * index }}
            >
              <Card className="h-full bg-white/[0.03]">
                <CardContent className="p-6">
                  <p className="font-display text-4xl font-semibold text-white">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-lg font-semibold text-slate-100">{stat.label}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{stat.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
