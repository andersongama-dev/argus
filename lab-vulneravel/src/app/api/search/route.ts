// FALHA 7 (XSS refletido): o texto buscado volta no HTML sem escape.
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  const html = `<h1>Resultados para: ${q}</h1><p>Nenhum resultado.</p>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
