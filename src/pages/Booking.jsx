import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import StepCalendar from '@/components/booking/StepCalendar';
import StepDetails from '@/components/booking/StepDetails';
import StepPayment from '@/components/booking/StepPayment';

export default function Booking() {
  const { t } = useLang();
  const [step, setStep] = useState(0);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState('');
  const [form, setForm] = useState({});
  const [confirmed, setConfirmed] = useState(false);

  const steps = [t.booking.step1, t.booking.step2, t.booking.step3];

  const canContinue = () => {
    if (step === 0) return date && time;
    if (step === 1) return form.firstName && form.lastName && form.email;
    return true;
  };

  if (confirmed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
            <Check className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="font-display text-3xl font-bold text-foreground mb-3">Confirmed</h2>
          <p className="text-muted-foreground leading-relaxed">
            Your consultation has been booked. A confirmation email has been sent to {form.email}.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">Consultation</span>
          </div>
          <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            {t.booking.title}
          </h1>
          <p className="mt-3 text-muted-foreground">{t.booking.subtitle}</p>
        </motion.div>

        {/* Step Indicator */}
        <div className="flex items-center gap-0 mb-12">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-500 weighted-glide ${
                  i <= step ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                }`}>
                  {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${
                  i <= step ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-12 lg:w-20 h-px mx-3 transition-colors duration-500 weighted-glide ${
                  i < step ? 'bg-primary' : 'bg-border'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {step === 0 && (
              <StepCalendar date={date} time={time} onDateChange={setDate} onTimeChange={setTime} />
            )}
            {step === 1 && (
              <StepDetails form={form} onFormChange={setForm} />
            )}
            {step === 2 && (
              <StepPayment date={date} time={time} form={form} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between border-t border-border pt-8">
          {step > 0 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors weighted-glide"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.booking.back}
            </button>
          ) : <div />}

          {step < 2 ? (
            <button
              onClick={() => canContinue() && setStep(step + 1)}
              disabled={!canContinue()}
              className={`flex items-center gap-2 px-8 py-3.5 text-sm font-semibold rounded-sm transition-all duration-500 weighted-glide
                ${canContinue()
                  ? 'bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground'
                  : 'bg-secondary text-muted-foreground cursor-not-allowed'
                }
              `}
            >
              {t.booking.continue}
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => setConfirmed(true)}
              className="flex items-center gap-2 px-8 py-3.5 bg-accent text-accent-foreground text-sm font-semibold rounded-sm hover:bg-accent/90 transition-all duration-500 weighted-glide"
            >
              {t.booking.payConfirm}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}