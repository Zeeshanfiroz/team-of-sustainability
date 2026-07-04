import { NavLink } from "react-router-dom";
import { Leaf, ArrowUpRight, Mail } from "lucide-react";
import { navLinks } from "@/data/navLinks";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-void-deep">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald to-teal text-void-deep">
                <Leaf size={18} aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold text-mist">{siteConfig.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist/50">{siteConfig.tagline}</p>
            <p className="field-label mt-6 text-[11px] text-mist/35">{siteConfig.institutionFull}</p>
          </div>

          <div>
            <p className="field-label text-xs text-mist/35">Explore</p>
            <ul className="mt-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink to={link.path} className="text-sm text-mist/65 hover:text-emerald-glow">
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="field-label text-xs text-mist/35">Connect</p>
            <ul className="mt-4 flex flex-col gap-3">
              {siteConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-flex items-center gap-1.5 text-sm text-mist/65 hover:text-emerald-glow"
                  >
                    {social.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1.5 text-sm text-mist/65 hover:text-emerald-glow"
                >
                  <Mail size={14} aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-mist/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}, {siteConfig.institution}.
          </p>
          <p>Built with React, Tailwind CSS, and GSAP.</p>
        </div>
      </div>
    </footer>
  );
}
