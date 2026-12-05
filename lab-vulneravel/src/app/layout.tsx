export const metadata = { title: "Laboratório vulnerável (localhost)" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "32px auto", padding: "0 16px" }}>
        {children}
      </body>
    </html>
  );
}
