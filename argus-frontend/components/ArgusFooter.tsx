"use client";

import { ShieldCheck, ArrowUp } from "lucide-react";

const NAV_LINKS = [
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Segurança", href: "#seguranca" },
  { label: "Prevenção", href: "#prevencao" },
];

export default function ArgusFooter() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="w-full border-t border-white/10 bg-[#011D16] px-4 py-12 text-white sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          {/* Marca / Identidade */}
          <div className="flex flex-col gap-2">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0CD56F]/30 bg-[#0CD56F]/10 text-[#0CD56F]">
                <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
              </span>
              <span>ARGUS</span>
            </a>
            <p className="max-w-md text-xs leading-relaxed text-white/60 sm:text-sm">
              Verificação de autenticidade e proteção contra fraudes digitais
              com registros auditáveis em blockchain.
            </p>
          </div>

          {/* Navegação e Voltar ao topo */}
          <div className="flex flex-wrap items-center gap-6">
            <nav aria-label="Links do rodapé" className="flex flex-wrap gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium text-white/70 transition hover:text-[#FDBE9A] sm:text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Voltar ao topo"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/75 transition hover:border-[#0CD56F]/50 hover:text-[#0CD56F]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Linha inferior */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} ARGUS. Todos os direitos reservados.
          </p>

          <div className="inline-flex items-center gap-2 text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0CD56F]" />
            <span>Sistema de verificação ativo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
