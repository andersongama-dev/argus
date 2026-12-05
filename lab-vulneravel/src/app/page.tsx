"use client";

import { useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("alice");
  const [password, setPassword] = useState("alice123");
  const [token, setToken] = useState("");
  const [docId, setDocId] = useState("2");
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("Aguardando requisição...");
  const [status, setStatus] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const styles = `
    * { box-sizing: border-box; }

    body {
      margin: 0;
      background: #090d16;
      color: #e5e7eb;
      font-family: Arial, Helvetica, sans-serif;
    }

    .page {
      min-height: 100vh;
      width: 100%;
      padding: 50px 7%;
    }

    .container {
      width: 100%;
      max-width: 1100px;
      margin: auto;
    }

    .header {
      border-bottom: 1px solid #252c3a;
      padding-bottom: 25px;
      margin-bottom: 35px;
    }

    .brand {
      font-size: 32px;
      font-weight: 800;
      letter-spacing: -1px;
      margin: 0;
    }

    .brand span { color: #22d3ee; }

    .subtitle {
      color: #8993a5;
      font-size: 14px;
      margin-top: 10px;
    }

    .environment {
      display: inline-block;
      margin-top: 15px;
      padding: 7px 12px;
      border-radius: 5px;
      background: #102d28;
      color: #4ade80;
      font-size: 11px;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: .5px;
    }

    .section-title {
      font-size: 17px;
      margin: 0 0 18px;
      color: #f3f4f6;
    }

    .card {
      background: #111827;
      border: 1px solid #252e3e;
      border-radius: 12px;
      padding: 25px;
      margin-bottom: 25px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }

    .field label {
      display: block;
      font-size: 13px;
      color: #9ca3af;
      margin-bottom: 9px;
    }

    .field input {
      width: 100%;
      padding: 12px 14px;
      background: #090f1c;
      color: #fff;
      border: 1px solid #303b4e;
      border-radius: 7px;
      outline: none;
      font-size: 14px;
      transition: border .2s;
    }

    .field input:focus {
      border-color: #22d3ee;
    }

    .button {
      border: 0;
      border-radius: 7px;
      padding: 12px 18px;
      background: #0891b2;
      color: white;
      font-size: 13px;
      font-weight: bold;
      cursor: pointer;
      margin-top: 18px;
      transition: background .2s;
    }

    .button:hover { background: #06b6d4; }
    .button:disabled { opacity: .45; cursor: not-allowed; }

    .session {
      margin-top: 20px;
      color: #9ca3af;
      font-size: 13px;
    }

    .session strong { color: #4ade80; }
    .session .offline { color: #f87171; }

    .hint {
      font-size: 12px;
      color: #fbbf24;
      margin-top: 12px;
    }

    .response-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 15px;
      margin-bottom: 18px;
    }

    .response-header h2 {
      font-size: 17px;
      margin: 0;
    }

    .status {
      font-size: 12px;
      padding: 7px 11px;
      border-radius: 5px;
      background: #18372c;
      color: #4ade80;
      font-weight: bold;
    }

    .status.error {
      background: #3b1b24;
      color: #f87171;
    }

    .terminal {
      min-height: 180px;
      padding: 20px;
      background: #080c14;
      border: 1px solid #202938;
      border-radius: 8px;
      overflow-x: auto;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      color: #86efac;
      font: 13px/1.7 monospace;
    }

    .footer {
      text-align: center;
      border-top: 1px solid #252c3a;
      margin-top: 35px;
      padding-top: 22px;
      color: #626e81;
      font-size: 12px;
    }

    @media (max-width: 650px) {
      .page { padding: 30px 18px; }
      .grid { grid-template-columns: 1fr; }
      .card { padding: 20px; }
      .brand { font-size: 27px; }
    }
  `;

  async function handleResponse(res: Response) {
    const text = await res.text();
    setStatus(res.status);

    try {
      setResponse(JSON.stringify(JSON.parse(text), null, 2));
    } catch {
      setResponse(text);
    }
  }

  async function login() {
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const text = await res.text();

      try {
        const data = JSON.parse(text);
        setToken(data.token ?? "");
        setResponse(JSON.stringify(data, null, 2));
      } catch {
        setToken("");
        setResponse(text);
      }

      setStatus(res.status);
    } catch {
      setStatus(null);
      setResponse("Erro ao conectar com a API.");
    } finally {
      setLoading(false);
    }
  }

  async function openDocument() {
    setLoading(true);

    try {
      const res = await fetch(`/api/documents/${encodeURIComponent(docId)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await handleResponse(res);
    } catch {
      setStatus(null);
      setResponse("Erro ao consultar documento.");
    } finally {
      setLoading(false);
    }
  }

  async function search() {
    setLoading(true);

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      await handleResponse(res);
    } catch {
      setStatus(null);
      setResponse("Erro ao realizar busca.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <style>{styles}</style>

      <main className="page">
        <div className="container">
          <header className="header">
            <h1 className="brand">
              Argus <span>Lab</span>
            </h1>
            <p className="subtitle">
              Laboratório de segurança de aplicações web.
            </p>
            <span className="environment">Ambiente local de testes</span>
          </header>

          <section className="card">
            <h2 className="section-title">01. Autenticação</h2>

            <div className="grid">
              <div className="field">
                <label>Usuário</label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Senha</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button className="button" onClick={login} disabled={loading}>
              {loading ? "Processando..." : "Entrar"}
            </button>

            <p className="session">
              Sessão:{" "}
              {token ? (
                <strong>Autenticada</strong>
              ) : (
                <strong className="offline">Não autenticada</strong>
              )}
            </p>
          </section>

          <section>
            <h2 className="section-title">02. Ferramentas de teste</h2>

            <div className="grid">
              <div className="card">
                <h3 className="section-title">Consulta de documentos</h3>

                <div className="field">
                  <label>ID do documento</label>
                  <input
                    value={docId}
                    onChange={(e) => setDocId(e.target.value)}
                  />
                </div>

                <button
                  className="button"
                  onClick={openDocument}
                  disabled={loading || !token}
                >
                  Consultar documento
                </button>

                {!token && (
                  <p className="hint">Faça login para consultar documentos.</p>
                )}
              </div>

              <div className="card">
                <h3 className="section-title">Pesquisa de conteúdo</h3>

                <div className="field">
                  <label>Termo de pesquisa</label>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") search();
                    }}
                    placeholder="Digite um termo..."
                  />
                </div>

                <button className="button" onClick={search} disabled={loading}>
                  Pesquisar
                </button>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="response-header">
              <h2>03. Resposta da API</h2>

              {status !== null && (
                <span className={`status ${status >= 400 ? "error" : ""}`}>
                  HTTP {status}
                </span>
              )}
            </div>

            <pre className="terminal">{response}</pre>
          </section>

          <footer className="footer">
            Argus Lab — Ambiente educacional de testes de segurança.
          </footer>
        </div>
      </main>
    </>
  );
}
