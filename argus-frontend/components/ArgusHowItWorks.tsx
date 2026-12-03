"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Link2,
  ShieldCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ScanLine,
  FileCheck2,
  AlertCircle,
} from "lucide-react";

interface StepItem {
  number: string;
  label: string;
  headline: string;
  description: string;
  highlight: string;
  icon: typeof Link2;
  visualType: "inform" | "verify" | "confirm";
}

const STEPS: StepItem[] = [
  {
    number: "01",
    label: "Informe",
    headline: "Cole um link, código de mensagem ou endereço de carteira.",
    description:
      "Insira o dado que você recebeu antes de clicar, responder ou assinar. O ARGUS aceita URLs suspeitas, códigos de verificação e carteiras ETH direto no campo principal.",
    highlight: "Entrada direta para links, códigos e carteiras ETH",
    icon: Link2,
    visualType: "inform",
  },
  {
    number: "02",
    label: "Verifique",
    headline: "O ARGUS confere os dados com os registros oficiais.",
    description:
      "Cada informação enviada é cruzada com registros oficiais e sinais de autenticidade para identificar correspondências, divergências ou possíveis fraudes.",
    highlight: "Conferência ágil contra registros validados",
    icon: ShieldCheck,
    visualType: "verify",
  },
  {
    number: "03",
    label: "Confirme",
    headline: "Receba o resultado e saiba como proceder.",
    description:
      "Veja o diagnóstico de forma clara e objetiva para decidir com segurança qual deve ser o próximo passo antes de qualquer interação.",
    highlight: "Parecer claro para agir com segurança",
    icon: CheckCircle2,
    visualType: "confirm",
  },
];

const AUTO_INTERVAL_MS = 5500;

function StepVisual({ type }: { type: StepItem["visualType"] }) {
  return (
    <div className="relative flex h-full min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#011D16] p-6 sm:min-h-[320px] lg:min-h-[360px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(253,190,154,0.28) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.16, 0.26, 0.16],
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute h-56 w-56 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(12,213,111,0.5) 0%, rgba(253,190,154,0.18) 60%, transparent 80%)",
        }}
      />

      <AnimatePresence mode="wait">
        {type === "inform" && (
          <motion.div
            key="inform-visual"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex w-full max-w-md flex-col gap-4"
          >
            <div className="rounded-2xl border border-[#0CD56F]/30 bg-white/[0.03] p-4 shadow-xl backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between text-xs text-white/55">
                <span className="font-mono text-[#0CD56F]">01. ENTRADA</span>
                <span className="rounded-full border border-[#FDBE9A]/30 bg-[#FDBE9A]/10 px-2.5 py-0.5 text-[11px] text-[#FDBE9A]">
                  Link · Código · ETH
                </span>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#011D16]/90 px-3.5 py-3 font-mono text-xs text-white sm:text-sm">
                <ScanLine className="h-4 w-4 shrink-0 text-[#0CD56F]" />
                <span className="truncate text-white/85">
                  0x71C7656EC7ab88b098defB751B7401B5f6d8976F
                </span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="ml-auto h-4 w-[2px] shrink-0 bg-[#FDBE9A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 text-white/80">
                Link / URL
              </div>
              <div className="rounded-xl border border-[#0CD56F]/25 bg-[#0CD56F]/10 px-3 py-2.5 font-medium text-[#0CD56F]">
                Código
              </div>
              <div className="rounded-xl border border-[#FDBE9A]/25 bg-[#FDBE9A]/10 px-3 py-2.5 font-medium text-[#FDBE9A]">
                Carteira ETH
              </div>
            </div>
          </motion.div>
        )}

        {type === "verify" && (
          <motion.div
            key="verify-visual"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex w-full max-w-md flex-col items-center"
          >
            <div className="relative flex w-full flex-col gap-3 rounded-2xl border border-[#0CD56F]/30 bg-white/[0.03] p-5 backdrop-blur-md">
              <motion.div
                animate={{ y: [0, 92, 0] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
                className="pointer-events-none absolute right-4 left-4 top-5 h-[2px] bg-gradient-to-r from-transparent via-[#0CD56F] to-transparent shadow-[0_0_12px_#0CD56F]"
              />

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs text-[#FDBE9A]">
                  CONFERÊNCIA ARGUS
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#0CD56F]">
                  <motion.span
                    animate={{ scale: [1, 1.35, 1] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="h-2 w-2 rounded-full bg-[#0CD56F]"
                  />
                  Validando
                </span>
              </div>

              <div className="space-y-2.5 pt-1 text-xs sm:text-sm">
                <div className="flex items-center justify-between rounded-xl bg-[#011D16]/80 px-3.5 py-2.5">
                  <span className="text-white/75">Registros oficiais</span>
                  <span className="font-mono text-xs text-[#0CD56F]">
                    CONFERIDO
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#011D16]/80 px-3.5 py-2.5">
                  <span className="text-white/75">Integridade do dado</span>
                  <span className="font-mono text-xs text-[#FDBE9A]">
                    ANALISADO
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {type === "confirm" && (
          <motion.div
            key="confirm-visual"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex w-full max-w-md flex-col gap-3.5"
          >
            <div className="rounded-2xl border border-[#0CD56F]/35 bg-[#0CD56F]/10 p-5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0CD56F] text-[#011D16]">
                  <FileCheck2 className="h-5 w-5" strokeWidth={2.3} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white sm:text-base">
                    Parecer de verificação pronto
                  </p>
                  <p className="text-xs text-[#FDBE9A]">
                    Orientação clara para o seu próximo passo
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#011D16]/85 px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-2 text-white/80">
                  <AlertCircle className="h-4 w-4 text-[#0CD56F]" />
                  Decisão informada
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-medium text-[#011D16]">
                  Confirmado
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ArgusHowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentStep = STEPS[activeIndex];
  const CurrentIcon = currentStep.icon;

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STEPS.length);
    }, AUTO_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  function handleSelect(index: number) {
    setActiveIndex(index);
  }

  function handlePrev() {
    setActiveIndex((prev) => (prev === 0 ? STEPS.length - 1 : prev - 1));
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % STEPS.length);
  }

  return (
    <section
      id="como-funciona"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full border-t border-white/10 bg-[#011D16] px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-10"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:pb-10">
          <div className="max-w-3xl">
            <h2 className="mt-2.5 text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-5xl">
              Verifique antes de{" "}
              <span className="font-normal text-[#FDBE9A]">confiar.</span>
            </h2>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">
              Em poucos segundos, descubra se uma comunicação está associada a
              um registro oficial e validado.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? "Retomar troca automática"
                  : "Pausar troca automática"
              }
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 text-xs font-medium text-white/80 transition hover:border-[#FDBE9A]/50 hover:text-[#FDBE9A]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#0CD56F]" />
                  <span>Retomar</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#FDBE9A]" />
                  <span>Auto</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Etapa anterior"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition hover:border-[#0CD56F]/60 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima etapa"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition hover:border-[#0CD56F]/60 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeIndex;

            return (
              <button
                key={step.number}
                type="button"
                onClick={() => handleSelect(index)}
                className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[#0CD56F]/55 bg-white/[0.05] shadow-[0_16px_48px_rgba(0,0,0,0.35)]"
                    : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-xs font-semibold tracking-wider ${
                      isActive ? "text-[#0CD56F]" : "text-[#FDBE9A]/80"
                    }`}
                  >
                    {step.number}. {step.label.toUpperCase()}
                  </span>

                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                      isActive
                        ? "border-[#0CD56F]/40 bg-[#0CD56F] text-[#011D16]"
                        : "border-white/10 bg-white/[0.03] text-[#FDBE9A]"
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                </div>

                <p
                  className={`mt-4 text-sm leading-snug font-medium sm:text-base ${
                    isActive ? "text-white" : "text-white/75"
                  }`}
                >
                  {step.headline}
                </p>

                <div className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                  {isActive && (
                    <motion.div
                      key={`${step.number}-${isPaused ? "paused" : "running"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 1 : 1 }}
                      transition={
                        isPaused
                          ? { duration: 0 }
                          : {
                              duration: AUTO_INTERVAL_MS / 1000,
                              ease: "linear",
                            }
                      }
                      style={{ transformOrigin: "left" }}
                      className="h-full w-full bg-gradient-to-r from-[#0CD56F] to-[#FDBE9A]"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.number}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FDBE9A]/30 bg-[#FDBE9A]/10 px-3.5 py-1 text-xs font-medium text-[#FDBE9A]">
                    <CurrentIcon className="h-3.5 w-3.5" />
                    <span>
                      {currentStep.number}. {currentStep.label}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl leading-tight font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                    {currentStep.headline}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">
                    {currentStep.description}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 border-l-2 border-[#0CD56F] pl-3.5 text-xs font-medium text-white/85 sm:text-sm">
                    <span className="text-[#0CD56F]">●</span>
                    <span>{currentStep.highlight}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6">
              <StepVisual type={currentStep.visualType} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
