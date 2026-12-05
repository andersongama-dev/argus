/*
import { getDb } from "../../../lib/db";
import { createSession } from "../../../lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const username = String(body?.username ?? "");
  const password = String(body?.password ?? "");

  const db = await getDb();

  // FALHA 1 (SQL injection): a consulta é montada concatenando a entrada.
  // FALHA 3 (sem limite de tentativas): permite adivinhar senhas à vontade.
  const result = db.exec(
    `SELECT id, username, role FROM users WHERE username = '${username}' AND password = '${password}'`,
  );

  const row = result[0]?.values[0];
  if (!row) {
    return Response.json({ error: "Usuário ou senha inválidos." }, { status: 401 });
  }

  const user = { id: Number(row[0]), username: String(row[1]), role: String(row[2]) };
  return Response.json({ token: createSession(user), user });
}
*/

import { getDb } from "../../../lib/db";
import { createSession } from "../../../lib/auth";
import bcrypt from "bcryptjs";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

const attempts = new Map<string, { count: number; expiresAt: number }>();

export function resetLoginState() {
  attempts.clear();
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

    const now = Date.now();

    let record = attempts.get(ip);

    if (record && now >= record.expiresAt) {
      attempts.delete(ip);
      record = undefined;
    }

    if (record && record.count >= MAX_ATTEMPTS) {
      return Response.json(
        { error: "Muitas tentativas. Tente novamente mais tarde." },
        {
          status: 429,
          headers: {
            "Retry-After": String(Math.ceil((record.expiresAt - now) / 1000)),
          },
        },
      );
    }

    const body = await req.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return Response.json({ error: "Requisição inválida." }, { status: 400 });
    }

    const username =
      typeof body.username === "string" ? body.username.trim() : "";

    const password = typeof body.password === "string" ? body.password : "";

    if (
      !username ||
      !password ||
      username.length > 100 ||
      password.length > 128
    ) {
      return Response.json(
        { error: "Usuário ou senha inválidos." },
        { status: 400 },
      );
    }

    const db = await getDb();

    const result = db.exec(
      `SELECT id, username, role, password
       FROM users
       WHERE username = ?
       LIMIT 1`,
      [username],
    );

    const row = result[0]?.values[0];

    const passwordHash = row ? String(row[3]) : null;

    const dummyHash =
      "$2b$12$S9eHZHzMNqLnVKnO8b7p1OCeQx9ST5yuRkjHKQUy/dOnJ2ZJrX4Vm";

    const validPassword = await bcrypt.compare(
      password,
      passwordHash ?? dummyHash,
    );

    if (!row || !passwordHash || !validPassword) {
      const current = attempts.get(ip);

      attempts.set(ip, {
        count: (current?.count ?? 0) + 1,
        expiresAt: current?.expiresAt ?? now + WINDOW_MS,
      });

      return Response.json(
        { error: "Usuário ou senha inválidos." },
        { status: 401 },
      );
    }

    attempts.delete(ip);

    const user = {
      id: Number(row[0]),
      username: String(row[1]),
      role: String(row[2]),
    };

    const token = createSession(user);

    return Response.json({
      token,
      user,
    });
  } catch (error) {
    console.error("Erro no login:", error);

    return Response.json(
      { error: "Erro interno ao realizar autenticação." },
      { status: 500 },
    );
  }
}
