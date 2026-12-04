import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // sql.js carrega um arquivo .wasm do node_modules; precisa ficar fora do bundle.
  serverExternalPackages: ["sql.js"],
};

export default nextConfig;
