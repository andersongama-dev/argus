"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Loader2, X } from "lucide-react";

interface ArgsuHeroProps {
  onVerify?: (value: string) => void | Promise<void>;
  title?: string;
  placeholder?: string;
}

export function ArgsuHero({
  onVerify,
  title = "Por onde começamos no Argsu?",
  placeholder = "Cole ou digite um link ou carteira ETH para verificar...",
}: ArgsuHeroProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"idle" | "checking" | "result">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    setStatus("checking");
    try {
      if (onVerify) {
        await onVerify(trimmed);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
      setStatus("result");
    } catch {
      setStatus("idle");
    }
  }

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#011D16] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{
            scale: [1, 1.12, 0.96, 1],
            x: [0, 24, -18, 0],
            y: [0, -16, 14, 0],
            opacity: [0.16, 0.24, 0.14, 0.16],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 h-[280px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[380px] sm:w-[580px] lg:h-[460px] lg:w-[760px]"
          style={{
            background:
              "radial-gradient(circle, rgba(12,213,111,0.55) 0%, rgba(12,213,111,0.12) 55%, rgba(1,29,22,0) 78%)",
          }}
        />

        <motion.div
          animate={{
            x: [-30, 35, -20, -30],
            y: [16, -28, 24, 16],
            scale: [0.95, 1.1, 1, 0.95],
            opacity: [0.08, 0.16, 0.1, 0.08],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 left-1/2 h-[220px] w-[220px] -translate-x-1/2 rounded-full blur-3xl sm:h-[290px] sm:w-[290px] lg:h-[340px] lg:w-[340px]"
          style={{
            background:
              "radial-gradient(circle, rgba(253,190,154,0.45) 0%, rgba(1,29,22,0) 75%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(253,190,154,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(12,213,111,0.35) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 75% 60% at 50% 50%, #000 20%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 60% at 50% 50%, #000 20%, transparent 85%)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative z-10 flex w-full max-w-xl flex-col items-center sm:max-w-2xl"
      >
        <h1 className="mb-5 px-2 text-center text-xl leading-snug font-normal tracking-tight text-[#FDBE9A] sm:mb-7 sm:text-3xl lg:text-[2rem]">
          {title}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="w-full rounded-2xl border border-[#0CD56F]/25 bg-[#011D16]/85 p-3.5 shadow-[0_20px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 focus-within:border-[#0CD56F]/65 sm:rounded-3xl sm:p-4"
        >
          <textarea
            rows={3}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (status === "result") setStatus("idle");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder={placeholder}
            aria-label="Link ou carteira ETH"
            className="min-h-[76px] w-full resize-none bg-transparent text-sm leading-relaxed text-white placeholder:text-[#FDBE9A]/45 focus:outline-none sm:min-h-[84px] sm:text-base"
          />

          <div className="mt-2.5 flex items-center justify-end gap-2 sm:mt-3">
            {query.length > 0 && status !== "checking" && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setStatus("idle");
                }}
                aria-label="Limpar texto"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#FDBE9A]/65 transition hover:bg-[#FDBE9A]/10 hover:text-[#FDBE9A] sm:h-10 sm:w-10"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!query.trim() || status === "checking"}
              aria-label="Verificar"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#0CD56F] text-[#011D16] shadow-[0_0_24px_rgba(12,213,111,0.35)] transition hover:bg-[#0CD56F]/90 disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none sm:h-10 sm:w-10"
            >
              {status === "checking" ? (
                <Loader2
                  className="h-4 w-4 animate-spin sm:h-[18px] sm:w-[18px]"
                  strokeWidth={2.5}
                />
              ) : (
                <ArrowUp
                  className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                  strokeWidth={2.5}
                />
              )}
            </motion.button>
          </div>
        </form>

        <AnimatePresence mode="wait">
          {status === "result" && (
            <motion.p
              key="result"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="mt-4 max-w-full px-2 text-center font-mono text-xs break-all text-[#FDBE9A]"
            >
              {query}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export default ArgsuHero;
