"use client";

import { House } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { navLinks } from "@/content/site";

const isActive = (pathname: string, path: string) =>
  path === "/" ? pathname === "/" : pathname.startsWith(path);

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Main"
        className="flex items-center rounded-full border border-border bg-surface/80 p-1 shadow-sm backdrop-blur-md sm:gap-1"
      >
        <ul className="flex items-center">
          {navLinks.map((item) => {
            const active = isActive(pathname, item.path);
            const isHome = item.path === "/";

            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`relative isolate flex items-center rounded-full px-2 py-1.5 text-[13px] transition-colors min-[375px]:px-2.5 sm:px-3.5 sm:text-sm ${
                    active ? "text-foreground" : "text-muted hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.06] dark:bg-foreground/10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  {isHome ? (
                    <>
                      <House className="size-4 sm:hidden" aria-hidden />
                      <span className="sr-only sm:not-sr-only">{item.name}</span>
                    </>
                  ) : (
                    item.name
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <span aria-hidden className="mx-0.5 hidden h-4 w-px bg-border sm:block" />
        <ThemeToggle />
      </nav>
    </header>
  );
};

export default Header;
