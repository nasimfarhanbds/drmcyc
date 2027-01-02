import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import logo from "@/assets/logo.png";
import { JoinButton } from "@/components/JoinButton";
import { NAV_LINKS } from "@/lib/site-data";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Slide the bar away when scrolling down, bring it back when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) setHidden(false);
      else if (y - last > 12) {
        setHidden(true);
        setOpen(false);
      } else if (last - y > 12) setHidden(false);
      else return;
      last = y;
    };
    // A tap anywhere outside the header closes the mobile menu.
    const onPress = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPress);
    };
  }, []);

  return (
    <header
      ref={header}
      className={`sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl transition-[translate] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={logo}
            alt="DRMC Youth Club logo"
            className="h-11 w-11 shrink-0 object-contain"
          />
          <span className="block min-w-0 truncate font-display text-[0.95rem] leading-tight font-extrabold tracking-tight">
            DRMC YOUTH CLUB
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const hash = "hash" in link ? (link.hash as string) : undefined;
            return (
              <Link
                key={link.label}
                to={link.to}
                {...(hash ? { hash } : {})}
                activeOptions={{ exact: true, includeHash: Boolean(hash) }}
                className="group relative rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors duration-300 hover:text-foreground data-[status=active]:text-foreground"
              >
                {link.label}
                <span className="gradient-surface absolute inset-x-3 bottom-0.5 h-[2px] scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
              </Link>
            );
          })}
          <JoinButton className="ml-3 min-w-28" />
        </nav>

        <button
          ref={menuButton}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border text-foreground transition-colors duration-300 hover:bg-muted lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <nav
        inert={!open}
        className={`absolute inset-x-0 top-full max-h-[26rem] overflow-hidden bg-background shadow-lg transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "overflow-y-auto opacity-100" : "!max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-border px-5 pb-4 sm:px-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              {...("hash" in link ? { hash: link.hash as string } : {})}
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
              className="block border-b border-border/60 py-3.5 text-sm font-semibold text-muted-foreground transition-colors duration-300 hover:text-foreground last:border-0 data-[status=active]:gradient-text"
            >
              {link.label}
            </Link>
          ))}
          <JoinButton className="mt-3 w-full py-3" />
        </div>
      </nav>
    </header>
  );
}
