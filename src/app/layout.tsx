import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BudgetBuddy — Konačno znaš gde ti ide novac",
  description:
    "BudgetBuddy ti pomaže da pratiš troškove, vidiš sve pretplate i obaveze na jednom mestu, i planiraš unapred — bez stresa i komplikacija.",
  keywords: ["budžet", "finansije", "praćenje troškova", "pretplate", "planiranje"],
  openGraph: {
    title: "BudgetBuddy",
    description: "Manje stresa. Više jasnoće. Konačno znaš gde ti ide novac.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sr">
      <body>{children}</body>
    </html>
  );
}
