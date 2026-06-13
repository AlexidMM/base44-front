import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowRight, Lock } from 'lucide-react';

export default function AdminLogin() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/admin/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0A0C10] flex items-center justify-center px-6">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
        backgroundSize: '32px 32px',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 bg-[#C5A059] rounded-sm flex items-center justify-center">
            <span className="text-[#0A0C10] font-display text-lg font-bold leading-none">S</span>
          </div>
          <span className="font-display text-xl font-semibold tracking-tight text-[#F9F9F7]">SOVEREIGN</span>
        </div>

        <h1 className="font-display text-3xl font-bold text-[#F9F9F7] mb-2">
          {t.admin.login.title}
        </h1>
        <p className="text-[#F9F9F7]/50 text-sm mb-10">
          {t.admin.login.subtitle}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label className="text-xs font-semibold tracking-wider uppercase text-[#F9F9F7]/40">
              {t.admin.login.email}
            </Label>
            <Input
              type="email"
              defaultValue="admin@sovereignlaw.com"
              className="h-12 rounded-sm bg-[#F9F9F7]/5 border-[#F9F9F7]/10 text-[#F9F9F7] placeholder:text-[#F9F9F7]/20 focus:ring-2 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all weighted-glide"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-semibold tracking-wider uppercase text-[#F9F9F7]/40">
              {t.admin.login.password}
            </Label>
            <Input
              type="password"
              defaultValue="password123"
              className="h-12 rounded-sm bg-[#F9F9F7]/5 border-[#F9F9F7]/10 text-[#F9F9F7] placeholder:text-[#F9F9F7]/20 focus:ring-2 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all weighted-glide"
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox id="remember" className="border-[#F9F9F7]/20 data-[state=checked]:bg-[#C5A059] data-[state=checked]:border-[#C5A059]" />
            <label htmlFor="remember" className="text-sm text-[#F9F9F7]/50 cursor-pointer">
              {t.admin.login.remember}
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 h-12 bg-[#C5A059] text-[#0A0C10] font-semibold text-sm rounded-sm hover:bg-[#C5A059]/90 transition-all duration-500 weighted-glide disabled:opacity-60"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-[#0A0C10]/30 border-t-[#0A0C10] rounded-full animate-spin" />
            ) : (
              <>
                {t.admin.login.submit}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 flex items-center gap-2 text-xs text-[#F9F9F7]/30">
          <Lock className="w-3.5 h-3.5" />
          <span>Secure, encrypted connection. Access restricted to authorized personnel.</span>
        </div>
      </motion.div>
    </div>
  );
}