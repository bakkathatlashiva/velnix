import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

import { SectionHeading } from "@/components/site/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { serviceGroups } from "@/data/site";

export function ServicesSection() {
  return (
    <section id="services" className="section-padding">
      <div className="section-shell">
        <SectionHeading
          badge="Services"
          title="End-to-end digital solutions designed for momentum."
          description="From launch-ready websites to AI automation and brand growth, VELNIX builds the systems ambitious companies need to move smarter and faster."
          align="center"
        />

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {serviceGroups.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 * index }}
              >
                <Card className="group h-full bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-white/[0.05]">
                  <CardHeader>
                    <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/15 to-blue-500/15 text-cyan-200">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <CardTitle className="text-white">{service.title}</CardTitle>
                      <ArrowRight className="h-4 w-4 text-cyan-200 transition group-hover:translate-x-1" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-5 leading-7 text-slate-300">{service.description}</p>
                    <ul className="space-y-3">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                          <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/12">
                            <Check className="h-3.5 w-3.5 text-cyan-200" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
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
