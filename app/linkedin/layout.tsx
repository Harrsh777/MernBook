import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LinkedIn",
};

export default function LinkedinLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
