// import { getDb, queryAll } from "../../../../lib/db";
// import { getSession } from "../../../../lib/auth";

// export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
//   const session = getSession(req);
//   if (!session) return Response.json({ error: "Não autenticado." }, { status: 401 });

//   const { id } = await ctx.params;
//   const db = await getDb();
//   const [doc] = queryAll(db, "SELECT id, owner_id, title, content FROM documents WHERE id = ?", [Number(id)]);
//   if (!doc) return Response.json({ error: "Documento não encontrado." }, { status: 404 });

//   // FALHA 2 (IDOR / controle de acesso): não confere se o documento é do usuário.
//   return Response.json({ document: doc });
// }

import { getDb, queryAll } from "../../../../lib/db";
import { getSession } from "../../../../lib/auth";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(req: Request, context: RouteContext) {
  try {
    const session = getSession(req);

    if (!session) {
      return Response.json({ error: "Não autenticado." }, { status: 401 });
    }

    const { id: documentId } = await context.params;
    const id = Number(documentId);

    if (!Number.isInteger(id) || id <= 0) {
      return Response.json({ error: "Documento inválido." }, { status: 400 });
    }

    const db = await getDb();

    const docs = queryAll(
      db,
      `SELECT id, owner_id, title, content
       FROM documents
       WHERE id = ?`,
      [id],
    );

    const doc = docs[0];

    if (!doc) {
      return Response.json(
        { error: "Documento não encontrado." },
        { status: 404 },
      );
    }

    console.log("DEBUG IDOR:", {
      documentId: id,
      documentOwner: doc.owner_id,
      sessionUserId: session.userId,
    });

    if (Number(doc.owner_id) !== Number(session.userId)) {
      return Response.json({ error: "Acesso negado." }, { status: 403 });
    }

    return Response.json({
      document: doc,
    });
  } catch (error) {
    console.error("Erro ao buscar documento:", error);

    return Response.json(
      { error: "Erro interno ao buscar documento." },
      { status: 500 },
    );
  }
}
