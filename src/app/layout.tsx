import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/analytics";
import "./globals.css";

export const metadata: Metadata = {
  title: "ImaTerm",
  description:
    "ブラウザだけで動く UART シリアルターミナル。Web Serial API でデバイスと直接通信し、ZMODEM によるファイル転送にも対応。",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#1e1e1e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className="dark">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
