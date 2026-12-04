"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Link2Off,
  UserX,
  FileWarning,
  PenTool,
  ShieldCheck,
  AlertTriangle,
  Siren,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Lock,
  Megaphone,
  RefreshCw,
} from "lucide-react";

interface FraudSign {
  code: string;
  title: string;
  description: string;
  visualType: "links" | "profiles" | "docs" | "signatures";
  icon: typeof Link2Off;
}

interface ProtectionTip {
  number: string;
  title: string;
  description: string;
}

interface IncidentStep {
  time: string;
  phase: string;
  description: string;
  icon: typeof Search;
}

const FRAUD_SIGNS: FraudSign[] = [
  {
    code: "01",
    title: "Links falsos",
    description:
      "Observe domínios com letras alteradas, endereços desconhecidos e páginas que imitam serviços legítimos.",
    visualType: "links",
    icon: Link2Off,
  },
  {
    code: "02",
    title: "Perfis falsos",
    description:
      "Fotos, nomes e logotipos podem ser copiados. Verifique a identidade por canais oficiais.",
    visualType: "profiles",
    icon: UserX,
  },
  {
    code: "03",
    title: "Documentos falsificados",
    description:
      "Um PDF com identidade visual profissional não garante que o documento seja legítimo.",
    visualType: "docs",
    icon: FileWarning,
  },
  {
    code: "04",
    title: "Assinaturas suspeitas",
    description:
      "Nunca autorize operações sem compreender quais permissões estão sendo concedidas.",
    visualType: "signatures",
    icon: PenTool,
  },
];

const PROTECTION_TIPS: ProtectionTip[] = [
  {
    number: "01",
    title: "Verifique a origem",
    description: "Confirme links, mensagens e carteiras antes de interagir.",
  },
  {
    number: "02",
    title: "Não compartilhe credenciais",
    description:
      "Nunca forneça senhas, códigos de autenticação ou sua frase de recuperação.",
  },
  {
    number: "03",
    title: "Desconfie da urgência",
    description:
      "Golpistas frequentemente criam situações de pressão para impedir verificações.",
  },
  {
    number: "04",
    title: "Analise as permissões",
    description:
      "Leia cuidadosamente o que uma transação solicita antes de assinar.",
  },
  {
    number: "05",
    title: "Utilize canais oficiais",
    description:
      "Em caso de dúvida, procure diretamente os canais de atendimento verificados da organização.",
  },
];

const SUSPICION_ACTIONS = [
  "Não clique em links desconhecidos.",
  "Não realize transferências.",
  "Não assine transações suspeitas.",
  "Não compartilhe informações pessoais.",
  "Confirme a comunicação diretamente com a empresa.",
];

const VICTIM_ACTIONS = [
  "Interrompa imediatamente novas interações.",
  "Entre em contato com a instituição financeira ou plataforma envolvida.",
  "Se houver exposição de credenciais, tome medidas para proteger suas contas e carteira.",
  "Preserve conversas, comprovantes, endereços e demais evidências.",
  "Registre a ocorrência junto às autoridades competentes.",
];

const INCIDENT_TIMELINE: IncidentStep[] = [
  {
    time: "0–5 min",
    phase: "Detectar",
    description:
      "Receber a denúncia, registrar evidências e identificar a comunicação fraudulenta.",
    icon: Search,
  },
  {
    time: "5–10 min",
    phase: "Conter",
    description:
      "Revogar registros comprometidos, bloquear credenciais afetadas e iniciar a investigação.",
    icon: Lock,
  },
  {
    time: "10–20 min",
    phase: "Alertar",
    description:
      "Comunicar os usuários por canais oficiais e divulgar orientações de segurança.",
    icon: Megaphone,
  },
  {
    time: "20–30 min",
    phase: "Recuperar",
    description:
      "Verificar a integridade dos registros, revisar os acessos e documentar o incidente.",
    icon: RefreshCw,
  },
];

function FraudIllustration({ type }: { type: FraudSign["visualType"] }) {
  return (
    <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#011D16] p-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(253,190,154,0.28) 1px, transparent 0)",
          backgroundSize: "16px 16px",
        }}
      />

      {type === "links" && (
        <div className="relative z-10 flex w-full flex-col gap-1.5 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-lg border border-red-400/30 bg-red-500/10 px-2.5 py-1.5 text-red-200">
            <span className="truncate">
              https://arg<span className="font-bold text-[#FDBE9A]">u</span>
              s-verif<span className="font-bold text-[#FDBE9A]">y</span>.net
            </span>
            <XCircle className="h-3.5 w-3.5 shrink-0 text-red-400" />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#0CD56F]/25 bg-[#0CD56F]/10 px-2.5 py-1 text-[#0CD56F]">
            <span className="truncate">domínio alterado</span>
            <span className="text-[10px]">typosquatting</span>
          </div>
        </div>
      )}

      {type === "profiles" && (
        <div className="relative z-10 flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#FDBE9A]/40 bg-[#FDBE9A]/10 text-xs font-semibold text-[#FDBE9A]">
              @
              <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-red-400 ring-2 ring-[#011D16]" />
            </div>
            <div>
              <p className="text-xs font-medium text-white">Suporte Oficial</p>
              <p className="font-mono text-[10px] text-white/50">
                @suporte_oficial_01
              </p>
            </div>
          </div>
          <span className="rounded-full border border-red-400/30 bg-red-500/10 px-2 py-0.5 text-[10px] font-medium text-red-300">
            Não verificado
          </span>
        </div>
      )}

      {type === "docs" && (
        <div className="relative z-10 flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-8 flex-col items-center justify-center rounded-lg border border-[#FDBE9A]/30 bg-[#FDBE9A]/10 font-mono text-[9px] font-bold text-[#FDBE9A]">
              PDF
            </div>
            <div>
              <p className="text-xs font-medium text-white">
                Comprovante_2026.pdf
              </p>
              <p className="text-[10px] text-white/55">Sem hash registrado</p>
            </div>
          </div>
          <span className="rounded-full border border-[#FDBE9A]/30 bg-[#FDBE9A]/10 px-2 py-0.5 font-mono text-[10px] text-[#FDBE9A]">
            INVÁLIDO
          </span>
        </div>
      )}

      {type === "signatures" && (
        <div className="relative z-10 flex w-full flex-col gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px]">
          <div className="flex items-center justify-between text-white/70">
            <span>setApprovalForAll()</span>
            <span className="text-red-300">ILIMITADO</span>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-1 text-[10px] text-[#FDBE9A]">
            <span>Permissão crítica</span>
            <span>Revisar antes</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ArgusPreventionSection() {
  const [protocolTab, setProtocolTab] = useState<"suspicion" | "victim">(
    "suspicion",
  );

  return (
    <section
      id="orientacoes"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#011D16] px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-10"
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

      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-20">
        {/* Cabeçalho principal */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:pb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FDBE9A]/30 bg-[#FDBE9A]/10 px-3.5 py-1 text-xs font-medium text-[#FDBE9A]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0CD56F]" />
              <span>Prevenção & Resposta a Fraudes</span>
            </div>

            <h2 className="mt-4 text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-5xl">
              A melhor defesa começa{" "}
              <span className="font-normal text-[#FDBE9A]">
                antes do primeiro clique.
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">
              Golpes digitais estão cada vez mais convincentes. Aprenda a
              identificar sinais de fraude e saiba como proteger suas
              informações e seus ativos.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-2xl border border-[#0CD56F]/25 bg-white/[0.03] px-4 py-3 text-xs text-white/80 lg:self-end">
            <span className="h-2 w-2 rounded-full bg-[#0CD56F]" />
            <span>Guia prático de prevenção e resposta</span>
          </div>
        </div>

        {/* Bloco 1 — Reconheça os sinais de fraude */}
        <div>
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#0CD56F]">
                BLOCO 01
              </span>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Reconheça os sinais de fraude
              </h3>
            </div>
            <p className="text-xs text-white/60 sm:text-sm">
              Quatro vetores frequentes usados para enganar usuários
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FRAUD_SIGNS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-[#0CD56F]/50 hover:bg-white/[0.05] hover:shadow-[0_16px_48px_rgba(0,0,0,0.35)]"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#FDBE9A]">
                        {item.code}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0CD56F]/30 bg-[#0CD56F]/10 text-[#0CD56F] transition group-hover:bg-[#0CD56F] group-hover:text-[#011D16]">
                        <Icon className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                    </div>

                    <FraudIllustration type={item.visualType} />

                    <h4 className="mt-5 text-lg font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bloco 2 — Como se proteger */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#0CD56F]">
                BLOCO 02 · COMO SE PROTEGER
              </span>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Cinco cuidados que podem evitar prejuízos.
              </h3>
            </div>
            <span className="text-xs text-[#FDBE9A] sm:text-sm">
              Boas práticas antes de qualquer interação
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {PROTECTION_TIPS.map((tip, index) => (
              <motion.div
                key={tip.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#011D16]/85 p-5 transition hover:border-[#FDBE9A]/40"
              >
                <div>
                  <span className="inline-flex rounded-lg border border-[#0CD56F]/30 bg-[#0CD56F]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#0CD56F]">
                    {tip.number}
                  </span>
                  <h4 className="mt-4 text-base font-semibold text-white">
                    {tip.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {tip.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bloco 3 — Protocolo de resposta */}
        <div>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#0CD56F]">
                BLOCO 03 · PROTOCOLO DE RESPOSTA
              </span>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Suspeitou de um golpe? Saiba como agir.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                Se você recebeu uma comunicação suspeita ou acredita ter sido
                vítima de uma fraude, siga estas orientações.
              </p>
            </div>

            {/* Filtro rápido mobile / destaque */}
            <div className="inline-flex self-start rounded-full border border-white/15 bg-white/[0.03] p-1 lg:hidden">
              <button
                type="button"
                onClick={() => setProtocolTab("suspicion")}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  protocolTab === "suspicion"
                    ? "bg-[#0CD56F] text-[#011D16]"
                    : "text-white/75"
                }`}
              >
                Em caso de suspeita
              </button>
              <button
                type="button"
                onClick={() => setProtocolTab("victim")}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  protocolTab === "victim"
                    ? "bg-[#FDBE9A] text-[#011D16]"
                    : "text-white/75"
                }`}
              >
                Se já foi vítima
              </button>
            </div>
          </div>

          {/* Desktop: 2 colunas lado a lado | Mobile: alternância ou empilhado */}
          <div className="mt-6 hidden grid-cols-2 gap-6 lg:grid">
            <div className="rounded-3xl border border-[#0CD56F]/30 bg-white/[0.03] p-7">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0CD56F]/15 text-[#0CD56F]">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-xs text-[#0CD56F]">
                    CENÁRIO 01
                  </span>
                  <h4 className="text-lg font-semibold text-white">
                    Em caso de suspeita
                  </h4>
                </div>
              </div>

              <ul className="mt-5 space-y-3.5">
                {SUSPICION_ACTIONS.map((action) => (
                  <li
                    key={action}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0CD56F]" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#FDBE9A]/35 bg-white/[0.03] p-7">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDBE9A]/15 text-[#FDBE9A]">
                  <Siren className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-xs text-[#FDBE9A]">
                    CENÁRIO 02
                  </span>
                  <h4 className="text-lg font-semibold text-white">
                    Se você já foi vítima
                  </h4>
                </div>
              </div>

              <ul className="mt-5 space-y-3.5">
                {VICTIM_ACTIONS.map((action) => (
                  <li
                    key={action}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBE9A]" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 lg:hidden">
            <AnimatePresence mode="wait">
              {protocolTab === "suspicion" ? (
                <motion.div
                  key="suspicion"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-3xl border border-[#0CD56F]/30 bg-white/[0.03] p-6"
                >
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0CD56F]/15 text-[#0CD56F]">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <h4 className="text-lg font-semibold text-white">
                      Em caso de suspeita
                    </h4>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {SUSPICION_ACTIONS.map((action) => (
                      <li
                        key={action}
                        className="flex items-start gap-3 text-sm text-white/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0CD56F]" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : (
                <motion.div
                  key="victim"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-3xl border border-[#FDBE9A]/35 bg-white/[0.03] p-6"
                >
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDBE9A]/15 text-[#FDBE9A]">
                      <Siren className="h-5 w-5" />
                    </div>
                    <h4 className="text-lg font-semibold text-white">
                      Se você já foi vítima
                    </h4>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {VICTIM_ACTIONS.map((action) => (
                      <li
                        key={action}
                        className="flex items-start gap-3 text-sm text-white/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBE9A]" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="rounded-3xl border border-[#0CD56F]/25 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#FDBE9A]">
                <Clock className="h-3.5 w-3.5 text-[#0CD56F]" />
                <span>BLOCO 04 · ATUAÇÃO ORGANIZACIONAL</span>
              </div>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Resposta a incidentes: os primeiros 30 minutos
              </h3>
            </div>

            <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#0CD56F]/30 bg-[#0CD56F]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[#0CD56F] lg:self-end">
              SLA DE CONTENÇÃO · 30 MIN
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INCIDENT_TIMELINE.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.phase}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.07 }}
                  className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#011D16]/90 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#FDBE9A]/30 bg-[#FDBE9A]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#FDBE9A]">
                        {step.time}
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0CD56F]/30 bg-[#0CD56F]/10 text-[#0CD56F]">
                        <Icon className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <span className="font-mono text-xs text-[#0CD56F]">
                        0{index + 1}.
                      </span>
                      <h4 className="text-lg font-semibold text-white">
                        {step.phase}
                      </h4>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-gradient-to-r from-[#0CD56F] to-[#FDBE9A]"
                      style={{ width: `${(index + 1) * 25}%` }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
