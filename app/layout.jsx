import { Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

const repository = 'https://github.com/fwangwenxin/my-knowledge'

export const metadata = {
  title: { default: '个人知识库', template: '%s | 个人知识库' },
  description: '学习笔记、项目记录和参考资料。'
}

export default async function RootLayout({ children }) {
  return (
    <html lang="zh-CN" dir="ltr" suppressHydrationWarning>
      <Head>{null}</Head>
      <body>
        <Layout
          navbar={<Navbar logo={<strong>个人知识库</strong>} projectLink={repository}>{null}</Navbar>}
          pageMap={await getPageMap()}
          docsRepositoryBase={repository + '/tree/main/app'}
          editLink="编辑此页"
          feedback={{ content: '反馈问题' }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
