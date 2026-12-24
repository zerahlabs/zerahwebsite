"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { NAV, SITE } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* Header gains a surface once the page is scrolled. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the mobile panel on navigation. */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Lock body scroll and close on Escape while the panel is open. */
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const surface = scrolled || open;

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
          surface
            ? "bg-paper/90 backdrop-blur-md border-b border-paper-line"
            : "bg-transparent border-b border-transparent",
        ].join(" ")}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Zerah Labs — home"
            className="transition-opacity hover:opacity-80"
          >
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={[
                        "relative block px-3.5 py-2 text-[0.9rem] tracking-tight transition-colors",
                        active ? "text-ink" : "text-ink-mute hover:text-ink",
                      ].join(" ")}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3.5 -bottom-0.5 h-px bg-lime"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn btn-primary hidden py-2.5! px-4! text-sm sm:inline-flex"
            >
              Book an assessment
              <ArrowRight aria-hidden="true" size={15} strokeWidth={2.2} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center border border-paper-line bg-paper/70 text-ink transition-colors hover:border-ink lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-40 overflow-y-auto bg-paper lg:hidden"
          >
            <div className="shell flex min-h-full flex-col pb-10 pt-24">
              <nav aria-label="Mobile">
                <ul>
                  {NAV.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 + i * 0.05, duration: 0.3 }}
                      className="border-b border-paper-line"
                    >
                      <Link
                        href={item.href}
                        className="flex items-center justify-between py-4 text-[1.6rem] font-medium tracking-tight text-ink"
                      >
                        {item.label}
                        <ArrowRight
                          aria-hidden="true"
                          size={18}
                          className="text-ink-mute"
                        />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.3 }}
                className="mt-8 space-y-5"
              >
                <Link href="/contact" className="btn btn-primary w-full">
                  Book an AI business assessment
                </Link>
                <div className="space-y-1.5 text-sm text-ink-mute">
                  <p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="underline decoration-paper-line underline-offset-4 hover:text-ink"
                    >
                      {SITE.email}
                    </a>
                  </p>
                  <p>
                    <a
                      href={SITE.phoneHref}
                      className="underline decoration-paper-line underline-offset-4 hover:text-ink"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </p>
                  <p>{SITE.location}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
