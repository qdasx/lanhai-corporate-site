'use client'

import Link from 'next/link'

export const Dashboard = () => {
  const cards = [
    { label: '首页', href: '/admin/collections/homepage', icon: '🏠', description: 'Hero、About、Capabilities 等' },
    { label: '解决方案', href: '/admin/collections/solutions', icon: '📦', description: '管理所有解决方案' },
    { label: '关于我们', href: '/admin/collections/about', icon: '🏢', description: '公司介绍、价值观、团队' },
    { label: '行业', href: '/admin/collections/industries', icon: '🏭', description: '服务行业管理' },
    { label: '案例研究', href: '/admin/collections/cases', icon: '📋', description: '客户成功案例' },
    { label: '洞察文章', href: '/admin/collections/insights', icon: '📝', description: '博客/洞察内容' },
    { label: '联系页面', href: '/admin/collections/contact', icon: '📧', description: '联系信息、表单配置' },
    { label: '页脚', href: '/admin/collections/footer', icon: '🦶', description: '版权、链接、联系方式' },
    { label: '全局设置', href: '/admin/globals/site-settings', icon: '⚙️', description: '网站名称、Favicon、社交链接' },
  ]

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <h1>内容管理</h1>
        <p className="dashboard-subtitle">欢迎回来，管理员</p>
      </header>

      <section className="dashboard-grid">
        {cards.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="dashboard-card"
          >
            <span className="card-icon">{item.icon}</span>
            <div className="card-content">
              <span className="card-label">{item.label}</span>
              <span className="card-desc">{item.description}</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="leads-section">
        <div className="section-header">
          <h2>📩 最近线索</h2>
          <Link href="/admin/collections/contact-leads" className="view-all">
            查看全部
          </Link>
        </div>
        <div className="leads-preview">
          <p className="empty-state">暂无新线索</p>
        </div>
      </section>
    </div>
  )
}