"use client";

import { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { enquireLink, mainNav } from "@/content/navigation";
import { settings } from "@/content/settings";
import { DURATION, EASE_LUXE, STAGGER } from "@/components/motion";
import { buttonClass } from "@/components/ui/Button";
import { CloseIcon, InstagramIcon, PhoneIcon, SearchIcon, WhatsAppIcon } from "@/components/ui/icons";
import { instagram, telHref, whatsappHref } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { useModal } from "./useModal";

const TAGLINE = "BUILDING TRUST • CREATING LANDMARKS";

/** Full-screen olive menu below the lg breakpoint. */
export function MobileMenu({
  open,
  pathname,
  onClose,
  onNavigate,
  onSearch,
}: {
  open: boolean;
  pathname: string;
  onClose: () => void;
  onNavigate: () => void;
  /** Closes the menu and opens quick search. */
  onSearch: () => void;
}) {
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);

  // Lock page scroll, move focus in, trap Tab, close on Escape, restore focus.
  useModal(open, panel, onClose);

  const tel = telHref();

  const panelMotion = reduce
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: DURATION.reduced },
      }
    : {
        initial: { clipPath: "inset(0% 0% 100% 0%)" },
        animate: { clipPath: "inset(0% 0% 0% 0%)" },
        exit: { clipPath: "inset(0% 0% 100% 0%)" },
        transition: { duration: 0.8, ease: EASE_LUXE },
      };

  const item = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: DURATION.reduced } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: DURATION.fadeUp, ease: EASE_LUXE, delay: 0.25 + i * STAGGER.siblings },
        };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-olive text-linen lg:hidden"
          {...panelMotion}
        >
          <div className="container-site flex items-center justify-between py-5">
            <Link
              href="/"
              onClick={onNavigate}
              aria-label="Dhaarvi Realty, home"
              className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              <Logo tone="light" eager placement="menu" />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="-mr-2 grid h-11 w-11 place-items-center rounded-sm text-linen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Main" className="container-site flex-1 pt-10">
            <ul className="space-y-1">
              {mainNav.map((link, i) => {
                const current = link.href === pathname;
                return (
                  <motion.li key={link.href} {...item(i)}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      aria-current={current ? "page" : undefined}
                      className={`flex items-baseline gap-4 rounded-sm py-2 font-display text-4xl leading-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                        current ? "text-champagne italic" : "text-linen"
                      }`}
                    >
                      <span aria-hidden className="w-6 font-body text-[11px] not-italic tracking-tagline text-champagne">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div {...item(mainNav.length)} className="mt-10 flex flex-wrap gap-4">
              <Link href={enquireLink.href} onClick={onNavigate} className={buttonClass("onDark")}>
                {enquireLink.label}
              </Link>
              <button type="button" onClick={onSearch} aria-haspopup="dialog" className={buttonClass("outlineOnDark")}>
                <SearchIcon className="h-4 w-4" />
                Search
              </button>
            </motion.div>
          </nav>

          <motion.div {...item(mainNav.length + 1)} data-track-area="mobile-menu" className="container-site pt-12 pb-10">
            <div className="flex flex-col gap-3 border-t border-champagne/20 pt-6 text-sm">
              {tel ? (
                <a href={tel} className="flex items-center gap-3 text-linen">
                  <PhoneIcon className="h-4 w-4 text-champagne" />
                  {settings.phone}
                </a>
              ) : (
                <p className="flex items-center gap-3 text-linen">
                  <PhoneIcon className="h-4 w-4 text-champagne" />
                  {settings.phone}
                </p>
              )}
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-sm text-linen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              {instagram() && (
                <a
                  href={instagram()!.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="instagram"
                  className="flex items-center gap-3 rounded-sm text-linen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                >
                  <InstagramIcon tone="onDark" />
                  {instagram()!.handle}
                </a>
              )}
            </div>
            <p className="mt-8 text-[10px] uppercase tracking-tagline text-tagline-dark">{TAGLINE}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
