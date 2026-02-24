import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <span className="text-white text-lg font-bold">3D</span>
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-gray-900 text-lg leading-none">ShowRoom</span>
            <span className="block text-xs text-brand-500 font-medium">Furniture & Electronics</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-brand-600' : 'text-gray-600 hover:text-brand-600'}`}
          >
            Showroom
          </Link>
          {isAdmin && (
            <>
              <Link
                to="/admin"
                className={`text-sm font-medium transition-colors ${location.pathname === '/admin' ? 'text-brand-600' : 'text-gray-600 hover:text-brand-600'}`}
              >
                Products
              </Link>
              <Link
                to="/admin/metrics"
                className={`text-sm font-medium transition-colors ${location.pathname === '/admin/metrics' ? 'text-brand-600' : 'text-gray-600 hover:text-brand-600'}`}
              >
                Metrics
              </Link>
            </>
          )}
          <Link
            to="/admin"
            className="text-sm font-medium px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
          >
            {isAdmin ? 'Admin Panel' : 'Admin'}
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 space-y-1.5">
            <span
              className={`block h-0.5 bg-gray-700 transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span className={`block h-0.5 bg-gray-700 transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span
              className={`block h-0.5 bg-gray-700 transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-2 animate-fade-in">
          <Link
            to="/"
            className="block py-2 text-gray-700 hover:text-brand-600 font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Showroom
          </Link>
          <Link
            to="/admin"
            className="block py-2 text-gray-700 hover:text-brand-600 font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Admin
          </Link>
          {isAdmin && (
            <Link
              to="/admin/metrics"
              className="block py-2 text-gray-700 hover:text-brand-600 font-medium"
              onClick={() => setMenuOpen(false)}
            >
              Metrics
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
