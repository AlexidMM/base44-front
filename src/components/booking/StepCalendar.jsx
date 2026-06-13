import { useState, useMemo } from 'react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, isBefore, startOfDay, getDay } from 'date-fns';

const timeSlots = [
  '09:00 – 10:00', '10:00 – 11:00', '11:00 – 12:00',
  '13:00 – 14:00', '14:00 – 15:00', '15:00 – 16:00',
  '16:00 – 17:00',
];

export default function StepCalendar({ date, time, onDateChange, onTimeChange }) {
  const { t } = useLang();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    const allDays = eachDayOfInterval({ start, end });
    const padStart = getDay(start);
    return { allDays, padStart };
  }, [currentMonth]);

  const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Calendar */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-lg font-semibold text-foreground">
            {format(currentMonth, 'MMMM yyyy')}
          </h3>
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="p-2 rounded-sm border border-border hover:bg-secondary transition-colors weighted-glide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-2 rounded-sm border border-border hover:bg-secondary transition-colors weighted-glide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-0">
          {dayNames.map((d) => (
            <div key={d} className="text-center py-2 text-xs font-medium text-muted-foreground tracking-wider">
              {d}
            </div>
          ))}
          {Array(days.padStart).fill(null).map((_, i) => (
            <div key={`pad-${i}`} />
          ))}
          {days.allDays.map((day) => {
            const isPast = isBefore(day, startOfDay(new Date()));
            const isSelected = date && isSameDay(day, date);
            const isCurrentDay = isToday(day);

            return (
              <button
                key={day.toISOString()}
                disabled={isPast}
                onClick={() => onDateChange(day)}
                className={`relative aspect-square flex items-center justify-center text-sm font-medium rounded-sm transition-all duration-300 weighted-glide
                  ${isPast ? 'text-muted-foreground/30 cursor-not-allowed' : 'hover:bg-secondary cursor-pointer'}
                  ${isSelected ? 'bg-primary text-primary-foreground hover:bg-primary' : ''}
                  ${isCurrentDay && !isSelected ? 'text-accent font-bold' : ''}
                `}
              >
                {format(day, 'd')}
                {isSelected && (
                  <motion.div
                    layoutId="calendar-glow"
                    className="absolute inset-0 rounded-sm ring-2 ring-primary/30"
                    transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Slots */}
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground mb-6">
          {date ? format(date, 'EEEE, MMMM d') : 'Select a date'}
        </h3>
        <div className="space-y-2">
          {date ? timeSlots.map((slot) => (
            <motion.button
              key={slot}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => onTimeChange(slot)}
              className={`w-full text-left px-5 py-3.5 rounded-sm border text-sm font-medium transition-all duration-300 weighted-glide
                ${time === slot
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border hover:border-accent/50 hover:bg-secondary/50'
                }
              `}
            >
              {slot}
            </motion.button>
          )) : (
            <p className="text-sm text-muted-foreground">Please select a date to view available times.</p>
          )}
        </div>
      </div>
    </div>
  );
}