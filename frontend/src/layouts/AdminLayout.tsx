import { Outlet, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-surface-elevated border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-text hover:text-brand-purple transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Назад к дашборду</span>
          </Link>
        </div>
      </header>
      <main className="container mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
