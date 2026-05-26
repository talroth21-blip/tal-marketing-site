import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Target, BarChart2, TrendingUp, Users, CheckCircle, Phone, Mail,
  ArrowLeft, Star, Zap, Shield, Eye, Handshake, DollarSign, Rocket,
  ChevronDown, Menu, X, MessageCircle, AlertTriangle
} from 'lucide-react'
import './App.css'

/* ── tiny helpers ── */
const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } } }
const stagger = (delay = 0.1) => ({ hidden: {}, visible: { transition: { staggerChildren: delay } } })

function WhatsAppIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

function Section({ id, children, style, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      id={id}
      ref={ref}
      className={`section ${className}`}
      style={style}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger()}
    >
      {children}
    </motion.section>
  )
}

/* ── Navbar ── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const links = [
    { label: 'בית', href: '#hero' },
    { label: 'שירותים', href: '#services' },
    { label: 'מסלולים', href: '#pricing' },
    { label: 'למה אני', href: '#why' },
    { label: 'צור קשר', href: '#contact' },
  ]

  const scrollTo = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          {/* Logo — always visible */}
          <div className="navbar__logo" onClick={() => scrollTo('#hero')}>
            <span className="logo-tr">TR</span>
            <span className="logo-text">Marketing</span>
          </div>

          {/* Desktop links */}
          <ul className="navbar__links">
            {links.map(l => (
              <li key={l.label}>
                <button onClick={() => scrollTo(l.href)} className="nav-link">{l.label}</button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <button className="btn btn--gold navbar__cta" onClick={() => scrollTo('#contact')}>
            בואו נדבר
          </button>

          {/* Mobile: CTA (small) + burger — both always in the row */}
          <div className="navbar__mobile-actions">
            <button className="btn btn--gold navbar__mobile-cta" onClick={() => scrollTo('#contact')}>
              בואו נדבר
            </button>
            <button
              className="navbar__burger"
              onClick={() => setOpen(o => !o)}
              aria-label="תפריט"
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              className="navbar__mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
            >
              <div className="navbar__mobile-menu-inner">
                {links.map(l => (
                  <button
                    key={l.label}
                    onClick={() => scrollTo(l.href)}
                    className="nav-link nav-link--mobile"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}

/* ── Hero ── */
function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__bg">
        <div className="hero__circle hero__circle--1" />
        <div className="hero__circle hero__circle--2" />
        <div className="hero__circle hero__circle--3" />
        <div className="hero__grid" />
      </div>
      <div className="hero__content">
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Zap size={14} />
          <span>שיווק שמביא תוצאות אמיתיות</span>
        </motion.div>
        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.75, ease: 'easeOut' }}
        >
          הלידים שלך,<br />
          <span className="text-gold">ההצלחה שלי.</span>
        </motion.h1>
        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.65 }}
        >
          אני לא סוכנות. אני השותף השיווקי שאתה צריך — כזה שמביא לקוחות אמיתיים, עוקב אחרי כל שקל, ומצמיח עסקים לטווח הרחוק.
        </motion.p>
        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
        >
          <button className="btn btn--gold btn--lg" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
            רוצה לשמוע עוד
            <ArrowLeft size={18} />
          </button>
          <button className="btn btn--outline btn--lg" onClick={() => document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' })}>
            המסלולים שלי
          </button>
        </motion.div>
        <motion.div
          className="hero__stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          {[['50+', 'לקוחות מרוצים'], ['3X', 'צמיחה ממוצעת בלידים'], ['100%', 'שקיפות מלאה']].map(([num, label]) => (
            <div key={label} className="hero__stat">
              <span className="hero__stat-num">{num}</span>
              <span className="hero__stat-label">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
      <motion.div
        className="hero__scroll"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  )
}

/* ── Services ── */
const services = [
  {
    icon: <Target size={28} />,
    title: 'שיווק ממומן',
    desc: 'קמפיינים ממוקדים ב-Meta ו-Google שמביאים לידים רלוונטיים ואיכותיים — עם אופטימיזציה שוטפת ועין על כל שקל.',
  },
  {
    icon: <BarChart2 size={28} />,
    title: 'ייעוץ שיווקי',
    desc: 'בניית אסטרטגיה שיווקית מלאה המותאמת לעסק שלך — מניתוח קהל יעד ועד מסרים שיווקיים שעובדים.',
  },
  {
    icon: <TrendingUp size={28} />,
    title: 'שיווק אורגני',
    desc: 'בניית נוכחות דיגיטלית חזקה באמצעות תוכן, SEO ומדיה חברתית — כדי שלקוחות ימצאו אותך לפני שהם מחפשים.',
  },
  {
    icon: <Users size={28} />,
    title: 'ניהול מכירות',
    desc: 'הטמעת תהליכי מכירה שיטתיים, ניהול CRM ותסריטי מכירה שמגדילים את שיעורי הסגירה שלך.',
  },
]

function Services() {
  return (
    <Section id="services" className="section--light">
      <div className="container">
        <motion.div variants={fadeUp} className="section-header">
          <span className="section-label">השירותים שלי</span>
          <h2 className="section-title">הכלים שיצמיחו את העסק שלך</h2>
          <p className="section-sub">כל שירות מתוכנן להביא תוצאות מדידות — לא עיסוק, תוצאות.</p>
        </motion.div>
        <div className="services__grid">
          {services.map((s, i) => (
            <motion.div key={i} variants={fadeUp} className="service-card">
              <div className="service-card__icon">{s.icon}</div>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.desc}</p>
              <div className="service-card__arrow"><ArrowLeft size={16} /></div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ── Pricing ── */
const plans = [
  {
    name: 'מסלול מדרגות',
    tag: 'הבחירה הפופולרית',
    desc: 'הפופולרי ביותר — מלא, מקיף ומותאם לצמיחה אמיתית ומהירה.',
    features: [
      'ניהול 3 קמפיינים מלאים',
      'דוחות שבועיים מפורטים',
      'אסטרטגיה + תוכן חודשי',
      'ליווי אישי שוטף',
      'אופטימיזציה שוטפת',
    ],
    highlighted: true,
    cta: 'הצטרף עכשיו',
    badge: 'הכי פופולרי',
  },
  {
    name: 'מסלול פרימיום',
    tag: 'שיווק ברמה הכי גבוהה',
    desc: 'פתרון מלא לעסקים שרוצים להוביל את הענף ולשלוט בשוק.',
    features: [
      'כל מה שב"מסלול מדרגות"',
      'בניית משפכי מכירה מלאים',
      'פרסום ממומן + אורגני',
      'ייעוץ אסטרטגי שוטף',
      'עדיפות תמיכה 24/7',
      'חבילות תוכן מוזלות',
      'יום צילום במחיר מוזל',
    ],
    highlighted: false,
    cta: 'בואו נדבר',
  },
]

function Pricing() {
  return (
    <Section id="pricing">
      <div className="container">
        <motion.div variants={fadeUp} className="section-header">
          <span className="section-label">המסלולים שלי</span>
          <h2 className="section-title">בחר את המסלול שמתאים לך</h2>
          <p className="section-sub">כל מסלול מותאם לשלב הנוכחי של העסק — צור קשר ונמצא יחד את המסלול הנכון.</p>
        </motion.div>
        <div className="pricing__grid">
          {plans.map((p, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`pricing-card ${p.highlighted ? 'pricing-card--highlight' : ''}`}
            >
              {p.badge && <div className="pricing-card__badge">{p.badge}</div>}
              <div className="pricing-card__top">
                <h3 className="pricing-card__name">{p.name}</h3>
                <div className="pricing-card__tag">{p.tag}</div>
                <p className="pricing-card__desc">{p.desc}</p>
              </div>
              <ul className="pricing-card__features">
                {p.features.map((f, fi) => (
                  <li key={fi}>
                    <CheckCircle size={16} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`btn ${p.highlighted ? 'btn--gold' : 'btn--outline'} w-full`}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {p.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ── Why Different ── */
const whyItems = [
  { icon: <Shield size={26} />, title: 'אין התחייבות', desc: 'אין חוזים ארוכים. אתה נשאר כי הצלחנו ביחד — לא כי אתה חייב.' },
  { icon: <Eye size={26} />, title: 'שקיפות מלאה', desc: 'כל שקל, כל קליק, כל תוצאה — גלויים בפניך בכל רגע נתון.' },
  { icon: <Handshake size={26} />, title: 'ליווי אישי', desc: 'אני, ולא מתמחה. אתה מקבל את הידע, הניסיון והזמן שלי ישירות.' },
  { icon: <Star size={26} />, title: 'אינטרסים זהים', desc: 'אני מרוויח כשאתה מרוויח. לכן המוטיבציה שלי תמיד לצדך.' },
  { icon: <DollarSign size={26} />, title: 'ROI במוקד', desc: 'כל פעולה שיווקית נמדדת לפי החזר השקעה — לא וניטי מטריקס.' },
  { icon: <Rocket size={26} />, title: 'צמיחה לטווח ארוך', desc: 'לא קפיצה חד-פעמית. בניית מנוע שיווקי שצומח איתך לאורך זמן.' },
]

function Why() {
  return (
    <Section id="why" className="section--blue">
      <div className="container">
        <motion.div variants={fadeUp} className="section-header section-header--light">
          <span className="section-label section-label--gold">למה אני שונה</span>
          <h2 className="section-title" style={{ color: '#fff' }}>לא עוד סוכנות. שותף.</h2>
          <p className="section-sub" style={{ color: 'rgba(255,255,255,0.75)' }}>
            יש אלף סוכנויות שיווק. אני לא אחת מהן.
          </p>
        </motion.div>
        <div className="why__grid">
          {whyItems.map((item, i) => (
            <motion.div key={i} variants={fadeUp} className="why-card">
              <div className="why-card__icon">{item.icon}</div>
              <h3 className="why-card__title">{item.title}</h3>
              <p className="why-card__desc">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ── Testimonials ── */
const testimonials = [
  {
    name: 'יוסי כהן',
    role: 'בעל עסק לשיפוצים',
    text: 'תוך חודשיים קיבלנו יותר לידים ממה שקיבלנו בשנה שלמה עם סוכנות קודמת. טל יודע בדיוק מה הוא עושה.',
    rating: 5,
  },
  {
    name: 'מיכל לוי',
    role: 'מנהלת מרפאת שיניים',
    text: 'הדבר שהכי מרשים אותי הוא השקיפות. אני יודעת בדיוק לאן הולך כל שקל, ורואה את התוצאות בזמן אמת.',
    rating: 5,
  },
  {
    name: 'אורן שמיר',
    role: 'יזם נדל"ן',
    text: 'קמפיין ה-Google שלנו הניב תשואה של 400% תוך שלושה חודשים. ממליץ בחום לכל עסק שרוצה לצמוח.',
    rating: 5,
  },
]

function Testimonials() {
  return (
    <Section id="testimonials" className="section--light">
      <div className="container">
        <motion.div variants={fadeUp} className="section-header">
          <span className="section-label">מה אומרים עלי</span>
          <h2 className="section-title">הלקוחות מדברים</h2>
        </motion.div>
        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} className="testimonial-card">
              <div className="testimonial-card__stars">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} size={16} fill="#FFC328" color="#FFC328" />
                ))}
              </div>
              <p className="testimonial-card__text">"{t.text}"</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{t.name[0]}</div>
                <div>
                  <div className="testimonial-card__name">{t.name}</div>
                  <div className="testimonial-card__role">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ── Comparison ── */
const compRows = [
  ['ליווי אישי ישיר', true, false],
  ['דוחות שבועיים מפורטים', true, false],
  ['שקיפות מלאה בתקציב', true, false],
  ['אין התחייבות ארוכת טווח', true, false],
  ['מיקוד ב-ROI', true, false],
  ['זמינות גבוהה ותגובה מהירה', true, false],
  ['אסטרטגיה מותאמת אישית', true, false],
  ['עלות ניהול מנופחת', false, true],
]

function Comparison() {
  return (
    <Section id="comparison">
      <div className="container">
        <motion.div variants={fadeUp} className="section-header">
          <span className="section-label">השוואה</span>
          <h2 className="section-title">טל רוט לעומת קמפיינר רגיל</h2>
        </motion.div>
        <motion.div variants={fadeUp} className="comp-card">
          <table className="comp-table">
            <colgroup>
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                {/* RTL: first col in DOM = rightmost visually = קמפיינר רגיל */}
                <th className="comp-th comp-th--regular">
                  <div className="comp-th-inner">
                    <AlertTriangle size={20} />
                    <span>קמפיינר רגיל</span>
                  </div>
                </th>
                <th className="comp-th comp-th--feature">מה מקבלים</th>
                <th className="comp-th comp-th--us">
                  <div className="comp-th-inner">
                    <CheckCircle size={20} />
                    <span>טל רוט</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {compRows.map(([label, us, them], i) => (
                <tr key={i} className="comp-row">
                  <td className="comp-td comp-td--icon">
                    <AlertTriangle size={22} className="comp-icon--red" />
                  </td>
                  <td className="comp-td comp-td--label">{label}</td>
                  <td className="comp-td comp-td--icon">
                    <CheckCircle size={22} className="comp-icon--blue" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </Section>
  )
}

/* ── What is a Lead ── */
function WhatIsLead() {
  return (
    <Section id="lead" className="section--blue">
      <div className="container">
        <div className="lead-section">
          <motion.div variants={fadeUp} className="lead-section__text">
            <span className="section-label section-label--gold">מהו ליד?</span>
            <h2 className="section-title" style={{ color: '#fff' }}>
              ליד = לקוח פוטנציאלי שהביע עניין
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              ליד הוא אדם שהשאיר פרטים, לחץ על קישור, שלח הודעה — כלומר, הרים יד ואמר "אני מעוניין." זה לא עוד צופה פסיבי, זה לקוח שנמצא בתהליך קנייה.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', lineHeight: '1.8' }}>
              הלידים הנכונים שווים כסף. ליד איכותי שמגיע בזמן הנכון עם המסר הנכון — יש סיכוי גבוה מאוד שיהפוך ללקוח משלם. לכן אנחנו לא רק מביאים לידים — אנחנו מביאים <strong style={{ color: '#FFC328' }}>לידים שמסגרים.</strong>
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className="lead-section__cards">
            {[
              { num: '₪20-100', label: 'עלות ממוצעת לליד עם פרסום נכון' },
              { num: '30–60%', label: 'שיעור סגירה עם ליד חם + מעקב מסודר' },
              { num: '5X', label: 'תשואה ממוצעת על תקציב פרסום מנוהל' },
            ].map((item, i) => (
              <div key={i} className="lead-stat-card">
                <div className="lead-stat-card__num">{item.num}</div>
                <div className="lead-stat-card__label">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </Section>
  )
}

/* ── Process ── */
const steps = [
  {
    num: '01',
    icon: <Eye size={32} />,
    title: 'רואים אתכם',
    desc: 'הקהל הנכון נחשף לעסק שלכם — דרך פרסום ממוקד ונוכחות דיגיטלית חכמה.',
  },
  {
    num: '02',
    icon: <MessageCircle size={32} />,
    title: 'מתעניינים',
    desc: 'המסר הנכון בזמן הנכון — הופך צפייה לקליק, וקליק לליד שמשאיר פרטים.',
  },
  {
    num: '03',
    icon: <DollarSign size={32} />,
    title: 'הופכים ללידים',
    desc: 'מערכת מעקב ותגובה מהירה הופכת לידים ללקוחות משלמים — ברווחיות.',
  },
]

function Process() {
  return (
    <Section id="process" className="section--light">
      <div className="container">
        <motion.div variants={fadeUp} className="section-header">
          <span className="section-label">התהליך</span>
          <h2 className="section-title">כך הלידים מגיעים אליך</h2>
          <p className="section-sub">תהליך פשוט, חכם ומוכח — שעובד בכל סוג עסק.</p>
        </motion.div>
        <div className="process__steps">
          {steps.map((step, i) => (
            <motion.div key={i} variants={fadeUp} className="process-step">
              <div className="process-step__num">{step.num}</div>
              <div className="process-step__icon">{step.icon}</div>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__desc">{step.desc}</p>
              {i < steps.length - 1 && <div className="process-step__arrow" />}
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ── Contact ── */

// ─────────────────────────────────────────────────────────────────────────────
// FORMSPREE SETUP — follow these steps once to enable real email delivery:
//
//  1. Go to https://formspree.io and create a free account.
//  2. Click "New Form", give it a name (e.g. "TR Marketing Contact").
//  3. Copy the endpoint URL — it looks like:
//       https://formspree.io/f/abcdefgh
//  4. Paste it below, replacing the placeholder value.
//
// Until you do this, submissions will show a success message on screen
// but no email will be sent.
// ─────────────────────────────────────────────────────────────────────────────
const FORMSPREE_URL = 'https://formspree.io/f/xkoezlyp'

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          business_type: form.type,
          message: form.message,
        }),
      })

      if (res.ok) {
        setStatus('success')
        setForm({ name: '', phone: '', email: '', type: '', message: '' })
        setTimeout(() => setStatus('idle'), 6000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 5000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <Section id="contact">
      <div className="container">
        <motion.div variants={fadeUp} className="section-header">
          <span className="section-label">צור קשר</span>
          <h2 className="section-title">מוכן לצמוח? בואו נדבר.</h2>
          <p className="section-sub">ממלאים טופס, מדברים ב-24 שעות — ומתחילים לעבוד.</p>
        </motion.div>
        <div className="contact__layout">
          <motion.form variants={fadeUp} className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">שם מלא</label>
                <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="ישראל ישראלי" required />
              </div>
              <div className="form-group">
                <label className="form-label">טלפון</label>
                <input className="form-input" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="05X-XXXXXXX" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">אימייל</label>
                <input className="form-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@example.com" required />
              </div>
              <div className="form-group">
                <label className="form-label">סוג עסק</label>
                <select className="form-input" name="type" value={form.type} onChange={handleChange} required>
                  <option value="">בחר סוג עסק</option>
                  <option>עסק מקומי</option>
                  <option>e-Commerce</option>
                  <option>שירותים מקצועיים</option>
                  <option>נדל&quot;ן</option>
                  <option>בריאות ויופי</option>
                  <option>אחר</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">הודעה</label>
              <textarea className="form-input form-textarea" name="message" value={form.message} onChange={handleChange} placeholder="ספר לי על העסק שלך..." rows={4} />
            </div>

            {status === 'success' && (
              <div className="form-feedback form-feedback--success">
                <CheckCircle size={18} /> ההודעה נשלחה בהצלחה! נחזור אליך בהקדם.
              </div>
            )}
            {status === 'error' && (
              <div className="form-feedback form-feedback--error">
                אירעה שגיאה. נסה שוב או שלח ישירות למייל.
              </div>
            )}

            <button
              type="submit"
              className="btn btn--gold btn--lg w-full"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'שולח...' : 'השאירו פרטים'}
              {status === 'idle' && <ArrowLeft size={18} />}
            </button>
          </motion.form>

          <motion.div variants={fadeUp} className="contact-info">
            <h3 className="contact-info__title">נשמח לשמוע ממך</h3>
            <p className="contact-info__sub">מלא את הטופס ונחזור אליך תוך יום עסקים — ללא עלות וללא התחייבות.</p>
            <div className="contact-info__items">
              <a href="tel:+972509899316" className="contact-info__item">
                <div className="contact-info__icon"><Phone size={20} /></div>
                <div>
                  <div className="contact-info__item-label">טלפון</div>
                  <div className="contact-info__item-val">050-989-9316</div>
                </div>
              </a>
              <a href="mailto:talroth21@gmail.com" className="contact-info__item">
                <div className="contact-info__icon"><Mail size={20} /></div>
                <div>
                  <div className="contact-info__item-label">אימייל</div>
                  <div className="contact-info__item-val">talroth21@gmail.com</div>
                </div>
              </a>
            </div>
            <div className="contact-info__promise">
              <CheckCircle size={18} color="#22c55e" />
              <span>תגובה תוך 24 שעות מובטחת</span>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}

/* ── Footer ── */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="logo-tr">TR</span>
              <span className="logo-text">Marketing</span>
            </div>
            <p className="footer__tagline">הלידים שלך, ההצלחה שלי.</p>
          </div>
          <div className="footer__links">
            {['בית', 'שירותים', 'מסלולים', 'למה אני', 'צור קשר'].map(label => (
              <button key={label} className="footer__link" onClick={() => {
                const map = { 'בית': '#hero', 'שירותים': '#services', 'מסלולים': '#pricing', 'למה אני': '#why', 'צור קשר': '#contact' }
                document.querySelector(map[label])?.scrollIntoView({ behavior: 'smooth' })
              }}>{label}</button>
            ))}
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} TR Marketing. כל הזכויות שמורות.</span>
          <span>עוצב ופותח עם ❤️ בישראל</span>
        </div>
      </div>
    </footer>
  )
}

/* ── App ── */
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Why />
      <Testimonials />
      <Comparison />
      <WhatIsLead />
      <Process />
      <Contact />
      <Footer />

      {/* Floating WhatsApp button — opens a chat with the business number */}
      <motion.a
        href="https://wa.me/972509899316"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="פתח שיחה בווטסאפ"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
      >
        <WhatsAppIcon />
      </motion.a>
    </div>
  )
}
