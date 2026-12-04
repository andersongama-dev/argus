"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  Loader2,
  X,
  ShieldCheck,
  ShieldAlert,
  ShieldQuestion,
  AlertTriangle,
} from "lucide-react";

interface ArgusHeroProps {
  onVerify?: (value: string) => void | Promise<void>;
  title?: string;
  placeholder?: string;
}

interface VerificationResponse {
  status: string;
  message?: string;
}

type VerificationStatus = "idle" | "checking" | "result" | "error";

const RESULT_COPY: Record<string, { title: string; description: string }> = {
  RECOGNIZED: {
    title: "Reconhecido no registro",
    description:
      "Este item consta no registro assinado de canais oficiais. Isso não garante que qualquer mensagem ou investimento seja seguro.",
  },
  NOT_RECOGNIZED: {
    title: "Não reconhecido neste registro",
    description:
      "Não encontramos este item no registro. Isso não prova que seja golpe: confirme pelo canal oficial antes de agir.",
  },
  NOT_CONFIRMED: {
    title: "Não consegui confirmar agora",
    description:
      "Não foi possível validar o registro neste momento. Não tome nenhuma ação e use o canal oficial.",
  },
};

export default function ArgusHero({
  onVerify,
  title = "Por onde começamos no Argus?",
  placeholder = "Cole ou digite um link ou carteira ETH para verificar...",
}: ArgusHeroProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<VerificationStatus>("idle");
  const [result, setResult] = useState<VerificationResponse | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmed = query.trim();

    if (!trimmed || status === "checking") return;

    setStatus("checking");
    setResult(null);
    setError("");

    try {
      if (onVerify) {
        await onVerify(trimmed);
        setResult({
          status: "PROCESSED",
          message: "Consulta processada.",
        });
      } else {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;

        if (!apiUrl) {
          throw new Error("URL do backend não configurada.");
        }

        let response: Response;

        try {
          response = await fetch(`${apiUrl.replace(/\/$/, "")}/checker`, {
            method: "POST",
            headers: { "Content-Type": "text/plain" },
            body: trimmed,
          });
        } catch {
          throw new Error(
            "Não foi possível conectar ao servidor. Tente novamente em instantes.",
          );
        }

        const data: VerificationResponse | null = await response
          .json()
          .catch(() => null);

        if (response.status === 429) {
          throw new Error(
            "Muitas consultas seguidas. Aguarde um minuto e tente novamente.",
          );
        }

        if (response.status === 400) {
          throw new Error("Informe um link ou endereço de carteira válido.");
        }

        if (!response.ok || !data) {
          throw new Error("Não foi possível realizar a verificação.");
        }

        setResult(data);
      }

      setStatus("result");
    } catch (err) {
      setStatus("error");

      setError(
        err instanceof Error
          ? err.message
          : "Erro inesperado ao consultar o ARGUS.",
      );
    }
  }

  function clearQuery() {
    setQuery("");
    setResult(null);
    setError("");
    setStatus("idle");
  }

  const isRecognized = result?.status === "RECOGNIZED";
  const isNotRecognized = result?.status === "NOT_RECOGNIZED";

  const copy = result
    ? (RESULT_COPY[result.status] ?? {
        title: "Verificação concluída",
        description: result.message || "Verificação concluída.",
      })
    : null;

  return (
    <section
      id="verificacao"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#011D16] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8"
    >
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
            maxLength={2000}
            disabled={status === "checking"}
            onChange={(e) => {
              setQuery(e.target.value);
              setStatus("idle");
              setResult(null);
              setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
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
                onClick={clearQuery}
                aria-label="Limpar texto"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#FDBE9A]/65 transition hover:bg-[#FDBE9A]/10 hover:text-[#FDBE9A]"
              >
                <X className="h-4 w-4" />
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
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ArrowUp className="h-4 w-4" />
              )}
            </motion.button>
          </div>
        </form>

        <AnimatePresence mode="wait">
          {status === "result" && result && copy && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-5 w-full rounded-2xl border border-white/10 bg-[#06271E]/90 p-4 sm:p-5"
            >
              <div className="flex items-center gap-3">
                {isRecognized ? (
                  <ShieldCheck className="h-7 w-7 text-[#0CD56F]" />
                ) : isNotRecognized ? (
                  <ShieldAlert className="h-7 w-7 text-[#FDBE9A]" />
                ) : (
                  <ShieldQuestion className="h-7 w-7 text-[#FDBE9A]" />
                )}

                <h2 className="font-semibold">{copy.title}</h2>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {copy.description}
              </p>

              <p className="mt-3 text-xs text-white/40">
                Reconhecido significa apenas que o item consta no registro
                assinado. Não é um selo de segurança.
              </p>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 w-full rounded-2xl border border-red-500/30 bg-red-950/30 p-4"
            >
              <div className="flex items-center gap-2 text-red-300">
                <AlertTriangle className="h-5 w-5" />
                <strong className="text-sm">Falha na verificação</strong>
              </div>

              <p className="mt-2 text-sm text-red-200/80">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
