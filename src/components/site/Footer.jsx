import { socialLinks, footerServices, navLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-white/15 to-white/[0.04] font-display text-lg font-bold text-white">
                V
              </div>
              <div>
                <p className="font-display text-lg font-semibold tracking-[0.22em] text-white">
                  VELNIX
                </p>
                <p className="text-sm text-slate-400">Innovating the Future.</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Premium digital solutions for startups, businesses, and founders who want
              sharper execution, stronger branding, and scalable growth systems.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={link.href === "#" ? (event) => event.preventDefault() : undefined}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-300/30 hover:bg-white/[0.08] hover:text-white"
                    aria-label={link.label}
                    title={`${link.label} link placeholder`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-display text-lg font-semibold text-white">Quick Links</p>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-lg font-semibold text-white">Services</p>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              {footerServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} VELNIX. Crafted for premium digital growth.
        </div>
      </div>
    </footer>
  );
}
