"use client";

import { useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("alice");
  const [password, setPassword] = useState("alice123");
  const [token, setToken] = useState("");
  const [docId, setDocId] = useState("2");
  const [q, setQ] = useState("");
  const [out, setOut] = useState("");

  async function show(res: Response) {
    setOut(`${res.status}\n` + (await res.text()));
  }

  async function login() {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const text = await res.text();
    try {
      const data = JSON.parse(text);
      if (data.token) setToken(data.token);
    } catch {}
    setOut(`${res.status}\n${text}`);
  }

  return (
    <main>
      <h1>Laboratório vulnerável</h1>
      <p>
        Sistema fictício, só para treino em <code>localhost</code>. Dados descartáveis.
      </p>

      <h2>Entrar</h2>
      <input value={username} onChange={(e) => setUsername(e.target.value)} aria-label="Usuário" />{" "}
      <input value={password} onChange={(e) => setPassword(e.target.value)} aria-label="Senha" type="text" />{" "}
      <button onClick={login}>Entrar</button>

      <h2>Abrir documento</h2>
      <input value={docId} onChange={(e) => setDocId(e.target.value)} aria-label="ID do documento" size={4} />{" "}
      <button onClick={async () => show(await fetch(`/api/documents/${encodeURIComponent(docId)}`, { headers: { authorization: `Bearer ${token}` } }))}>
        Abrir
      </button>

      <h2>Buscar</h2>
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Termo" />{" "}
      <button onClick={async () => show(await fetch(`/api/search?q=${encodeURIComponent(q)}`))}>Buscar</button>

      <h2>Resposta</h2>
      <pre style={{ whiteSpace: "pre-wrap", background: "#f4f4f4", padding: 12 }}>{out || "—"}</pre>
    </main>
  );
}
