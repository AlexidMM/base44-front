import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCard, Lock, Check } from 'lucide-react';
import { format } from 'date-fns';

export default function StepPayment({ date, time, form }) {
  const { t } = useLang();
  const [method, setMethod] = useState('card');

  return (
    <div className="max-w-xl mx-auto">
      {/* Summary */}
      <div className="rounded-sm border border-border p-6 mb-8 bg-secondary/30">
        <h4 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-4">Appointment Summary</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Client</span>
            <span className="font-medium text-foreground">{form.firstName} {form.lastName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date</span>
            <span className="font-medium text-foreground">{date ? format(date, 'MMMM d, yyyy') : '—'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Time</span>
            <span className="font-medium text-foreground">{time || '—'}</span>
          </div>
          <div className="border-t border-border my-3" />
          <div className="flex justify-between">
            <span className="font-medium text-foreground">{t.booking.consultationFee}</span>
            <span className="font-display text-lg font-bold text-foreground">$350.00</span>
          </div>
        </div>
      </div>

      {/* Payment Method Toggle */}
      <div className="flex gap-3 mb-8">
        {['card', 'paypal'].map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m)}
            className={`flex-1 py-3 px-4 rounded-sm border text-sm font-medium transition-all duration-300 weighted-glide
              ${method === m
                ? 'border-accent bg-accent/5 text-foreground'
                : 'border-border text-muted-foreground hover:border-border/80'
              }
            `}
          >
            {m === 'card' ? (
              <div className="flex items-center justify-center gap-2">
                <CreditCard className="w-4 h-4" />
                Credit Card
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 font-semibold">
                PayPal
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Card Form */}
      {method === 'card' && (
        <div className="space-y-5">
          <div className="space-y-2">
            <Label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
              {t.booking.nameOnCard}
            </Label>
            <Input
              className="h-12 rounded-sm border-border bg-background focus:ring-2 focus:ring-accent focus:border-accent transition-all weighted-glide"
              placeholder="Alexander Mercer"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
              {t.booking.cardNumber}
            </Label>
            <Input
              className="h-12 rounded-sm border-border bg-background focus:ring-2 focus:ring-accent focus:border-accent transition-all weighted-glide font-mono tracking-wider"
              placeholder="4242 4242 4242 4242"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                {t.booking.expiry}
              </Label>
              <Input
                className="h-12 rounded-sm border-border bg-background focus:ring-2 focus:ring-accent focus:border-accent transition-all weighted-glide font-mono"
                placeholder="12 / 28"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                {t.booking.cvc}
              </Label>
              <Input
                className="h-12 rounded-sm border-border bg-background focus:ring-2 focus:ring-accent focus:border-accent transition-all weighted-glide font-mono"
                placeholder="•••"
              />
            </div>
          </div>
        </div>
      )}

      {method === 'paypal' && (
        <div className="text-center py-12 border border-dashed border-border rounded-sm">
          <p className="text-sm text-muted-foreground">You will be redirected to PayPal to complete payment.</p>
        </div>
      )}

      {/* Security note */}
      <div className="flex items-center gap-2 mt-6 text-xs text-muted-foreground">
        <Lock className="w-3.5 h-3.5" />
        <span>Your payment information is encrypted and secure. 256-bit SSL.</span>
      </div>
    </div>
  );
}