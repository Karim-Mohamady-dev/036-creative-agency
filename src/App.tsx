import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { en, ar } from './i18n'

type Lang = 'en' | 'ar'
const SLUG = '036-creative-agency'
const LANG_KEY = `lang-${SLUG}`
const COOKIE_KEY = `cookie-${SLUG}`

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setSeen(true); obs.disconnect() } },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_KEY) : null
    return stored === 'ar' ? 'ar' : 'en'
  })
  const [menu, setMenu] = useState(false)
  const [legal, setLegal] = useState<null | 'privacy' | 'terms'>(null)
  const [cookie, setCookie] = useState(() => {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(COOKIE_KEY) : null
    return stored !== '1'
  })
  const t = lang === 'en' ? en : ar
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem(LANG_KEY, lang)
  }, [lang, dir])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setLegal(null); setMenu(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const nav = [
    { href: '#work', label: t.nav.work },
    { href: '#services', label: t.nav.services },
    { href: '#studio', label: t.nav.studio },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only">{t.nav.skip}</a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-void/85 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-4 px-5 md:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="font-display text-xl leading-none lime">{t.brandMark}</span>
            <span className="text-[15px] font-semibold tracking-tight">{t.brand}</span>
            <span className="label hidden lg:inline">{t.brandSub}</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="label hover:text-bone">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="label hover:text-bone" aria-label={t.nav.language}>
              {lang === 'en' ? 'العربية' : 'EN'}
            </button>
            <span className="hidden sm:block">
              <a href="#contact" className="btn px-4 py-2.5 text-xs">{t.nav.cta}</a>
            </span>
            <button onClick={() => setMenu(!menu)} className="text-lg leading-none md:hidden" aria-expanded={menu} aria-label={menu ? t.nav.close : t.nav.menu}>
              {menu ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-x-0 top-[68px] z-30 border-b border-line bg-void md:hidden">
          <div className="px-5 py-4">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)} className="block border-b border-line py-4 font-display text-xl uppercase">{n.label}</a>
            ))}
            <a href="#contact" onClick={() => setMenu(false)} className="btn mt-5 w-full">{t.nav.cta}</a>
          </div>
        </div>
      )}

      <main id="main">
        <section id="top" className="pt-[68px]">
          <div className="mx-auto max-w-[1400px] px-5 pt-10 md:px-10 md:pt-16">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <span className="label">{t.hero.kicker}</span>
              <span className="label lime">{t.hero.note}</span>
            </div>
            <div className="grid gap-8 pt-8 md:grid-cols-12 md:gap-10 md:pt-12">
              <Reveal className="md:col-span-8">
                <h1 className="display">
                  <span className="block">{t.hero.l1}</span>
                  <span className="block">{t.hero.l2}</span>
                  <span className="block lime">{t.hero.l3}</span>
                </h1>
              </Reveal>
              <div className="flex flex-col justify-end md:col-span-4 md:pb-2">
                <p className="lede max-w-[42ch]">{t.hero.lead}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#work" className="btn">{t.hero.cta}</a>
                  <a href="#contact" className="btn-outline">{t.hero.secondary}</a>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-6 md:mt-16">
              {t.hero.stats.map((s) => (
                <div key={s.l}>
                  <div className="font-display text-4xl leading-none lime md:text-6xl">{s.v}</div>
                  <div className="label mt-2.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 overflow-hidden border-y border-lime/30 bg-lime py-3 text-void md:mt-16">
            <div className="ticker-track">
              {[0, 1].map((k) => (
                <div key={k} className="flex shrink-0 items-center">
                  {t.ticker.map((w) => (
                    <span key={w + k} className="flex items-center whitespace-nowrap font-display text-lg uppercase tracking-wide md:text-xl">
                      <span className="px-6">{w}</span>
                      <span aria-hidden="true" className="text-[0.7em]">✳</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <div>
              <p className="label">{t.work.label}</p>
              <h2 className="h2 mt-3 max-w-[22ch]">{t.work.title}</h2>
            </div>
            <p className="label">{t.work.note}</p>
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {t.work.items.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 80} className={`group ${i === 0 || i === t.work.items.length - 1 ? 'md:col-span-2' : ''}`}>
                <figure>
                  <div className="overflow-hidden bg-panel">
                    <img src={p.img} alt={p.alt} loading="lazy" className={`photo h-full w-full object-cover ${i === 0 || i === t.work.items.length - 1 ? 'aspect-[16/9] md:aspect-[2.6/1]' : 'aspect-[4/3]'}`} />
                  </div>
                  <figcaption className="mt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="h3">{p.title}</h3>
                      <span className="label">{p.year}</span>
                    </div>
                    <div className="label mt-1.5 lime">{p.type}</div>
                    <p className="body mt-3 max-w-[52ch]">{p.blurb}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((tag) => (
                        <span key={tag} className="border border-line px-2.5 py-1 text-[11px] font-medium text-ash">{tag}</span>
                      ))}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="services" className="border-t border-line bg-panel/40 py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <p className="label">{t.services.label}</p>
            <h2 className="h2 mt-3 max-w-[20ch]">{t.services.title}</h2>
            <div className="mt-10 border-t border-line">
              {t.services.items.map((s) => (
                <div key={s.n} className="service-row grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-8">
                  <span className="label md:col-span-1">{s.n}</span>
                  <h3 className="service-title font-display text-2xl uppercase leading-none transition-colors md:col-span-5 md:text-[2rem]">
                    {s.title}
                  </h3>
                  <p className="body md:col-span-6">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label">{t.clients.label}</p>
              <h2 className="h2 mt-3">{t.clients.title}</h2>
            </div>
            <p className="label">{t.clients.note}</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-4">
            {t.clients.names.map((n) => (
              <span key={n} className="font-display text-lg uppercase text-ash transition-colors hover:text-lime md:text-xl">{n}</span>
            ))}
          </div>
        </section>

        <section id="studio" className="border-t border-line py-16 md:py-24">
          <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 md:grid-cols-12 md:gap-14 md:px-10">
            <Reveal className="md:col-span-6">
              <div className="overflow-hidden bg-panel">
                <img src={t.studio.img} alt={t.studio.cap} loading="lazy" className="aspect-[4/3] h-full w-full object-cover" />
              </div>
              <p className="label mt-3">{t.studio.cap}</p>
            </Reveal>
            <div className="md:col-span-6">
              <p className="label">{t.studio.label}</p>
              <h2 className="h2 mt-3 max-w-[20ch]">{t.studio.title}</h2>
              <p className="lede mt-6 max-w-[50ch]">{t.studio.body1}</p>
              <p className="body mt-4 max-w-[50ch]">{t.studio.body2}</p>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <p className="label">{t.team.label}</p>
            <h2 className="h2 mt-3">{t.team.title}</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {t.team.people.map((p, i) => (
                <Reveal key={p.name} delay={i * 70} className="group border border-line p-4">
                  <div className="overflow-hidden bg-panel">
                    <img src={p.img} alt={p.name} loading="lazy" className="photo aspect-[4/5] h-full w-full object-cover" />
                  </div>
                  <div className="mt-4">
                    <div className="h3">{p.name}</div>
                    <div className="label mt-1 lime">{p.role}</div>
                    <p className="body mt-3">{p.bio}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 pb-16 md:px-10 md:pb-24">
          <Reveal>
            <figure className="bg-lime px-6 py-12 text-void md:px-14 md:py-16">
              <p className="label text-void/60!">{t.proof.label}</p>
              <blockquote className="mt-6 max-w-4xl">
                <p className="text-[1.4rem] font-medium leading-[1.35] tracking-tight md:text-[2.2rem] md:leading-[1.25]">“{t.proof.quote}”</p>
              </blockquote>
              <figcaption className="mt-8 flex flex-wrap items-baseline gap-3">
                <span className="text-sm font-semibold">{t.proof.name}</span>
                <span className="label text-void/60!">{t.proof.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        </section>

        <section id="contact" className="border-t border-line bg-panel/40 py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="grid gap-10 md:grid-cols-12 md:gap-14">
              <div className="md:col-span-5">
                <p className="label">{t.contact.label}</p>
                <h2 className="display mt-4 max-w-[14ch] text-[2.4rem] md:text-[3.4rem]">{t.contact.title}</h2>
                <p className="lede mt-6 max-w-[40ch]">{t.contact.body}</p>
                <dl className="mt-9 space-y-3.5 border-t border-line pt-6">
                  {t.contact.info.map((r) => (
                    <div key={r.k} className="grid grid-cols-3 gap-4">
                      <dt className="label">{r.k}</dt>
                      <dd className="col-span-2 text-sm text-bone/80">
                        {/[+\d]/.test(r.v.slice(0, 2)) ? <span dir="ltr">{r.v}</span> : r.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="md:col-span-7">
                <ContactForm t={t} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-12">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid gap-9 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-display text-xl leading-none lime">{t.brandMark}</span>
                <span className="text-[15px] font-semibold">{t.brand}</span>
              </div>
              <p className="body mt-4 max-w-[34ch]">{t.footer.tag}</p>
            </div>
            <div className="md:col-span-3">
              <p className="label">{t.footer.nav}</p>
              <ul className="mt-4 space-y-2">
                {nav.map((n) => (
                  <li key={n.href}><a href={n.href} className="text-sm text-ash transition-colors hover:text-lime">{n.label}</a></li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2">
              <p className="label">{t.footer.legal}</p>
              <ul className="mt-4 space-y-2">
                <li><button onClick={() => setLegal('privacy')} className="text-sm text-ash transition-colors hover:text-lime">{t.footer.privacy}</button></li>
                <li><button onClick={() => setLegal('terms')} className="text-sm text-ash transition-colors hover:text-lime">{t.footer.terms}</button></li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <p className="label">{t.footer.contact}</p>
              <p className="body mt-4">{t.contact.info[0].v}</p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-5">
            <p className="label">{t.footer.rights}</p>
            <p className="label max-w-[62ch]">{t.footer.note}</p>
          </div>
        </div>
      </footer>

      {cookie && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-panel">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-10">
            <p className="max-w-[70ch] text-[0.8125rem] leading-relaxed text-ash">{t.cookie.text}</p>
            <div className="flex items-center gap-4">
              <button onClick={() => setLegal('privacy')} className="label hover:text-bone">{t.cookie.more}</button>
              <button onClick={() => { localStorage.setItem(COOKIE_KEY, '1'); setCookie(false) }} className="btn px-5 py-2.5 text-xs">
                {t.cookie.accept}
              </button>
            </div>
          </div>
        </div>
      )}

      {legal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm" onClick={() => setLegal(null)}>
          <div role="dialog" aria-modal="true" className="max-h-[82vh] w-full max-w-2xl overflow-y-auto border border-line bg-panel p-7 md:p-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-6">
              <h2 className="h3">{legal === 'privacy' ? t.legal.privacy.title : t.legal.terms.title}</h2>
              <button onClick={() => setLegal(null)} className="label hover:text-bone" aria-label={t.legal.close}>✕</button>
            </div>
            <div className="mt-6 space-y-4">
              {(legal === 'privacy' ? t.legal.privacy.body : t.legal.terms.body).map((p) => (
                <p key={p.slice(0, 24)} className="body">{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ContactForm({ t }: { t: typeof en }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', need: t.contact.needs[0], message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: e.target.value })
    setErrors({ ...errors, [k]: '' })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = '·'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = '·'
    if (form.message.trim().length < 10) next.message = '·'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  if (sent) {
    return (
      <div className="border border-lime/40 p-8 md:p-10">
        <h3 className="font-display text-2xl uppercase lime">{t.contact.successTitle}</h3>
        <p className="body mt-3">{t.contact.successBody}</p>
        <button onClick={() => { setSent(false); setForm({ name: '', email: '', company: '', need: t.contact.needs[0], message: '' }) }} className="btn mt-8">
          {t.contact.again}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="label">{t.contact.name}</span>
          <input className={`field mt-2 ${errors.name ? 'field-error' : ''}`} value={form.name} onChange={set('name')} autoComplete="name" />
        </label>
        <label className="block">
          <span className="label">{t.contact.email}</span>
          <input className={`field mt-2 ${errors.email ? 'field-error' : ''}`} value={form.email} onChange={set('email')} autoComplete="email" inputMode="email" dir="ltr" />
        </label>
        <label className="block">
          <span className="label">{t.contact.company}</span>
          <input className="field mt-2" value={form.company} onChange={set('company')} autoComplete="organization" />
        </label>
        <label className="block">
          <span className="label">{t.contact.need}</span>
          <select className="field mt-2" value={form.need} onChange={set('need')}>
            {t.contact.needs.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
      </div>
      <label className="mt-4 block">
        <span className="label">{t.contact.message}</span>
        <textarea rows={4} className={`field mt-2 ${errors.message ? 'field-error' : ''}`} value={form.message} onChange={set('message')} placeholder={t.contact.placeholder} />
      </label>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button type="submit" className="btn">{t.contact.submit}</button>
        <p className="label">{t.contact.note}</p>
      </div>
    </form>
  )
}
