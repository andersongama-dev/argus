// import { getDb, queryAll } from "../../../../lib/db";
// import { adminApiKey } from "../../../../lib/config";

// export async function GET(req: Request) {
//   const key = req.headers.get("x-api-key");
//   if (!key || key !== adminApiKey()) {
//     return Response.json({ error: "Chave inválida." }, { status: 401 });
//   }

//   const db = await getDb();
//   // FALHA 6 (continuação): devolve também a coluna de senhas.
//   const users = queryAll(db, "SELECT * FROM users");
//   return Response.json({ users });
// }

import { getDb, queryAll } from "../../../../lib/db";
import { adminApiKey } from "../../../../lib/config";

export async function GET(req: Request) {
  const key = req.headers.get("x-api-key");

  if (!key || key !== adminApiKey()) {
    return Response.json({ error: "Chave inválida." }, { status: 401 });
  }

  const db = await getDb();

  const users = queryAll(db, "SELECT id, username, role FROM users");

  return Response.json({ users });
}
