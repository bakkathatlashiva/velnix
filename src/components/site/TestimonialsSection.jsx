import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

import { SectionHeading } from "@/components/site/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/site";

export function TestimonialsSection() {
  return (
    <section className="section-padding">
      <div className="section-shell">
        <SectionHeading
          badge="Testimonials"
          title="Trusted by founders and teams who care about outcomes."
          description="A few words from the kinds of businesses VELNIX is built to support: ambitious, practical, and ready to grow."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.06 * index }}
            >
              <Card className="h-full bg-white/[0.03]">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-cyan-200">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star key={starIndex} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-white/30" />
                  </div>
                  <p className="flex-1 text-sm leading-7 text-slate-300">
                    “{testimonial.quote}”
                  </p>
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {testimonial.title}, {testimonial.company}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
