import { Link } from 'react-router-dom';
import { useLang } from '@/lib/i18n';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-display text-lg font-bold leading-none">S</span>
              </div>
              <span className="font-display text-xl font-semibold tracking-tight">SOVEREIGN</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Strategic legal counsel for those who build empires. Precision, integrity, and unwavering commitment to excellence.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Navigate</h4>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-sm text-foreground hover:text-accent transition-colors weighted-glide">{t.nav.home}</Link>
              <Link to="/services" className="text-sm text-foreground hover:text-accent transition-colors weighted-glide">{t.nav.services}</Link>
              <Link to="/team" className="text-sm text-foreground hover:text-accent transition-colors weighted-glide">{t.nav.team}</Link>
              <Link to="/book" className="text-sm text-foreground hover:text-accent transition-colors weighted-glide">{t.nav.book}</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-foreground">
              <span>info@sovereignlaw.com</span>
              <span>+1 (212) 555-0190</span>
              <span>450 Park Avenue, 32nd Floor<br />New York, NY 10022</span>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2025 Sovereign Legal Group. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}