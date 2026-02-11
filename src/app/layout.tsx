import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SupportChat from "@/components/SupportChat";

const inter = Inter({ 
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CourseGenie.AI — Создавайте профессиональные курсы за 2 недели",
  description: "Платформа для создания образовательных продуктов с помощью ИИ и проверенных методологий. Превратите вашу экспертизу в курс, который продаётся.",
  keywords: ["создание курсов", "онлайн-курсы", "методология ADDIE", "образовательные продукты", "CourseGenie"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        {children}
        <SupportChat />
      </body>
    </html>
  );
}
