import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";

export const metadata: Metadata = {
  title: { default: "BizComply | Business compliance, made clearer", template: "%s | BizComply" },
  description: "Understand business obligations, organize evidence, and manage compliance workflows in one place.",
  applicationName: "BizComply",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}