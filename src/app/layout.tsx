import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Калькулятор распределения доходов EdTech",
  description: "Демонстрация модели распределения доходов для платформы подписки EdTech",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark">
      <body className="antialiased bg-slate-900 text-slate-100">{children}</body>
    </html>
  );
}

