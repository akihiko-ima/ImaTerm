"use client";

import dynamic from "next/dynamic";

// Web Serial API・xterm.js・localStorage はブラウザでしか使えないため、
// サーバーでは描画せずクライアントでのみ読み込む
const SerialTerminal = dynamic(() => import("@/components/serial-terminal"), {
  ssr: false,
  loading: () => <div className="h-dvh bg-background" />,
});

export function ClientApp() {
  return <SerialTerminal />;
}
