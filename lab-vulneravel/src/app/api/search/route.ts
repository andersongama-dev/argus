// // FALHA 7 (XSS refletido): o texto buscado volta no HTML sem escape.
// export async function GET(req: Request) {
//   const q = new URL(req.url).searchParams.get("q") ?? "";
//   const html = `<h1>Resultados para: ${q}</h1><p>Nenhum resultado.</p>`;
//   return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
// }

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";

  const safeQuery = escapeHtml(q);

  const html = `<h1>Resultados para: ${safeQuery}</h1><p>Nenhum resultado.</p>`;

  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
