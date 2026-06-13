import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { DollarSign, CalendarDays, Users, TrendingUp, SlidersHorizontal } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import StatCard from '@/components/admin/StatCard';

const revenueData = [
  { month: 'Jan', revenue: 42000, appointments: 32 },
  { month: 'Feb', revenue: 48000, appointments: 38 },
  { month: 'Mar', revenue: 55000, appointments: 45 },
  { month: 'Apr', revenue: 51000, appointments: 41 },
  { month: 'May', revenue: 63000, appointments: 52 },
  { month: 'Jun', revenue: 72000, appointments: 58 },
  { month: 'Jul', revenue: 68000, appointments: 55 },
  { month: 'Aug', revenue: 79000, appointments: 64 },
  { month: 'Sep', revenue: 85000, appointments: 68 },
  { month: 'Oct', revenue: 91000, appointments: 72 },
  { month: 'Nov', revenue: 88000, appointments: 70 },
  { month: 'Dec', revenue: 95000, appointments: 76 },
];

const weeklyData = [
  { day: 'Mon', count: 12 },
  { day: 'Tue', count: 18 },
  { day: 'Wed', count: 15 },
  { day: 'Thu', count: 22 },
  { day: 'Fri', count: 20 },
  { day: 'Sat', count: 8 },
  { day: 'Sun', count: 3 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0A0C10] border border-[#F9F9F7]/10 rounded-sm px-4 py-3 shadow-xl">
      <p className="text-xs text-[#F9F9F7]/50 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-semibold text-[#F9F9F7]">
          {p.name === 'revenue' ? `$${p.value.toLocaleString()}` : p.value}
        </p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const { t } = useLang();
  const [filter, setFilter] = useState('year');

  return (
    <div className="p-8 lg:p-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#F9F9F7]">{t.admin.dashboard.title}</h1>
          <p className="text-sm text-[#F9F9F7]/40 mt-1">Overview of firm performance and metrics.</p>
        </div>
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="w-4 h-4 text-[#F9F9F7]/30" />
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-40 h-9 bg-[#F9F9F7]/5 border-[#F9F9F7]/10 text-[#F9F9F7] text-sm rounded-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#0A0C10] border-[#F9F9F7]/10">
              <SelectItem value="week" className="text-[#F9F9F7] focus:bg-[#F9F9F7]/10 focus:text-[#F9F9F7]">This Week</SelectItem>
              <SelectItem value="month" className="text-[#F9F9F7] focus:bg-[#F9F9F7]/10 focus:text-[#F9F9F7]">This Month</SelectItem>
              <SelectItem value="quarter" className="text-[#F9F9F7] focus:bg-[#F9F9F7]/10 focus:text-[#F9F9F7]">This Quarter</SelectItem>
              <SelectItem value="year" className="text-[#F9F9F7] focus:bg-[#F9F9F7]/10 focus:text-[#F9F9F7]">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
        <StatCard title={t.admin.dashboard.revenue} value="$837K" change="12.5" positive icon={DollarSign} delay={0} />
        <StatCard title={t.admin.dashboard.appointments} value="621" change="8.2" positive icon={CalendarDays} delay={0.05} />
        <StatCard title={t.admin.dashboard.clients} value="184" change="15.3" positive icon={Users} delay={0.1} />
        <StatCard title={t.admin.dashboard.convRate} value="73.4%" change="2.1" positive={false} icon={TrendingUp} delay={0.15} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="xl:col-span-2 bg-[#F9F9F7]/[0.03] border border-[#F9F9F7]/5 rounded-sm p-6"
        >
          <h3 className="text-sm font-semibold text-[#F9F9F7]/70 mb-6">{t.admin.dashboard.revenueChart}</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2D433D" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2D433D" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(249,249,247,0.05)" />
                <XAxis dataKey="month" tick={{ fill: 'rgba(249,249,247,0.3)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(249,249,247,0.3)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#2D433D" strokeWidth={2} fill="url(#revenueGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Weekly Appointments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="bg-[#F9F9F7]/[0.03] border border-[#F9F9F7]/5 rounded-sm p-6"
        >
          <h3 className="text-sm font-semibold text-[#F9F9F7]/70 mb-6">{t.admin.dashboard.appointChart}</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(249,249,247,0.05)" />
                <XAxis dataKey="day" tick={{ fill: 'rgba(249,249,247,0.3)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(249,249,247,0.3)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" fill="#C5A059" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}