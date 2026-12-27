import type { Metadata } from "next";
import AppBottomNav from "@/components/app-bottom-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "onYou",
  description: "Temukan seseorang dengan nilai dan tujuan hidup yang sejalan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}<AppBottomNav /></body>
    </html>
  );
}
