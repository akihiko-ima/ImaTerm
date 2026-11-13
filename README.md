<div align="center">

# 🔌 ImaTerm

**インストール不要。ブラウザを開くだけで使える UART シリアルターミナル。**

Tera Term や minicom の代わりに、Chrome / Edge から USB シリアルのデバイスへ直接つながります。<br>
ZMODEM（`rz` / `sz`）でファイルも送受信できます。

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=fff)
![Web Serial API](https://img.shields.io/badge/Web_Serial_API-Chromium-4285f4?logo=googlechrome&logoColor=fff)

<img src="docs/demo.gif" alt="ポートを追加して接続し、ボードの起動ログを受信してシェルでコマンドを実行するデモ" width="880">

<sub>ポートを追加 → ボーレートを選択 → 接続 → 起動ログを受信 → ログインしてコマンドを実行 → 端末サイズを <code>stty</code> で通知</sub>

</div>

---

## ✨ 特徴

| | |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 🌐 **ブラウザだけで動く** | ドライバや専用ソフトは不要。URL を開けば、どの PC でもすぐにシリアルコンソールが使えます |
| 🖥️ **本物のターミナル** | [xterm.js](https://xtermjs.org/) を使っているので、ANSI カラー・カーソル移動・`vi` や `top` などの全画面アプリもそのまま表示できます |
| 📁 **ZMODEM でファイル転送** | ファイルをターミナルにドロップするとデバイスへ送信（`rz` を自動で起動）。デバイスで `sz file` を実行すると PC に自動でダウンロードされます |
| 📐 **端末サイズの通知** | ウィンドウの幅と高さを `stty rows/cols` でデバイスに送り、表示の崩れを防ぎます |
| 📝 **ログを保存** | 受信したデータを、エスケープシーケンスを取り除いたテキスト（UTF-8 BOM・CRLF）で保存します。Windows のメモ帳でも文字化けしません |
| 💾 **設定を記憶** | 通信設定と一度許可したポートは、次回開いたときにも残っています |

<img src="docs/screenshot.png" alt="接続中の画面" width="880">

## 🚀 使い方

1. 左のサイドバーの **「ポートを追加…」** を押し、ブラウザのダイアログでデバイスを選びます
2. ボーレートなどの通信設定を選びます（初期値は `115200 8N1`）
3. **「接続」** を押すと、右側のターミナルで送受信できます

### ファイル転送 (ZMODEM)

デバイス側に `rz` / `sz` が必要です（Yocto では `lrzsz` パッケージ）。

- **PC → デバイス**: シェルのプロンプトが出ている状態で、ツールバーの「ファイルを送信」を押すか、ターミナルにファイルをドロップします。カレントディレクトリに保存されます（同じ名前のファイルがあるときは上書きせずスキップします）
- **デバイス → PC**: ターミナルで `sz ファイル名` を実行すると、自動でダウンロードされます

> [!NOTE]
>
> - 転送中のキー入力はデバイスに送りません。中止するときは「キャンセル」を押してください
> - 115200 bps では最大で約 11 KB/秒です（1 MB で約 1 分半）。大きなファイルは `scp` などを使ってください
> - 使っている zmodem.js は再送に対応していないので、データの化けを見つけると転送を中止します。もう一度転送してください

## 🛠️ 開発

```sh
npm install
npm run dev     # 開発サーバー (http://localhost:3000)
npm run build   # 本番ビルド
npm run start   # ビルドしたものを起動
npm run lint
```

### ディレクトリ構成

```bash
src/
├── app/
│   ├── layout.tsx            # ルートレイアウト（ダークテーマ・メタデータ）
│   ├── page.tsx              # エントリーポイント
│   ├── globals.css           # Tailwind CSS v4 + shadcn/ui のテーマ（VS Code Dark+ 風）
│   └── icon.svg              # ファビコン
├── components/
│   ├── client-app.tsx        # ブラウザでだけ読み込むためのラッパー（ssr: false）
│   ├── serial-terminal.tsx   # 画面全体（ツールバー・ターミナル・ファイル転送）
│   ├── connection-sidebar.tsx# ポート選択・通信設定・DTR/RTS・接続ボタン
│   ├── terminal-view.tsx     # xterm.js のラッパー
│   ├── transfer-panel.tsx    # ファイル転送の進み具合
│   └── ui/                   # shadcn/ui のコンポーネント
├── hooks/
│   └── use-serial.ts         # Web Serial API の接続・読み書き・抜き差しの検出
└── lib/
    ├── serial.ts             # 通信設定・ポート名の判別・ログの整形
    └── zmodem.ts             # zmodem.js を使ったファイル転送
```
