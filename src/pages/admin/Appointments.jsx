import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Search, Filter, ChevronDown } from 'lucide-react';

const appointments = [
  { id: 1, client: 'Marcus Webb', date: 'Dec 18, 2025', time: '10:00 – 11:00', email: 'marcus@webb.co', phone: '+1 (212) 555-0142', reason: 'Corporate merger consultation for Q1 acquisition', status: 'confirmed' },
  { id: 2, client: 'Elena Rossi', date: 'Dec 18, 2025', time: '11:00 – 12:00', email: 'elena@rossi.it', phone: '+1 (212) 555-0198', reason: 'Intellectual property dispute — trademark infringement', status: 'confirmed' },
  { id: 3, client: 'James Chen', date: 'Dec 19, 2025', time: '09:00 – 10:00', email: 'j.chen@outlook.com', phone: '+1 (646) 555-0277', reason: 'Real estate closing — commercial property at 5th Ave', status: 'pending' },
  { id: 4, client: 'Sarah Blackwood', date: 'Dec 19, 2025', time: '14:00 – 15:00', email: 'sarah.b@gmail.com', phone: '+1 (917) 555-0301', reason: 'Employment contract review and negotiation', status: 'confirmed' },
  { id: 5, client: 'David Nakamura', date: 'Dec 20, 2025', time: '10:00 – 11:00', email: 'd.nakamura@corp.io', phone: '+1 (212) 555-0411', reason: 'Immigration visa application — H-1B transfer', status: 'cancelled' },
  { id: 6, client: 'Isabella Moreno', date: 'Dec 20, 2025', time: '15:00 – 16:00', email: 'isabella.m@mail.com', phone: '+1 (646) 555-0523', reason: 'Family law — custody arrangement modification', status: 'confirmed' },
  { id: 7, client: 'Robert Klein', date: 'Dec 22, 2025', time: '11:00 – 12:00', email: 'r.klein@finance.com', phone: '+1 (212) 555-0634', reason: 'Tax advisory — international holding structure', status: 'pending' },
  { id: 8, client: 'Aisha Patel', date: 'Dec 22, 2025', time: '13:00 – 14:00', email: 'a.patel@tech.co', phone: '+1 (917) 555-0745', reason: 'Criminal defense — preliminary consultation', status: 'confirmed' },
];

const statusStyles = {
  confirmed: 'bg-[#2D433D]/20 text-[#4DAA7D] border-[#2D433D]/30',
  pending: 'bg-[#C5A059]/10 text-[#C5A059] border-[#C5A059]/20',
  cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export default function Appointments() {
  const { t } = useLang();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = appointments.filter((a) => {
    const matchesSearch = a.client.toLowerCase().includes(search.toLowerCase()) ||
      a.reason.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8 lg:p-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-display text-2xl font-bold text-[#F9F9F7]">{t.admin.appointmentsPage.title}</h1>
        <p className="text-sm text-[#F9F9F7]/40 mt-1">Manage and review all scheduled consultations.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F9F9F7]/20" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.admin.appointmentsPage.search}
            className="pl-10 h-10 bg-[#F9F9F7]/5 border-[#F9F9F7]/10 text-[#F9F9F7] placeholder:text-[#F9F9F7]/20 rounded-sm focus:ring-2 focus:ring-[#C5A059] focus:border-[#C5A059]"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'confirmed', 'pending', 'cancelled'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-sm text-xs font-semibold tracking-wider uppercase transition-all duration-300 weighted-glide border
                ${statusFilter === s
                  ? 'bg-[#F9F9F7]/10 text-[#F9F9F7] border-[#F9F9F7]/20'
                  : 'bg-transparent text-[#F9F9F7]/30 border-[#F9F9F7]/5 hover:text-[#F9F9F7]/50 hover:border-[#F9F9F7]/10'
                }
              `}
            >
              {s === 'all' ? 'All' : s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="border border-[#F9F9F7]/5 rounded-sm overflow-hidden"
      >
        {/* Table Header */}
        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3 bg-[#F9F9F7]/[0.03] border-b border-[#F9F9F7]/5">
          <span className="col-span-2 text-xs font-semibold tracking-wider uppercase text-[#F9F9F7]/30">{t.admin.appointmentsPage.columns.client}</span>
          <span className="col-span-1 text-xs font-semibold tracking-wider uppercase text-[#F9F9F7]/30">{t.admin.appointmentsPage.columns.date}</span>
          <span className="col-span-1 text-xs font-semibold tracking-wider uppercase text-[#F9F9F7]/30">{t.admin.appointmentsPage.columns.time}</span>
          <span className="col-span-3 text-xs font-semibold tracking-wider uppercase text-[#F9F9F7]/30">{t.admin.appointmentsPage.columns.contact}</span>
          <span className="col-span-4 text-xs font-semibold tracking-wider uppercase text-[#F9F9F7]/30">{t.admin.appointmentsPage.columns.reason}</span>
          <span className="col-span-1 text-xs font-semibold tracking-wider uppercase text-[#F9F9F7]/30">{t.admin.appointmentsPage.columns.status}</span>
        </div>

        {/* Rows */}
        {filtered.map((appt, i) => (
          <motion.div
            key={appt.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.03 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 px-6 py-4 border-b border-[#F9F9F7]/5 hover:bg-[#F9F9F7]/[0.03] transition-all duration-300 weighted-glide group"
          >
            <div className="col-span-2">
              <span className="text-sm font-medium text-[#F9F9F7]">{appt.client}</span>
            </div>
            <div className="col-span-1">
              <span className="text-sm text-[#F9F9F7]/60">{appt.date}</span>
            </div>
            <div className="col-span-1">
              <span className="text-sm text-[#F9F9F7]/60 font-mono text-xs">{appt.time}</span>
            </div>
            <div className="col-span-3">
              <div className="text-sm text-[#F9F9F7]/60">{appt.email}</div>
              <div className="text-xs text-[#F9F9F7]/30 mt-0.5">{appt.phone}</div>
            </div>
            <div className="col-span-4">
              <span className="text-sm text-[#F9F9F7]/50 line-clamp-1">{appt.reason}</span>
            </div>
            <div className="col-span-1">
              <span className={`inline-flex px-2.5 py-1 rounded-sm text-[10px] font-semibold tracking-wider uppercase border ${statusStyles[appt.status]}`}>
                {appt.status}
              </span>
            </div>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <div className="px-6 py-16 text-center text-sm text-[#F9F9F7]/30">
            No appointments match your criteria.
          </div>
        )}
      </motion.div>
    </div>
  );
}