import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Accent",
};

export default function AIAccentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
