import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/site/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { portfolioProjects } from "@/data/site";

const gradients = [
  "from-blue-500/22 via-cyan-400/12 to-white/[0.03]",
  "from-cyan-500/18 via-blue-500/12 to-white/[0.03]",
  "from-white/[0.12] via-blue-500/14 to-cyan-400/10",
  "from-cyan-300/15 via-slate-900/35 to-blue-500/14",
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="section-padding">
      <div className="section-shell">
        <SectionHeading
          badge="Portfolio"
          title="Work shaped for modern industries and high-trust customer journeys."
          description="A preview of the kinds of premium digital experiences VELNIX creates for healthcare, education, hospitality, technology, and impact-driven organizations."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {portfolioProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.05 * index }}
              >
                <Card className="group h-full overflow-hidden bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25">
                  <div
                    className={`relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-gradient-to-br ${gradients[index % gradients.length]}`}
                  >
                    <div className="absolute inset-0 bg-grid bg-[size:28px_28px] opacity-[0.08]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_24%)]" />
                    <div className="relative flex h-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-100">
                          {project.sector}
                        </span>
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                      <div>
                        <p className="font-display text-xl font-semibold text-white">
                          {project.title}
                        </p>
                        <p className="mt-1 text-sm text-slate-300">Project showcase placeholder</p>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold text-white">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 text-cyan-200 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
                    <p className="mt-4 text-sm font-medium leading-6 text-slate-100">
                      {project.outcome}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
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
