import { getDb, queryAll } from "../../../lib/db";
import { getSession } from "../../../lib/auth";

// Lista os documentos do próprio usuário.
export async function GET(req: Request) {
  const session = getSession(req);
  if (!session)
    return Response.json({ error: "Não autenticado." }, { status: 401 });

  const db = await getDb();
  const docs = queryAll(
    db,
    "SELECT id, title FROM documents WHERE owner_id = ?",
    [session.userId],
  );
  return Response.json({ documents: docs });
}
