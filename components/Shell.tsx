"use client";
import { ThemeProvider, useTheme } from "next-themes";
import { Command } from "cmdk";
import * as Dialog from "@radix-ui/react-dialog";
import { Moon, Sun, Menu, X, ArrowUp, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, useScroll, MotionConfig } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { navigation, projects, articles } from "@/data/portfolio";
import { Resume } from "./ui/Common";
import { useSection } from "@/hooks/useSection";
import Effects from "./animations/Effects";
import Assistant from "./Assistant";
function Header() {
  const { resolvedTheme, setTheme } = useTheme(),
    [menu, toggle] = useState(false),
    [open, show] = useState(false);
  const { scrollYProgress } = useScroll(),
    active = useSection(),
    router = useRouter();
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show((x) => !x);
      }
      if (e.key === "Escape") toggle(false);
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  const items = [
    ...navigation.map((n) => [n, "/#" + n.toLowerCase()]),
    ...projects.map((p) => [p.title, "/projects/" + p.slug]),
    ...articles.map((p) => [p.title, "/blog/" + p.slug]),
  ];
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <header>
        <div className="wrap bar">
          <Link
            href="/#home"
            aria-label="Praveen Kumar home"
            onClick={() => toggle(false)}
          >
            <Image src="/icon.svg" width={47} height={38} alt="PK" />
          </Link>
          <nav className={menu ? "expanded" : ""}>
            {navigation.map((n) => (
              <Link
                key={n}
                onClick={() => toggle(false)}
                aria-current={
                  active === n.toLowerCase() ? "location" : undefined
                }
                href={"/#" + n.toLowerCase()}
              >
                {n}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <button
              className="icon search-icon"
              title="Search (Ctrl + K)"
              aria-label="Open command palette"
              onClick={() => show(true)}
            >
              <Search size={19} />
            </button>
            <button
              className="icon theme"
              aria-label="Switch theme"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
            >
              <Sun size={20} />
              <Moon size={20} />
            </button>
            <Resume small />
            <button
              className="icon menu"
              aria-label="Navigation menu"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <Dialog.Root open={open} onOpenChange={show}>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay" />
          <Dialog.Content
            aria-describedby={undefined}
            className="palette panel"
          >
            <Dialog.Title className="sr-only">Search portfolio</Dialog.Title>
            <Command label="Search">
              <Command.Input placeholder="Search sections, projects and posts…" />
              <Command.List>
                <Command.Empty>No matches. Try another keyword.</Command.Empty>
                {items.map(([name, href]) => (
                  <Command.Item
                    key={href}
                    onSelect={() => {
                      show(false);
                      toggle(false);
                      router.push(href);
                    }}
                  >
                    {name}
                  </Command.Item>
                ))}
              </Command.List>
            </Command>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      {active !== "home" && (
        <a href="#main" className="top icon" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      )}
    </>
  );
}
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <MotionConfig reducedMotion="user">
        <Header />
        <main id="main">{children}</main>
        <Effects />
        <Assistant />
      </MotionConfig>
    </ThemeProvider>
  );
}
