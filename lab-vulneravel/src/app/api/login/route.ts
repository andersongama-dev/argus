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
