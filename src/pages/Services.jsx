import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Building2, Gavel, Home as HomeIcon, Lightbulb, Calculator,
  Heart, Globe, ShieldAlert, Users, ArrowRight, ChevronDown
} from 'lucide-react';

const icons = [Building2, Gavel, HomeIcon, Lightbulb, Calculator, Heart, Globe, ShieldAlert, Users];

export default function Services() {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-16 lg:pt-28 lg:pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">Practice Areas</span>
            </div>
            <h1 className="font-display text-4xl lg:text-6xl font-bold text-foreground tracking-tight">
              {t.services.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-lg">
              {t.services.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-sm overflow-hidden">
            {t.services.items.map((service, i) => {
              const Icon = icons[i];
              const isOpen = expanded === i;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 3) * 0.1, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  onClick={() => setExpanded(isOpen ? null : i)}
                  className="bg-background p-8 lg:p-10 cursor-pointer group hover:bg-secondary/40 transition-all duration-500 weighted-glide"
                >
                  <div className="flex items-start justify-between">
                    <Icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground transition-transform duration-500 weighted-glide ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-foreground">{service.title}</h3>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                          {service.desc}
                        </p>
                        <div className="mt-5 flex items-center justify-between">
                          <span className="text-xs font-semibold tracking-wider uppercase text-accent">{service.stat}</span>
                          <Link
                            to="/book"
                            className="text-xs font-medium text-foreground flex items-center gap-1 hover:text-accent transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Consult <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!isOpen && (
                    <p className="mt-3 text-xs font-medium tracking-wider uppercase text-muted-foreground/60">
                      {service.stat}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}