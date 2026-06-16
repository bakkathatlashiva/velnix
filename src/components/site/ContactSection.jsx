import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, CheckCircle2, Mail, PhoneCall } from "lucide-react";

import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactHighlights } from "@/data/site";

const CONTACT_EMAIL = "hello@velnix.com";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectDetails: "",
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!/^[+\d()\s-]{7,}$/.test(values.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.company.trim()) {
    errors.company = "Please enter your company name.";
  }

  if (!values.projectDetails.trim()) {
    errors.projectDetails = "Please share a few details about the project.";
  } else if (values.projectDetails.trim().length < 20) {
    errors.projectDetails = "Please provide a little more detail so we can help well.";
  }

  return errors;
}

export function ContactSection() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    const subject = encodeURIComponent(`New VELNIX inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone}`,
        `Company: ${formData.company}`,
        "",
        "Project Details:",
        formData.projectDetails,
      ].join("\n"),
    );

    setSubmitted(true);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding">
      <div className="section-shell">
        <SectionHeading
          badge="Contact"
          title="Let’s build the next version of your digital presence."
          description="Tell us what you are launching, improving, or scaling. We’ll turn it into a practical roadmap with premium execution."
        />

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <Card className="border-gradient surface-highlight h-full bg-slate-950/70">
              <CardContent className="flex h-full flex-col p-6 sm:p-8">
                <div className="space-y-4">
                  <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">
                    Start the conversation
                  </p>
                  <h3 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                    Built for founders, growing companies, and teams ready to move faster.
                  </h3>
                  <p className="text-base leading-7 text-slate-300">
                    Whether you need a premium website, smarter operations, or a stronger
                    digital brand, VELNIX helps convert ideas into reliable execution.
                  </p>
                </div>

                <div className="mt-8 space-y-4">
                  {contactHighlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-cyan-200" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.05]">
                      <Mail className="h-4 w-4 text-cyan-200" />
                    </div>
                    <p className="text-sm text-slate-400">Email</p>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block text-white">
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.05]">
                      <PhoneCall className="h-4 w-4 text-cyan-200" />
                    </div>
                    <p className="text-sm text-slate-400">Response window</p>
                    <p className="mt-1 text-white">Usually within 1 business day</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.06 }}
          >
            <Card className="bg-white/[0.03]">
              <CardContent className="p-6 sm:p-8">
                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-slate-200">
                        Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name ? (
                        <p id="name-error" className="text-sm text-rose-300">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-slate-200">
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email ? (
                        <p id="email-error" className="text-sm text-rose-300">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-slate-200">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 234 567 890"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                      />
                      {errors.phone ? (
                        <p id="phone-error" className="text-sm text-rose-300">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-medium text-slate-200">
                        Company
                      </label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company or startup"
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? "company-error" : undefined}
                      />
                      {errors.company ? (
                        <p id="company-error" className="text-sm text-rose-300">
                          {errors.company}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="projectDetails"
                      className="text-sm font-medium text-slate-200"
                    >
                      Project Details
                    </label>
                    <Textarea
                      id="projectDetails"
                      name="projectDetails"
                      value={formData.projectDetails}
                      onChange={handleChange}
                      placeholder="Tell us about the product, website, automation, brand, or growth challenge you want to solve."
                      aria-invalid={Boolean(errors.projectDetails)}
                      aria-describedby={errors.projectDetails ? "details-error" : undefined}
                    />
                    {errors.projectDetails ? (
                      <p id="details-error" className="text-sm text-rose-300">
                        {errors.projectDetails}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row">
                    <Button type="submit" size="lg">
                      Send Message
                    </Button>
                    <Button asChild variant="secondary" size="lg">
                      <a
                        href={`mailto:${CONTACT_EMAIL}?subject=Schedule%20a%20Consultation`}
                      >
                        <CalendarDays />
                        Schedule Call
                      </a>
                    </Button>
                  </div>

                  {submitted ? (
                    <p className="text-sm text-emerald-300">
                      Your message is ready. We opened your email client with the details
                      prefilled so you can send it instantly.
                    </p>
                  ) : (
                    <p className="text-sm text-slate-400">
                      This form validates your details and opens a prefilled email draft for
                      fast, static-site-friendly delivery.
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
