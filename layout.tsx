import "./globals.css";
import React from 'react';

export const metadata = { title: 'Contab App', description: 'Starter contabilidade' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-neutral-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
