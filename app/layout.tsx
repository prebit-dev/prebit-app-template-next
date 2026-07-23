import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prebit App Template",
  description: "Official Next.js starter for Prebit Partner API apps",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
