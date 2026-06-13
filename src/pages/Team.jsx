import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone } from 'lucide-react';

const portraits = [
  'https://media.base44.com/images/public/6a2b6e8c63e0d7c9a3f45574/b8e07ae76_generated_610f2e4c.png',
  'https://media.base44.com/images/public/6a2b6e8c63e0d7c9a3f45574/3268d5403_generated_a7571f80.png',
  'https://media.base44.com/images/public/6a2b6e8c63e0d7c9a3f45574/a018ab1e2_generated_5345b6ac.png',
];

export default function Team() {
  const { t } = useLang();
  const [selected, setSelected] = useState(null);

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
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">{t.team.subtitle}</span>
            </div>
            <h1 className="font-display text-4xl lg:text-6xl font-bold text-foreground tracking-tight">
              {t.team.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {t.team.members.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                onClick={() => setSelected(i)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-secondary">
                  <img
                    src={portraits[i]}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 weighted-glide group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 weighted-glide" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 weighted-glide">
                    <span className="text-xs font-semibold tracking-wider uppercase text-accent">View Profile</span>
                  </div>
                </div>
                <div className="mt-5">
                  <h3 className="font-display text-xl font-semibold text-foreground">{member.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Side Sheet Drawer */}
      <AnimatePresence>
        {selected !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-lg bg-background border-l border-border overflow-y-auto"
            >
              <div className="p-6 lg:p-10">
                <button
                  onClick={() => setSelected(null)}
                  className="mb-8 p-2 rounded-sm border border-border hover:bg-secondary transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-secondary mb-8">
                  <img
                    src={portraits[selected]}
                    alt={t.team.members[selected].name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <div className="h-px w-8 bg-accent" />
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">
                    {t.team.members[selected].role}
                  </span>
                </div>

                <h2 className="font-display text-3xl font-bold text-foreground mb-6">
                  {t.team.members[selected].name}
                </h2>

                <p className="text-muted-foreground leading-relaxed mb-8">
                  {t.team.members[selected].bio}
                </p>

                <div className="space-y-3 pt-6 border-t border-border">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4 text-accent" strokeWidth={1.5} />
                    <span>{t.team.members[selected].name.split(' ')[0].toLowerCase()}@sovereignlaw.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4 text-accent" strokeWidth={1.5} />
                    <span>+1 (212) 555-019{selected + 1}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}