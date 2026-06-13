import { Link } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { ArrowRight, Scale, Shield, Award } from 'lucide-react';

const heroImage = 'https://media.base44.com/images/public/6a2b6e8c63e0d7c9a3f45574/64618381a_generated_95f3a664.png';

const stats = [
  { value: '25+', label: 'Years of Excellence' },
  { value: '3,200+', label: 'Cases Resolved' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '$4.2B', label: 'Recovered for Clients' },
];

export default function Home() {
  const { t } = useLang();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[calc(100vh-4rem)] flex">
        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-center px-6 lg:px-16 xl:px-24 py-20 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="h-px w-12 bg-accent" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">Sovereign Legal Group</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-bold leading-[1.05] tracking-tight text-foreground text-balance">
              {t.hero.headline}
            </h1>

            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-md">
              {t.hero.sub}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/book"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground text-sm font-semibold tracking-wide rounded-sm hover:bg-accent hover:text-accent-foreground transition-all duration-500 weighted-glide"
              >
                {t.hero.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 weighted-glide" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground text-sm font-medium rounded-sm hover:bg-secondary transition-all duration-500 weighted-glide"
              >
                {t.nav.services}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right Image Monolith */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="hidden lg:block w-[45%] relative"
        >
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Modern brutalist architecture with dramatic lighting"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/20 to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                className={`py-10 px-6 text-center ${i < 3 ? 'border-r border-border' : ''} ${i < 2 ? 'border-b lg:border-b-0 border-border' : ''}`}
              >
                <div className="font-display text-3xl lg:text-4xl font-bold text-foreground">{stat.value}</div>
                <div className="mt-2 text-xs font-medium tracking-widest uppercase text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {[
              { icon: Scale, title: 'Unwavering Integrity', desc: 'Every case is built on a foundation of absolute transparency and ethical excellence.' },
              { icon: Shield, title: 'Strategic Protection', desc: 'We architect legal strategies that anticipate challenges before they arise.' },
              { icon: Award, title: 'Proven Excellence', desc: 'Decades of landmark victories that have set industry-defining precedents.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                className="bg-background p-10 lg:p-14 group hover:bg-secondary/50 transition-colors duration-500 weighted-glide"
              >
                <item.icon className="w-6 h-6 text-accent mb-6" strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-semibold text-foreground mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary-foreground">
              Ready to Build Your Defense?
            </h2>
            <p className="mt-3 text-primary-foreground/70 text-lg">
              Schedule a confidential consultation with our team today.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground text-sm font-semibold tracking-wide rounded-sm hover:bg-accent/90 transition-all duration-500 weighted-glide whitespace-nowrap"
          >
            {t.hero.cta}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}