import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ title, value, change, positive, icon: Icon, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      className="bg-[#F9F9F7]/[0.03] border border-[#F9F9F7]/5 rounded-sm p-6 hover:bg-[#F9F9F7]/[0.05] transition-all duration-500 weighted-glide"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-xs font-semibold tracking-wider uppercase text-[#F9F9F7]/30">{title}</span>
        {Icon && <Icon className="w-4 h-4 text-[#C5A059]" strokeWidth={1.5} />}
      </div>
      <div className="font-display text-3xl font-bold text-[#F9F9F7] mb-2">{value}</div>
      <div className={`flex items-center gap-1 text-xs font-medium ${positive ? 'text-[#2D7A5A]' : 'text-red-400'}`}>
        {positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        <span>{change}% vs last month</span>
      </div>
    </motion.div>
  );
}