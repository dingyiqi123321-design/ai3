import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Project Manager - 多人协作项目管理系统',
  description: '现代、简洁的多人协作项目管理平台，支持子项目、优先级和时间管理',
  keywords: '项目管理, 多人协作, 任务管理, 团队协作',
  authors: [{ name: 'Project Manager Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className={`${inter.className} h-full`}>{children}</body>
    </html>
  )
}