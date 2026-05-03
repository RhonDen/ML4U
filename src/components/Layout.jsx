import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

function Navbar() {
  const location = useLocation();
  
  const navLinks = [
    { path: '/', label: 'Heroes' },
    { path: '/esports', label: 'Esports' },
    { path: '/quiz', label: 'Quiz' },
    { path: '/mseries', label: 'M-Series' },
  ];

  return (
    <nav className="navbar">
      <div className="max-w-7xl px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 pro-hover">
            <span className="text-2xl">🎮</span>
            <span className="text-xl font-bold text-hero" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ML4U</span>
          </Link>
          <div className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link relative pro-hover ${location.pathname === link.path ? 'nav-link-active' : ''}`}
              >
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar"
                    className="nav-underline"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

function Layout({ children }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-7xl px-4 py-8 container">
        {children}
      </main>
      <footer className="footer mt-12">
        <div className="max-w-7xl px-4 text-center text-muted">
          <p>ML4U - Mobile Legends Guidebook & Esports Hub</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
