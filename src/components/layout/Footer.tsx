import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">3D</span>
              </div>
              <span className="text-white font-bold text-lg">ShowRoom</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Explore top furniture & electronics in immersive 3D. Rotate, zoom, and enquire instantly via WhatsApp.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-brand-400 transition-colors">Showroom</Link></li>
              <li><Link to="/?category=Sofa" className="hover:text-brand-400 transition-colors">Sofas & Chairs</Link></li>
              <li><Link to="/?category=TV" className="hover:text-brand-400 transition-colors">Electronics</Link></li>
              <li><Link to="/admin" className="hover:text-brand-400 transition-colors">Admin Panel</Link></li>
            </ul>
          </div>

          {/* Attribution */}
          <div>
            <h3 className="text-white font-semibold mb-3">3D Model Attribution</h3>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li>
                <a
                  href="https://github.com/KhronosGroup/glTF-Sample-Assets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-400 transition-colors"
                >
                  KhronosGroup glTF Sample Assets — CC0 / CC BY
                </a>
              </li>
              <li>
                <a
                  href="https://modelviewer.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-400 transition-colors"
                >
                  Google model-viewer — Apache 2.0
                </a>
              </li>
              <li className="text-gray-500 pt-1">
                See individual product pages for specific model licenses.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} 3D ShowRoom. Demo MVP — for illustration only.</p>
          <p>
            Powered by{' '}
            <a href="https://modelviewer.dev" target="_blank" rel="noopener noreferrer" className="hover:text-brand-400">
              &lt;model-viewer&gt;
            </a>{' '}
            &{' '}
            <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer" className="hover:text-brand-400">
              Vite
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
