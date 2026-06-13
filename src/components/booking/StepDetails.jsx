import { useLang } from '@/lib/i18n';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function StepDetails({ form, onFormChange }) {
  const { t } = useLang();

  const handleChange = (field, value) => {
    onFormChange({ ...form, [field]: value });
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            {t.booking.firstName}
          </Label>
          <Input
            value={form.firstName || ''}
            onChange={(e) => handleChange('firstName', e.target.value)}
            className="h-12 rounded-sm border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-accent focus:border-accent transition-all weighted-glide"
            placeholder="Alexander"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            {t.booking.lastName}
          </Label>
          <Input
            value={form.lastName || ''}
            onChange={(e) => handleChange('lastName', e.target.value)}
            className="h-12 rounded-sm border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-accent focus:border-accent transition-all weighted-glide"
            placeholder="Mercer"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            {t.booking.phone}
          </Label>
          <Input
            type="tel"
            value={form.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="h-12 rounded-sm border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-accent focus:border-accent transition-all weighted-glide"
            placeholder="+1 (212) 555-0190"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            {t.booking.email}
          </Label>
          <Input
            type="email"
            value={form.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            className="h-12 rounded-sm border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-accent focus:border-accent transition-all weighted-glide"
            placeholder="alexander@example.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
          {t.booking.reason}
        </Label>
        <Textarea
          value={form.reason || ''}
          onChange={(e) => handleChange('reason', e.target.value)}
          rows={6}
          className="rounded-sm border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-accent focus:border-accent transition-all weighted-glide resize-none"
          placeholder={t.booking.reasonPlaceholder}
        />
      </div>
    </div>
  );
}