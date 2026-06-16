import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { founders } from "@/data/site";

export function FoundersSection() {
  return (
    <section className="section-padding">
      <div className="section-shell">
        <SectionHeading
          badge="Leadership"
          title="Founders focused on practical innovation and long-term outcomes."
          description="VELNIX is led by builders who understand how to turn early ideas into premium digital products, scalable systems, and meaningful growth."
          align="center"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08 * index }}
            >
              <Card className="h-full bg-white/[0.03]">
                <CardContent className="flex h-full flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[28px] border border-cyan-300/20 shadow-glow">
                    {founder.imageUrl ? (
                      <img
                        src={founder.imageUrl}
                        alt={founder.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500/20 to-cyan-400/15 font-display text-3xl font-semibold text-white">
                        {founder.initials}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/70">
                      {founder.role}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-white">
                      {founder.name}
                    </h3>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                      {founder.bio}
                    </p>
                  </div>
                  <Button asChild variant="secondary" size="icon" className="shrink-0">
                    <a
                      href={founder.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${founder.name} on LinkedIn`}
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
