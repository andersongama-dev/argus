import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetDb } from "../src/lib/db";
import { resetAuthState } from "../src/lib/auth";
import {
  POST as loginRoute,
  resetLoginState,
} from "../src/app/api/login/route";
import { GET as listDocsRoute } from "../src/app/api/documents/route";
import { GET as getDocRoute } from "../src/app/api/documents/[id]/route";
import { GET as searchRoute } from "../src/app/api/search/route";
import { GET as adminUsersRoute } from "../src/app/api/admin/users/route";

const BASE = "http://localhost:3001";
const LEAKED_KEY = "super-secret-admin-key-2024"; // chave que estava no código-fonte

function login(username: string, password: string) {
  return loginRoute(
    new Request(`${BASE}/api/login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username, password }),
    }),
  );
}

async function tokenOf(username: string, password: string): Promise<string> {
  const res = await login(username, password);
  expect(res.status).toBe(200);
  return (await res.json()).token;
}

function getDoc(id: number, token: string) {
  return getDocRoute(
    new Request(`${BASE}/api/documents/${id}`, {
      headers: { authorization: `Bearer ${token}` },
    }),
    { params: Promise.resolve({ id: String(id) }) },
  );
}

beforeEach(() => {
  resetDb();
  resetAuthState();
  resetLoginState();
});

afterEach(() => {
  vi.useRealTimers();
  delete process.env.ADMIN_API_KEY;
});

describe("Funcionamento normal (não pode quebrar com as correções)", () => {
  it("login legítimo funciona e devolve token", async () => {
    const res = await login("alice", "alice123");
    expect(res.status).toBe(200);
    expect((await res.json()).token).toBeTruthy();
  });

  it("senha errada é recusada", async () => {
    expect((await login("alice", "errada")).status).toBe(401);
  });

  it("usuário abre o próprio documento", async () => {
    const token = await tokenOf("alice", "alice123");
    expect((await getDoc(2, token)).status).toBe(200);
  });
});

describe("Falha 1: SQL injection no login", () => {
  it("entrada maliciosa no usuário não autentica como admin", async () => {
    const res = await login("admin'--", "qualquer");
    expect(res.status).toBe(401);
  });

  it("condição sempre verdadeira na senha não autentica", async () => {
    const res = await login("alice", "x' OR '1'='1");
    expect(res.status).toBe(401);
  });
});

describe("Falha 2: acesso ao documento de outro usuário (IDOR)", () => {
  it("alice não lê o documento do bob", async () => {
    const token = await tokenOf("alice", "alice123");
    const res = await getDoc(3, token);
    expect(res.status).toBe(403);
    expect(await res.text()).not.toContain("Conteúdo fictício do Bob");
  });

  it("sem token não lê documento nenhum", async () => {
    expect((await getDoc(2, "")).status).toBe(401);
  });
});

describe("Falha 3: sem limite de tentativas de login", () => {
  it("bloqueia depois de 5 tentativas erradas seguidas", async () => {
    for (let i = 0; i < 5; i++) {
      expect((await login("alice", `errada${i}`)).status).toBe(401);
    }
    expect((await login("alice", "errada-de-novo")).status).toBe(429);
  });
});

describe("Falha 4: sessão que nunca expira", () => {
  it("token deixa de valer depois de 16 minutos", async () => {
    const token = await tokenOf("alice", "alice123");
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.now() + 16 * 60 * 1000);
    const res = await listDocsRoute(
      new Request(`${BASE}/api/documents`, {
        headers: { authorization: `Bearer ${token}` },
      }),
    );
    expect(res.status).toBe(401);
  });
});

describe("Falha 5: segredo no código-fonte", () => {
  it("a chave que estava no código não abre mais o painel", async () => {
    const res = await adminUsersRoute(
      new Request(`${BASE}/api/admin/users`, {
        headers: { "x-api-key": LEAKED_KEY },
      }),
    );
    expect(res.status).not.toBe(200);
  });
});

describe("Falha 6: senhas em texto puro", () => {
  it("o painel não devolve senhas", async () => {
    process.env.ADMIN_API_KEY = "chave-de-teste-123";
    const res = await adminUsersRoute(
      new Request(`${BASE}/api/admin/users`, {
        headers: { "x-api-key": "chave-de-teste-123" },
      }),
    );
    expect(res.status).toBe(200);
    const body = await res.text();
    expect(body).not.toContain("alice123");
    expect(body).not.toContain("admin-demo-pass");
  });

  it("o banco não guarda a senha original", async () => {
    const { getDb, queryAll } = await import("../src/lib/db");
    const rows = queryAll(
      await getDb(),
      "SELECT password FROM users WHERE username = ?",
      ["alice"],
    );
    expect(rows[0].password).not.toBe("alice123");
  });
});

describe("Falha 7: XSS refletido na busca", () => {
  it("o texto buscado não volta como HTML executável", async () => {
    const payload = "<script>alert(1)</script>";
    const res = await searchRoute(
      new Request(`${BASE}/api/search?q=${encodeURIComponent(payload)}`),
    );
    const body = await res.text();
    expect(body).not.toContain("<script>");
    expect(body).toContain("&lt;script&gt;");
  });

  it("busca comum continua mostrando o termo", async () => {
    const res = await searchRoute(new Request(`${BASE}/api/search?q=contrato`));
    expect(await res.text()).toContain("contrato");
  });
});
