import { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    nav: { home: 'Home', services: 'Services', team: 'Team', book: 'Book Appointment' },
    hero: {
      headline: 'THE ARCHITECTURE OF JUSTICE',
      sub: 'Strategic legal counsel for those who build empires. We don\'t just represent — we architect outcomes.',
      cta: 'Book an Appointment',
    },
    services: {
      title: 'Legal Services',
      subtitle: 'Precision counsel across every discipline of law.',
      items: [
        { title: 'Corporate Law', desc: 'Strategic guidance for mergers, acquisitions, and corporate governance. We architect the legal frameworks that protect your business interests and accelerate growth.', stat: '98% Success Rate' },
        { title: 'Litigation & Dispute', desc: 'Aggressive courtroom advocacy paired with meticulous preparation. Our litigators are recognized for their precision and unwavering commitment to favorable outcomes.', stat: '94% Win Rate' },
        { title: 'Real Estate', desc: 'From commercial developments to residential transactions, we navigate the complexities of property law with surgical precision and deep market insight.', stat: '$2.1B Managed' },
        { title: 'Intellectual Property', desc: 'Comprehensive protection for your innovations, trademarks, and creative works. We safeguard the ideas that define your competitive advantage.', stat: '1,200+ Patents' },
        { title: 'Tax Advisory', desc: 'Sophisticated tax planning and compliance strategies that optimize your financial position while maintaining full regulatory adherence.', stat: '15+ Years Avg.' },
        { title: 'Family Law', desc: 'Compassionate yet decisive representation in family matters. We protect what matters most — your family\'s future and financial security.', stat: '96% Settled' },
        { title: 'Immigration', desc: 'Expert navigation through complex immigration procedures. From work visas to citizenship, we chart the clearest path forward for individuals and corporations.', stat: '2,000+ Cases' },
        { title: 'Criminal Defense', desc: 'Fearless defense strategy rooted in meticulous case analysis. Every client receives the full weight of our firm\'s resources and expertise.', stat: '91% Favorable' },
        { title: 'Employment Law', desc: 'Protecting employer and employee rights with equal rigor. We resolve workplace disputes and ensure compliance with evolving labor regulations.', stat: '850+ Clients' },
      ],
    },
    team: {
      title: 'The Council',
      subtitle: 'Who We Are',
      members: [
        { name: 'Alexander Mercer', role: 'Managing Partner', bio: 'With over 25 years of experience in corporate litigation, Alexander has led landmark cases that have reshaped industry standards. Harvard Law, Class of \'98.' },
        { name: 'Victoria Ashford', role: 'Senior Partner', bio: 'Victoria\'s expertise in intellectual property and technology law has earned her recognition as one of the top 50 legal minds in the country. Stanford Law.' },
        { name: 'Daniel Cortez', role: 'Associate Partner', bio: 'A rising force in real estate and commercial law, Daniel brings a fresh, analytical approach to complex transactions. Columbia Law, Magna Cum Laude.' },
      ],
    },
    booking: {
      title: 'Book Your Consultation',
      subtitle: 'Select a date and time that works for you.',
      step1: 'Schedule',
      step2: 'Details',
      step3: 'Payment',
      firstName: 'First Name',
      lastName: 'Last Name',
      phone: 'Phone Number',
      email: 'Email Address',
      reason: 'Reason for Appointment',
      reasonPlaceholder: 'Please describe your legal matter in detail. The more information you provide, the better we can prepare for your consultation...',
      continue: 'Continue',
      back: 'Back',
      payConfirm: 'Pay & Confirm Appointment',
      cardNumber: 'Card Number',
      expiry: 'MM / YY',
      cvc: 'CVC',
      nameOnCard: 'Name on Card',
      consultationFee: 'Consultation Fee',
    },
    admin: {
      login: { title: 'Admin Portal', subtitle: 'Enter your credentials to continue.', email: 'Email', password: 'Password', remember: 'Remember me', submit: 'Sign In' },
      sidebar: { dashboard: 'Dashboard', appointments: 'Appointments', logout: 'Logout' },
      dashboard: {
        title: 'Dashboard',
        revenue: 'Revenue',
        appointments: 'Appointments',
        clients: 'New Clients',
        convRate: 'Conversion Rate',
        revenueChart: 'Revenue Overview',
        appointChart: 'Appointment Trends',
        filters: 'Filters',
      },
      appointmentsPage: {
        title: 'Appointments',
        search: 'Search by client name...',
        columns: { client: 'Client', date: 'Date', time: 'Time', contact: 'Contact', reason: 'Reason', status: 'Status' },
      },
    },
  },
  es: {
    nav: { home: 'Inicio', services: 'Servicios', team: 'Equipo', book: 'Agendar Cita' },
    hero: {
      headline: 'LA ARQUITECTURA DE LA JUSTICIA',
      sub: 'Asesoría legal estratégica para quienes construyen imperios. No solo representamos — arquitectamos resultados.',
      cta: 'Agendar una Cita',
    },
    services: {
      title: 'Servicios Legales',
      subtitle: 'Asesoría precisa en todas las disciplinas del derecho.',
      items: [
        { title: 'Derecho Corporativo', desc: 'Orientación estratégica para fusiones, adquisiciones y gobierno corporativo. Arquitectamos los marcos legales que protegen sus intereses comerciales.', stat: '98% Éxito' },
        { title: 'Litigio y Disputas', desc: 'Defensa agresiva en tribunales combinada con preparación meticulosa. Nuestros litigantes son reconocidos por su precisión y compromiso.', stat: '94% Victorias' },
        { title: 'Bienes Raíces', desc: 'Desde desarrollos comerciales hasta transacciones residenciales, navegamos las complejidades del derecho inmobiliario con precisión quirúrgica.', stat: '$2.1B Gestionados' },
        { title: 'Propiedad Intelectual', desc: 'Protección integral para sus innovaciones, marcas y obras creativas. Salvaguardamos las ideas que definen su ventaja competitiva.', stat: '1,200+ Patentes' },
        { title: 'Asesoría Fiscal', desc: 'Estrategias sofisticadas de planificación fiscal y cumplimiento que optimizan su posición financiera manteniendo plena adherencia regulatoria.', stat: '15+ Años Prom.' },
        { title: 'Derecho Familiar', desc: 'Representación compasiva pero decisiva en asuntos familiares. Protegemos lo que más importa — el futuro y la seguridad financiera de su familia.', stat: '96% Resueltos' },
        { title: 'Inmigración', desc: 'Navegación experta a través de procedimientos migratorios complejos. Desde visas de trabajo hasta ciudadanía, trazamos el camino más claro.', stat: '2,000+ Casos' },
        { title: 'Defensa Penal', desc: 'Estrategia de defensa intrépida basada en análisis meticuloso de casos. Cada cliente recibe el peso completo de los recursos de nuestra firma.', stat: '91% Favorable' },
        { title: 'Derecho Laboral', desc: 'Protegiendo los derechos de empleadores y empleados con igual rigor. Resolvemos disputas laborales y aseguramos cumplimiento.', stat: '850+ Clientes' },
      ],
    },
    team: {
      title: 'El Consejo',
      subtitle: 'Quiénes Somos',
      members: [
        { name: 'Alexander Mercer', role: 'Socio Director', bio: 'Con más de 25 años de experiencia en litigios corporativos, Alexander ha liderado casos emblemáticos que han redefinido los estándares de la industria.' },
        { name: 'Victoria Ashford', role: 'Socia Senior', bio: 'La experiencia de Victoria en propiedad intelectual y derecho tecnológico le ha valido el reconocimiento como una de las 50 mentes legales más destacadas del país.' },
        { name: 'Daniel Cortez', role: 'Socio Asociado', bio: 'Una fuerza emergente en derecho inmobiliario y comercial, Daniel aporta un enfoque fresco y analítico a transacciones complejas.' },
      ],
    },
    booking: {
      title: 'Agende su Consulta',
      subtitle: 'Seleccione una fecha y hora que le convenga.',
      step1: 'Horario',
      step2: 'Detalles',
      step3: 'Pago',
      firstName: 'Nombre',
      lastName: 'Apellidos',
      phone: 'Teléfono',
      email: 'Correo Electrónico',
      reason: 'Motivo de la Cita',
      reasonPlaceholder: 'Por favor describa su asunto legal en detalle. Mientras más información proporcione, mejor podremos prepararnos para su consulta...',
      continue: 'Continuar',
      back: 'Volver',
      payConfirm: 'Pagar y Confirmar Cita',
      cardNumber: 'Número de Tarjeta',
      expiry: 'MM / AA',
      cvc: 'CVC',
      nameOnCard: 'Nombre en la Tarjeta',
      consultationFee: 'Honorario de Consulta',
    },
    admin: {
      login: { title: 'Portal Administrativo', subtitle: 'Ingrese sus credenciales para continuar.', email: 'Correo', password: 'Contraseña', remember: 'Recordarme', submit: 'Iniciar Sesión' },
      sidebar: { dashboard: 'Panel', appointments: 'Citas', logout: 'Cerrar Sesión' },
      dashboard: {
        title: 'Panel de Control',
        revenue: 'Ingresos',
        appointments: 'Citas',
        clients: 'Nuevos Clientes',
        convRate: 'Tasa de Conversión',
        revenueChart: 'Resumen de Ingresos',
        appointChart: 'Tendencias de Citas',
        filters: 'Filtros',
      },
      appointmentsPage: {
        title: 'Citas',
        search: 'Buscar por nombre del cliente...',
        columns: { client: 'Cliente', date: 'Fecha', time: 'Hora', contact: 'Contacto', reason: 'Motivo', status: 'Estado' },
      },
    },
  },
};

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = translations[lang];
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}