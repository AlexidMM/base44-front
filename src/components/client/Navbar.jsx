import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/services', label: t.nav.services },
    { to: '/team', label: t.nav.team },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
            <span className="text-primary-foreground font-display text-lg font-bold leading-none">S</span>
          </div>
          <span className="font-display text-xl font-semibold tracking-tight hidden sm:block">SOVEREIGN</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 weighted-glide ${
                isActive(l.to) ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <div className="relative flex items-center bg-secondary rounded-full p-0.5 text-xs font-medium">
            <button
              onClick={() => setLang('en')}
              className={`relative z-10 px-3 py-1 rounded-full transition-colors duration-300 weighted-glide ${
                lang === 'en' ? 'text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('es')}
              className={`relative z-10 px-3 py-1 rounded-full transition-colors duration-300 weighted-glide ${
                lang === 'es' ? 'text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              ES
            </button>
            <motion.div
              className="absolute top-0.5 bottom-0.5 bg-primary rounded-full"
              initial={false}
              animate={{ left: lang === 'en' ? '2px' : '50%', width: 'calc(50% - 4px)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </div>

          {/* CTA */}
          <Link
            to="/book"
            className="hidden md:inline-flex items-center px-5 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-sm hover:bg-accent hover:text-accent-foreground transition-all duration-500 weighted-glide"
          >
            {t.nav.book}
          </Link>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-1" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-background border-b border-border"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="text-lg font-medium text-foreground"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/book"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-sm"
              >
                {t.nav.book}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}