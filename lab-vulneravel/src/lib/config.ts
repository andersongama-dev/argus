// // FALHA 5 (segredo no código): chave administrativa embutida como valor padrão.
// export function adminApiKey(): string | undefined {
//   return process.env.ADMIN_API_KEY ?? "super-secret-admin-key-2024";
// }

export function adminApiKey(): string | undefined {
  return process.env.ADMIN_API_KEY;
}
