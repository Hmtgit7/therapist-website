"use client";

import Link from "next/link";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { NAVIGATION_ITEMS, THERAPIST_INFO, SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const { scrollToSection } = useSmoothScroll();

  const handleNavClick = (href: string) => {
    const sectionId = href.replace("#", "");
    scrollToSection(sectionId);
  };

  return (
    <footer
      className="py-16 text-white"
      style={{ backgroundColor: '#3D6668' }}
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Main Footer Content */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block font-serif text-2xl font-semibold transition-colors hover:text-accent"
              aria-label={`${THERAPIST_INFO.name} - Home`}
            >
              {THERAPIST_INFO.name}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {THERAPIST_INFO.title}
            </p>
            <p className="mt-1 text-sm text-white/70">
              {THERAPIST_INFO.contact.address.city}, {THERAPIST_INFO.contact.address.state}
            </p>

            <div className="mt-6 space-y-2">
              <p className="text-sm text-white/90">
                <a
                  href={`tel:${THERAPIST_INFO.contact.phone.replace(/\D/g, "")}`}
                  className="transition-colors hover:text-accent"
                >
                  {THERAPIST_INFO.contact.phone}
                </a>
              </p>
              <p className="text-sm text-white/90">
                <a
                  href={`mailto:${THERAPIST_INFO.contact.email}`}
                  className="transition-colors hover:text-accent"
                >
                  {THERAPIST_INFO.contact.email}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-medium">Quick Links</h3>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation" suppressHydrationWarning>
              {NAVIGATION_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left text-sm text-white/70 transition-colors hover:text-white"
                  type="button"
                  suppressHydrationWarning
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Office Hours */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-medium">Office Hours</h3>
            <div className="space-y-2 text-sm text-white/70">
              <p>Mon - Thu: 9am - 7pm</p>
              <p>Friday: 9am - 3pm</p>
              <p>Sat - Sun: Closed</p>
              <p className="mt-4 text-white/90">
                Telehealth available throughout California
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center gap-4 text-center text-sm text-white/60 md:flex-row md:justify-between md:text-left">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="transition-colors hover:text-white"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
