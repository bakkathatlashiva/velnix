import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, PlayCircle, Sparkles } from "lucide-react";

import { ParticleField } from "@/components/site/ParticleField";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  dashboardSignals,
  heroFloatingCards,
  showcasePills,
  trustLine,
} from "@/data/site";

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: "easeOut" },
};

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <ParticleField />

      <div className="section-shell section-padding relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
          <motion.div className="relative z-10" {...fadeUp}>
            <Badge className="mb-6">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Premium digital execution for ambitious brands
            </Badge>

            <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Transforming Ideas Into <span className="text-gradient">Digital Success</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Helping startups and businesses grow through Websites, AI Solutions,
              Branding, Automation, and Digital Marketing.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <a href="#contact">
                  Get Started
                  <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="#contact">
                  <PlayCircle />
                  Book Consultation
                </a>
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="glass-panel rounded-3xl p-4">
                <p className="text-sm font-medium text-slate-200">
                  Strategy-led products, brands, and growth systems.
                </p>
              </div>
              <div className="glass-panel rounded-3xl p-4">
                <p className="text-sm font-medium text-slate-200">
                  Affordable, scalable, and built for teams ready to move fast.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-slate-400">
              {trustLine.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div className="relative mx-auto w-full max-w-[620px]" {...fadeUp}>
            <div className="absolute -inset-8 rounded-full bg-blue-600/20 blur-[110px]" />
            <Card className="border-gradient relative overflow-hidden bg-slate-950/70 p-6 shadow-premium sm:p-8">
              <div className="surface-highlight absolute inset-0 opacity-70" />
              <div className="absolute inset-0 bg-grid bg-[size:36px_36px] opacity-[0.08]" />

              <div className="relative flex flex-col gap-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/80">
                      Digital Growth Cockpit
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                      Strategy, build, and scale in one system.
                    </h2>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" />
                    Launch Ready
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {dashboardSignals.map((signal, index) => (
                    <motion.div
                      key={signal.label}
                      className="glass-panel rounded-3xl p-5"
                      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: 0.08 * index }}
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        {signal.label}
                      </p>
                      <p className="mt-3 font-display text-3xl font-semibold text-white">
                        {signal.value}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="glass-panel rounded-[26px] p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">Execution pipeline</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">
                        Live
                      </p>
                    </div>
                    <div className="mt-5 space-y-4">
                      {[
                        ["Website Launch", "92%"],
                        ["Automation Setup", "74%"],
                        ["Growth Assets", "81%"],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                            <span>{label}</span>
                            <span>{value}</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/5">
                            <div
                              className="h-2 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00D4FF]"
                              style={{ width: value }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-panel rounded-[26px] p-5">
                    <p className="text-sm font-semibold text-white">Core capabilities</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {showcasePills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 space-y-3">
                      {[
                        "Modern UI systems",
                        "Automation-backed operations",
                        "Messaging built to convert",
                      ].map((item) => (
                        <div key={item} className="flex items-start gap-3 text-sm text-slate-300">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-300" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {heroFloatingCards.map((card, index) => {
              const positions = [
                "left-[-2%] top-[8%]",
                "right-[-2%] top-[24%]",
                "left-[8%] bottom-[-3%]",
              ];

              return (
                <motion.div
                  key={card.title}
                  className={`glass-panel absolute hidden max-w-[220px] rounded-[24px] px-4 py-3 sm:block ${positions[index]}`}
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          y: index % 2 === 0 ? [0, -12, 0] : [0, 12, 0],
                        }
                  }
                  transition={{
                    duration: 5 + index,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <p className="text-sm font-semibold text-white">{card.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">{card.subtitle}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
