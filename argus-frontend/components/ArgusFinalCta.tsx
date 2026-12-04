"use client";

import { ArrowUpRight, ShieldCheck } from "lucide-react";

interface ArgusFinalCtaProps {
  onVerifyClick?: () => void;
  verifyHref?: string;
}

export default function ArgusFinalCta({
  onVerifyClick,
  verifyHref = "#verificacao",
}: ArgusFinalCtaProps) {
  return (
    <section
      aria-label="Chamada final para verificação"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#011D16] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(253,190,154,0.22) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl border border-[#0CD56F]/30 bg-gradient-to-r from-white/[0.04] via-[#0CD56F]/[0.06] to-white/[0.03] p-8 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FDBE9A]/30 bg-[#FDBE9A]/10 px-3 py-1 text-xs font-medium text-[#FDBE9A]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0CD56F]" />
              <span>Verificação imediata</span>
            </div>

            <h2 className="mt-4 text-2xl leading-tight font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Recebeu um link, código ou carteira?{" "}
              <span className="font-normal text-[#FDBE9A]">
                Valide antes de agir.
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              Consulte os registros oficiais do ARGUS em segundos e tome sua
              decisão com segurança.
            </p>
          </div>

          <div className="mt-6 flex shrink-0 flex-wrap items-center gap-3 lg:mt-0">
            {onVerifyClick ? (
              <button
                type="button"
                onClick={onVerifyClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0CD56F] px-6 py-3.5 text-sm font-semibold text-[#011D16] transition hover:brightness-110"
              >
                <span>Verificar agora</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </button>
            ) : (
              <a
                href={verifyHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#0CD56F] px-6 py-3.5 text-sm font-semibold text-[#011D16] transition hover:brightness-110"
              >
                <span>Verificar agora</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
