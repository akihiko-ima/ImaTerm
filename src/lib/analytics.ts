// 本番ビルドで、測定 ID が設定されているときだけ計測する
const id = process.env.NEXT_PUBLIC_GA_ID

export const GA_ID =
  process.env.NODE_ENV === 'production' && id && /^G-[A-Z0-9]+$/.test(id) ? id : null
