import { getDb, queryAll } from "../../../../lib/db";
import { getSession } from "../../../../lib/auth";

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = getSession(req);
  if (!session) return Response.json({ error: "Não autenticado." }, { status: 401 });

  const { id } = await ctx.params;
  const db = await getDb();
  const [doc] = queryAll(db, "SELECT id, owner_id, title, content FROM documents WHERE id = ?", [Number(id)]);
  if (!doc) return Response.json({ error: "Documento não encontrado." }, { status: 404 });

  // FALHA 2 (IDOR / controle de acesso): não confere se o documento é do usuário.
  return Response.json({ document: doc });
}
