"use client";

import { motion } from "framer-motion";
import { Database, KeyRound, ShieldAlert, Activity, Lock } from "lucide-react";

interface SecurityLayer {
  code: string;
  title: string;
  description: string;
  tag: string;
  icon: typeof Database;
}

const SECURITY_LAYERS: SecurityLayer[] = [
  {
    code: "01",
    title: "Integridade dos dados",
    description:
      "Validação de entradas e proteção contra manipulações e injeções no banco de dados.",
    tag: "Dados & Banco",
    icon: Database,
  },
  {
    code: "02",
    title: "Controle de acesso",
    description:
      "Autenticação, gerenciamento de sessões e permissões para operações administrativas.",
    tag: "Identidade & Permissões",
    icon: KeyRound,
  },
  {
    code: "03",
    title: "Proteção da aplicação",
    description:
      "Identificação e correção de vulnerabilidades que possam comprometer o sistema.",
    tag: "Resiliência do Sistema",
    icon: ShieldAlert,
  },
  {
    code: "04",
    title: "Monitoramento",
    description:
      "Limitação de requisições, identificação de atividades suspeitas e registro de incidentes.",
    tag: "Observabilidade & Resposta",
    icon: Activity,
  },
];

export default function ArgusSecuritySection() {
  return (
    <section
      id="seguranca"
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

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.12, 0.2, 0.12],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(12,213,111,0.45) 0%, rgba(253,190,154,0.15) 65%, transparent 85%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Cabeçalho da seção */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:pb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FDBE9A]/30 bg-[#FDBE9A]/10 px-3.5 py-1 text-xs font-medium text-[#FDBE9A]">
              <Lock className="h-3.5 w-3.5 text-[#0CD56F]" />
              <span>Segurança de Infraestrutura</span>
            </div>

            <h2 className="mt-4 text-3xl leading-[1.1] font-semibold tracking-tight text-white sm:text-5xl">
              Segurança não é apenas uma promessa.{" "}
              <span className="font-normal text-[#FDBE9A]">
                É algo que precisa ser comprovado.
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">
              O ARGUS vai além da verificação de autenticidade. Nossa abordagem
              considera também a segurança da infraestrutura responsável por
              gerenciar e publicar registros na blockchain.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-2xl border border-[#0CD56F]/25 bg-white/[0.03] px-4 py-3 text-xs text-white/80 lg:self-end">
            <span className="h-2 w-2 rounded-full bg-[#0CD56F]" />
            <span>Camadas auditáveis do sistema ao registro</span>
          </div>
        </div>

        {/* Bloco 1 — Proteção em todas as camadas */}
        <div className="mt-10">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#0CD56F]">
                BLOCO 01
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Proteção em todas as camadas
              </h3>
            </div>

            <p className="text-xs text-white/60 sm:text-sm">
              Defesa contínua contra falhas, abusos e alterações indevidas
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY_LAYERS.map((layer, index) => {
              const Icon = layer.icon;

              return (
                <motion.div
                  key={layer.code}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.06,
                    ease: "easeOut",
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-[#0CD56F]/50 hover:bg-white/[0.05] hover:shadow-[0_16px_48px_rgba(0,0,0,0.35)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#FDBE9A]/85">
                        {layer.code}
                      </span>

                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0CD56F]/30 bg-[#0CD56F]/10 text-[#0CD56F] transition duration-300 group-hover:bg-[#0CD56F] group-hover:text-[#011D16]">
                        <Icon className="h-5 w-5" strokeWidth={2.1} />
                      </span>
                    </div>

                    <h4 className="mt-5 text-lg leading-snug font-semibold text-white">
                      {layer.title}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {layer.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#FDBE9A]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0CD56F]" />
                      {layer.tag}
                    </span>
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
