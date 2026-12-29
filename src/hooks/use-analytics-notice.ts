import { useEffect } from 'react'
import { toast } from 'sonner'
import { GA_ID } from '@/lib/analytics'

const STORAGE_KEY = 'analytics.notice.v1'
const DETAIL_URL = 'https://github.com/akihiko-ima/ImaTerm#プライバシー'

export function useAnalyticsNotice() {
  useEffect(() => {
    if (!GA_ID || localStorage.getItem(STORAGE_KEY) === '1') return
    const markAsRead = () => localStorage.setItem(STORAGE_KEY, '1')
    toast.info('アクセス状況の計測について', {
      id: 'analytics-notice', // 開発時の二重実行でも 1 つだけ表示する
      description:
        '利用状況を知るため、Google アナリティクスでアクセス数などを集計しています（Cookie を使用）。シリアル通信の内容や転送ファイルは収集していません。',
      duration: Infinity,
      action: { label: 'OK', onClick: markAsRead },
      cancel: {
        label: '詳細',
        onClick: () => {
          markAsRead()
          window.open(DETAIL_URL, '_blank', 'noopener')
        },
      },
      onDismiss: markAsRead,
    })
  }, [])
}
