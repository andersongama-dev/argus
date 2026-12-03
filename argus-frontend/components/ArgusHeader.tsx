"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShieldCheck } from "lucide-react";
import ArgusLogo from "./ArgusLogo";

const NAV_ITEMS = [
  { label: "Verificação", href: "#verificacao" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Segurança", href: "#seguranca" },
  { label: "Orientações", href: "#orientacoes" },
];

export default function ArgusHeader() {
  const [active, setActive] = useState("#verificacao");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 right-0 left-0 z-50 px-4 sm:top-6 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mx-auto flex max-w-6xl items-center justify-between gap-4"
      >
        <a
          href="#verificacao"
          onClick={() => setActive("#verificacao")}
          className="flex items-center gap-2.5 text-white transition hover:opacity-90"
        >
          <ArgusLogo className="h-7 w-7" />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 rounded-full border border-[#0CD56F]/25 bg-[#011D16]/75 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActive(item.href)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive ? "text-[#011D16]" : "text-white/75 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="argsu-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#FDBE9A] shadow-[0_2px_14px_rgba(253,190,154,0.35)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#verificacao"
            onClick={() => setActive("#verificacao")}
            className="rounded-full border border-[#FDBE9A]/50 bg-[#011D16]/70 px-4 py-2 text-xs font-medium text-[#FDBE9A] backdrop-blur-md transition hover:border-[#FDBE9A] hover:bg-[#FDBE9A]/10"
          >
            Consultar agora
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0CD56F]/25 bg-[#011D16]/80 text-white backdrop-blur-xl transition hover:border-[#0CD56F]/60 hover:text-[#FDBE9A] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={2} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={2} />
          )}
        </button>
      </motion.div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-3 flex max-w-6xl flex-col gap-1 rounded-2xl border border-[#0CD56F]/25 bg-[#011D16]/90 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl md:hidden"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActive(item.href);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#FDBE9A] text-[#011D16]"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#011D16]" />
                  )}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
