import './style.css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  AtSign,
  BadgeCheck,
  BriefcaseBusiness,
  ChartNoAxesColumnIncreasing,
  CodeXml,
  createElement,
  Download,
  FolderKanban,
  GraduationCap,
  Languages,
  Mail,
  UserRound,
} from 'lucide'
import QRCode from 'qrcode'
import portraitUrl from './assets/diana-roa.jpg'

gsap.registerPlugin(ScrollTrigger)

const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

const sanitizeHref = (href) => {
  const value = String(href ?? '').trim()
  if (/^(https?:|mailto:|#)/i.test(value)) {
    return value
  }
  return '#'
}

const isExternalHref = (href) => /^https?:/i.test(String(href ?? '').trim())

const isPublicCvUrl = (value) => {
  try {
    const url = new URL(String(value ?? '').trim())
    return (
      url.protocol === 'https:' &&
      !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname.toLowerCase())
    )
  } catch {
    return false
  }
}

const getIconSvg = (type) => {
  const icons = {
    email: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    linkedin: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
    github: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    print: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>`,
    menu: `<svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    close: `<svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    location: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`,
    calendar: `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
  }
  return icons[type] ?? ''
}

const getLucideIcon = (iconNode, className = 'h-5 w-5 shrink-0') =>
  createElement(iconNode, {
    class: className,
    'aria-hidden': 'true',
    'stroke-width': '1.75',
  }).outerHTML

const sectionIcons = {
  profil: UserRound,
  experiences: BriefcaseBusiness,
  formation: GraduationCap,
  certifications: BadgeCheck,
  competences: ChartNoAxesColumnIncreasing,
  langues: Languages,
  projets: FolderKanban,
  contact: Mail,
}

const contactIcons = {
  email: Mail,
  linkedin: AtSign,
  github: CodeXml,
}

const mergeLocalizedValue = (base, translation) => {
  if (Array.isArray(base)) {
    return base.map((value, index) => mergeLocalizedValue(value, translation?.[index]))
  }

  if (base && typeof base === 'object') {
    const merged = { ...base }
    Object.keys(base).forEach((key) => {
      merged[key] = mergeLocalizedValue(base[key], translation?.[key])
    })
    if (translation && typeof translation === 'object') {
      Object.keys(translation).forEach((key) => {
        if (!(key in merged)) merged[key] = translation[key]
      })
    }
    return merged
  }

  return translation ?? base
}

const getLocalizedData = (data, language) => {
  if (language !== 'en' || !data.translations?.en) return data
  const { translations, ...baseData } = data
  return mergeLocalizedValue(baseData, translations.en)
}

const renderSectionHeading = (id, sectionData) => `
  <div class="mb-5 border-b border-slate-200 pb-3 print:mb-3 print:pb-2">
    <h2 id="${escapeHtml(id)}-titre" class="flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl print:text-lg">
      <span class="text-teal-900">${getLucideIcon(sectionIcons[id])}</span>
      <span>${escapeHtml(sectionData.titre)}</span>
    </h2>
    ${
      sectionData.sousTitre
        ? `<p class="mt-1 text-sm text-slate-600 print:text-xs">${escapeHtml(sectionData.sousTitre)}</p>`
        : ''
    }
  </div>
`

const renderNavbar = (data, language) => {
  const navItems = data.navigation
    .map(
      (item) => `
        <a
          href="#${escapeHtml(item.id)}"
          data-nav-link="${escapeHtml(item.id)}"
          class="cv-interactive rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        >
          ${escapeHtml(item.label)}
        </a>
      `
    )
    .join('')

  const mobileNavItems = data.navigation
    .map(
      (item) => `
        <a
          href="#${escapeHtml(item.id)}"
          data-mobile-nav-link
          class="cv-interactive block rounded-md px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 hover:text-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        >
          ${escapeHtml(item.label)}
        </a>
      `
    )
    .join('')

  const languageSelector = `
    <div class="inline-flex items-center rounded-lg border border-slate-300 bg-white p-0.5" aria-label="${escapeHtml(data.ui.selecteurLangue)}">
      <button
        type="button"
        data-language="fr"
        aria-label="${escapeHtml(data.ui.afficherFr)}"
        aria-pressed="${String(language === 'fr')}"
        class="cv-interactive rounded-md px-2 py-1 text-xs font-bold transition-colors ${language === 'fr' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'}"
      >FR</button>
      <button
        type="button"
        data-language="en"
        aria-label="${escapeHtml(data.ui.afficherEn)}"
        aria-pressed="${String(language === 'en')}"
        class="cv-interactive rounded-md px-2 py-1 text-xs font-bold transition-colors ${language === 'en' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'}"
      >EN</button>
    </div>
  `

  return `
    <header class="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm print:hidden">
      <div class="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#en-tete"
          class="cv-interactive truncate text-base font-bold tracking-tight text-slate-900 hover:text-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        >
          ${escapeHtml(data.identite.nom)}
        </a>

        <nav aria-label="${escapeHtml(data.ui.navigationAria)}" class="hidden items-center gap-1 lg:flex">
          ${navItems}
        </nav>

        <div class="flex items-center gap-2">
          ${languageSelector}
          <button
            type="button"
            id="print-btn"
            class="cv-interactive inline-flex cursor-pointer items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:text-sm"
          >
            ${getIconSvg('print')}
            <span>${escapeHtml(data.ui.boutonImprimer)}</span>
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-expanded="false"
            aria-controls="mobile-nav"
            aria-label="${escapeHtml(data.ui.boutonMenuOuvrir)}"
            class="cv-interactive inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white p-2 text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 lg:hidden"
          >
            <span data-icon-open>${getIconSvg('menu')}</span>
            <span data-icon-close class="hidden">${getIconSvg('close')}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="${escapeHtml(data.ui.navigationAria)}"
        class="hidden border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
      >
        <div class="mx-auto grid max-w-5xl grid-cols-2 gap-1 sm:grid-cols-4">
          ${mobileNavItems}
        </div>
      </nav>
    </header>
  `
}

const renderHero = (data) => {
  const { identite, ui } = data
  const liensHtml = identite.liens
    .map((lien) => {
      const safeHref = sanitizeHref(lien.href)
      const external = isExternalHref(safeHref)
      return `
        <a
          href="${escapeHtml(safeHref)}"
          ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}
          class="cv-interactive inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:border-teal-800 hover:bg-teal-50 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 print:border-0 print:px-0 print:py-0 print:text-xs"
        >
          ${getIconSvg(lien.type)}
          <span>${escapeHtml(lien.label)}</span>
          ${external ? `<span class="sr-only">${escapeHtml(ui.lienExterneSuffixe)}</span>` : ''}
        </a>
      `
    })
    .join('')

  const photoHtml = identite.photo?.afficher
    ? `
      <div data-gsap="hero" class="mx-auto w-28 shrink-0 sm:mx-0 sm:w-32 md:w-36 print:mx-0 print:w-24">
        <div class="aspect-square overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm print:shadow-none">
          <img
            src="${portraitUrl}"
            alt="${escapeHtml(identite.photo.alt)}"
            class="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    `
    : ''

  return `
    <section
      id="en-tete"
      aria-labelledby="identite-nom"
      class="scroll-mt-24 rounded-2xl border border-slate-200 bg-light p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:border-b print:border-slate-300 print:p-0 print:pb-4 print:shadow-none"
    >
      <div class="flex flex-col gap-6 sm:flex-row sm:items-start">
        ${photoHtml}
        <div class="min-w-0 flex-1 text-center sm:text-left">
          <h1
            id="identite-nom"
            data-gsap="hero-name"
            class="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl print:text-2xl"
          >
            ${escapeHtml(identite.nom)}
          </h1>
          <p
            data-gsap="hero-title"
            class="mt-2 text-base font-semibold text-teal-900 sm:text-lg print:mt-1 print:text-sm"
          >
            ${escapeHtml(identite.titre)}
          </p>
          <ul
            data-gsap="hero"
            class="mt-4 grid gap-2 text-left sm:grid-cols-3 print:mt-2 print:gap-2"
          >
            ${
              identite.disponibilite
                ? `
                  <li class="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 print:border-0 print:px-0 print:py-0 print:text-xs">
                    <span class="mt-0.5 text-teal-800 print:text-slate-900">${getIconSvg('calendar')}</span>
                    <span>
                      <span class="sr-only">${escapeHtml(ui.libelles.disponibilite)} :</span>
                      ${escapeHtml(identite.disponibilite)}
                    </span>
                  </li>
                `
                : ''
            }
            <li class="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 print:border-0 print:px-0 print:py-0 print:text-xs">
              <span class="mt-0.5 text-teal-800 print:text-slate-900">${getIconSvg('location')}</span>
              <span>${escapeHtml(identite.localisation)}</span>
            </li>
            <li class="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 print:border-0 print:px-0 print:py-0 print:text-xs">
              <span class="mt-0.5 text-teal-800 print:text-slate-900">${getIconSvg('location')}</span>
              <span>${escapeHtml(identite.mobilite)}</span>
            </li>
          </ul>
          <p
            data-gsap="hero"
            class="mt-4 rounded-lg border border-accent/30 bg-accent/10 px-3 py-3 text-left text-sm leading-6 text-slate-700 sm:px-5 sm:py-4 sm:text-justify sm:text-base sm:leading-7 print:mt-2 print:border-0 print:bg-transparent print:px-0 print:py-0 print:text-left print:text-xs print:leading-normal"
          >
            ${escapeHtml(identite.accroche)}
          </p>
          <div
            data-gsap="hero"
            class="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start print:mt-3 print:gap-4"
          >
            ${liensHtml}
          </div>
        </div>
      </div>
    </section>
  `
}

const renderProfil = (data) => {
  const { profil, sections, ui } = data
  const paragraphsHtml = profil.paragraphes
    .map(
      (p) => `
        <p class="text-sm leading-relaxed text-slate-700 sm:text-base print:text-xs print:leading-normal">
          ${escapeHtml(p)}
        </p>
      `
    )
    .join('')

  return `
    <section
      id="profil"
      aria-labelledby="profil-titre"
      data-aos="fade-up"
      class="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none"
    >
      ${renderSectionHeading('profil', sections.profil)}
      ${
        profil.disponibilite
          ? `
            <div class="mb-4 inline-flex items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-950 sm:text-sm print:mb-2 print:px-2 print:py-1 print:text-xs">
              <span class="sr-only">${escapeHtml(ui.libelles.disponibilite)} :</span>
              ${getIconSvg('calendar')}
              <span>${escapeHtml(profil.disponibilite)}</span>
            </div>
          `
          : ''
      }
      <div class="space-y-3 print:space-y-1.5">
        ${paragraphsHtml}
      </div>
    </section>
  `
}

const renderExperiences = (data) => {
  const { experiences, sections, ui } = data
  const itemsHtml = experiences
    .map(
      (exp) => `
        <article data-gsap="experience" class="rounded-xl border border-slate-200 bg-white p-5 shadow-xs print:rounded-none print:border-0 print:border-l-2 print:border-teal-900 print:py-1 print:pl-4 print:pr-0 print:shadow-none">
          <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
            <div>
              <h3 class="text-lg font-bold text-slate-900 print:text-sm">
                ${escapeHtml(exp.poste || exp.entreprise)}
              </h3>
              <p class="text-sm font-semibold text-teal-900 print:text-xs">
                ${escapeHtml(exp.poste ? [exp.entreprise, exp.secteur].filter(Boolean).join(' · ') : exp.secteur)}
              </p>
            </div>
            <div class="flex flex-col gap-1 text-xs font-medium text-slate-600 sm:items-end print:text-xs">
              <span class="inline-flex items-center gap-1.5">
                ${getIconSvg('calendar')}
                <span class="font-semibold text-teal-900">${escapeHtml(exp.periode)}</span>
              </span>
              <span class="inline-flex items-center gap-1.5">
                ${getIconSvg('location')}
                <span>${escapeHtml(exp.localisation)}</span>
              </span>
            </div>
          </div>

          <div class="mt-4 print:mt-2">
            <h4 class="text-xs font-semibold tracking-wider text-teal-900 uppercase print:sr-only">
              ${escapeHtml(ui.libelles.missions)}
            </h4>
            <ul class="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-700 print:mt-1 print:space-y-0.5 print:text-xs">
              ${exp.missions.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
            </ul>
          </div>
          ${
            exp.resultats
              ? `
                <div class="cv-project-results mt-4 print:mt-2">
                  <h4 class="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-600 print:text-xs">
                    <span class="h-2 w-2 shrink-0 bg-teal-900" aria-hidden="true"></span>
                    <span>Projets et résultats :</span>
                  </h4>
                  <p class="mt-2 text-sm text-slate-700 print:mt-1 print:text-xs">${escapeHtml(exp.resultats)}</p>
                </div>
              `
              : ''
          }
        </article>
      `
    )
    .join('')

  return `
    <section
      id="experiences"
      aria-labelledby="experiences-titre"
      data-aos="fade-up"
      class="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none"
    >
      ${renderSectionHeading('experiences', sections.experiences)}
      <div class="space-y-5 print:space-y-3">
        ${itemsHtml}
      </div>
    </section>
  `
}

const renderFormation = (data) => {
  const { formation, sections } = data
  const hasOddCount = formation.length % 2 === 1
  const itemsHtml = formation
    .map((item, index) => {
      const isFeatured = index === 0 && hasOddCount
      const hasMeta = Boolean(item.periode || item.localisation)
      return `
        <article class="flex flex-col justify-between rounded-xl border border-slate-200 ${
          isFeatured
            ? 'border-l-4 border-l-teal-800 bg-white md:col-span-2 print:col-span-2'
            : 'bg-slate-50/70'
        } p-4 print:rounded-lg print:bg-white print:p-3">
          <div class="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 class="text-sm font-medium text-slate-900 print:text-xs">
                ${escapeHtml(item.intitule)}
              </h3>
              ${
                item.etablissement
                  ? `<p class="mt-1 text-xs font-normal text-slate-700 print:text-xs">${escapeHtml(item.etablissement)}</p>`
                  : ''
              }

              ${
                item.details
                  ? `<p class="mt-1.5 text-xs font-medium text-slate-700 print:mt-1">${escapeHtml(item.details)}</p>`
                  : ''
              }
            </div>
            ${
              hasMeta
                ? `
                  <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-600 sm:mt-0 sm:shrink-0 sm:flex-col sm:items-end print:mt-1 print:text-xs">
                    ${
                      item.periode
                        ? `<span class="inline-flex items-center gap-1.5">${getIconSvg('calendar')}<span>${escapeHtml(item.periode)}</span></span>`
                        : ''
                    }
                    ${
                      item.localisation
                        ? `<span class="inline-flex items-center gap-1.5">${getIconSvg('location')}<span>${escapeHtml(item.localisation)}</span></span>`
                        : ''
                    }
                  </div>
                `
                : ''
            }
          </div>
        </article>
      `
    })
    .join('')

  return `
    <section
      id="formation"
      aria-labelledby="formation-titre"
      data-aos="fade-up"
      class="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none"
    >
      ${renderSectionHeading('formation', sections.formation)}
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 print:grid-cols-2 print:gap-3">
        ${itemsHtml}
      </div>
    </section>
  `
}

const renderCertifications = (data) => {
  const { certifications, sections, ui } = data
  const itemsHtml = certifications
    .map(
      (certification) => `
        <article class="overflow-hidden rounded-xl border border-slate-200 bg-light shadow-xs print:rounded-lg print:border-slate-300 print:shadow-none">
          <div class="flex items-center gap-4 border-b border-slate-200 bg-white p-5 print:p-3">
            <span class="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 text-slate-900 print:h-12 print:w-12">
              ${getLucideIcon(ChartNoAxesColumnIncreasing, 'h-7 w-7')}
            </span>
            <div class="min-w-0">
              <p class="text-xs font-semibold uppercase tracking-wider text-teal-900 print:text-xs">
                ${escapeHtml(ui.libelles.certification)}
              </p>
              <h3 class="mt-1 text-lg font-bold text-slate-900 print:text-sm">
                ${escapeHtml(certification.nom)}
              </h3>
            </div>
          </div>
          <dl class="grid grid-cols-1 gap-3 p-5 text-sm ${certification.resultat ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} print:grid-cols-2 print:p-3 print:text-xs">
            <div>
              <dt class="font-semibold text-slate-600">${escapeHtml(ui.libelles.organisme)}</dt>
              <dd class="mt-1 font-bold text-slate-900">${escapeHtml(certification.organisme)}</dd>
            </div>
            <div>
              <dt class="font-semibold text-slate-600">${escapeHtml(ui.libelles.annee)}</dt>
              <dd class="mt-1 font-bold text-slate-900">${escapeHtml(certification.annee)}</dd>
            </div>
            ${
              certification.resultat
                ? `
                  <div>
                    <dt class="font-semibold text-slate-600">${escapeHtml(ui.libelles.resultat)}</dt>
                    <dd class="mt-1 font-bold text-teal-900">${escapeHtml(certification.resultat)}</dd>
                  </div>
                `
                : ''
            }
          </dl>
        </article>
      `
    )
    .join('')

  return `
    <section
      id="certifications"
      aria-labelledby="certifications-titre"
      data-aos="fade-up"
      class="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none"
    >
      ${renderSectionHeading('certifications', sections.certifications)}
      <div class="grid grid-cols-1 gap-4 print:gap-3">
        ${itemsHtml}
      </div>
    </section>
  `
}

const renderCompetences = (data) => {
  const { competences, sections, ui } = data
  const categoriesHtml = competences
    .map(
      (cat) => `
        <article class="rounded-xl border border-slate-200 bg-slate-50/70 p-5 print:rounded-lg print:bg-white print:p-3">
          <h3 class="border-l-2 border-teal-900 pl-2 text-base font-bold text-slate-900 print:text-sm">
            ${escapeHtml(cat.categorie)}
          </h3>
          <ul class="mt-3 flex flex-wrap gap-2 print:mt-2">
            ${cat.items
              .map((skill) => {
                const nom = typeof skill === 'string' ? skill : skill.nom
                const niveau = typeof skill === 'object' && skill?.niveau ? skill.niveau : ''
                const level = typeof skill === 'object' && skill?.niveau
                  ? Math.min(100, Math.max(0, Number.parseInt(skill.niveau, 10) || 100))
                  : 100
                return `
                  <li class="cv-skill-chip inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 print:px-2 print:py-1 print:text-xs">
                    <span>${escapeHtml(nom)}</span>
                    ${
                      niveau
                        ? `<span class="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700"><span class="sr-only">${escapeHtml(ui.libelles.niveau)} : </span>${escapeHtml(niveau)}</span>`
                        : ''
                    }
                    <span class="h-1 w-12 overflow-hidden rounded-full bg-slate-200 print:hidden" aria-hidden="true">
                      <span
                        data-gsap="skill-bar"
                        class="block h-full origin-left rounded-full bg-teal-800"
                        style="width: ${level}%"
                      ></span>
                    </span>
                  </li>
                `
              })
              .join('')}
          </ul>
        </article>
      `
    )
    .join('')

  return `
    <section
      id="competences"
      aria-labelledby="competences-titre"
      data-aos="fade-up"
      class="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none"
    >
      ${renderSectionHeading('competences', sections.competences)}
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2 print:grid-cols-2 print:gap-3">
        ${categoriesHtml}
      </div>
    </section>
  `
}

const renderLangues = (data) => {
  const { langues, sections } = data
  const itemsHtml = langues
    .map(
      (item) => `
        <article class="flex flex-col items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 print:rounded-lg print:bg-white print:px-3 print:py-2">
          <h3 class="min-w-0 text-sm font-bold text-slate-900 sm:text-base print:text-xs">
            ${escapeHtml(item.langue)}
          </h3>
          <span class="max-w-full rounded-md border border-teal-200 bg-teal-50 px-2.5 py-1 text-left text-xs font-semibold whitespace-normal text-teal-950 sm:w-auto sm:text-center print:px-2 print:py-0.5">
            ${escapeHtml(item.niveau)}
          </span>
        </article>
      `
    )
    .join('')

  return `
    <section
      id="langues"
      aria-labelledby="langues-titre"
      data-aos="fade-up"
      class="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none"
    >
      ${renderSectionHeading('langues', sections.langues)}
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3 print:grid-cols-3 print:gap-3">
        ${itemsHtml}
      </div>
    </section>
  `
}

const renderProjets = (data) => {
  const { projets, sections, ui } = data
  const itemsHtml = projets
    .map((proj) => {
      const livrableTexte = proj.livrables ?? proj.resultats ?? ''
      const livrableLibelle = proj.livrables ? ui.libelles.livrables : ui.libelles.resultats
      const isFeatured = Boolean(proj.misEnAvant)
      const outilsHtml =
        Array.isArray(proj.outils) && proj.outils.length > 0
          ? `
            <div class="mt-3 flex flex-wrap items-center gap-1.5 print:mt-1.5">
              <span class="sr-only">${escapeHtml(ui.libelles.outils)} :</span>
              ${proj.outils
                .map(
                  (outil) =>
                    `<span class="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-700">${escapeHtml(outil)}</span>`
                )
                .join('')}
            </div>
          `
          : ''

      return `
        <article class="flex flex-col justify-between rounded-xl border border-slate-200 border-l-4 border-l-accent ${
          isFeatured ? 'bg-white shadow-xs' : 'bg-slate-50/70'
        } p-5 print:rounded-lg print:bg-white print:p-3 print:shadow-none">
          <div>
            <h3 class="text-base font-bold text-slate-900 print:text-sm">
              ${escapeHtml(proj.titre)}
            </h3>
            ${
              proj.domaine
                ? `<p class="mt-0.5 text-xs font-semibold text-teal-900">${escapeHtml(proj.domaine)}</p>`
                : ''
            }
            <p class="mt-2.5 text-sm leading-relaxed text-slate-700 print:mt-1.5 print:text-xs">
              ${escapeHtml(proj.description)}
            </p>
            <dl class="mt-3 space-y-2 border-t border-slate-200/80 pt-3 text-xs leading-relaxed text-slate-700 print:mt-2 print:space-y-1 print:pt-2">
              ${
                proj.contributions
                  ? `
                    <div>
                      <dt class="inline font-semibold text-slate-900">${escapeHtml(ui.libelles.contributions)} : </dt>
                      <dd class="inline">${escapeHtml(proj.contributions)}</dd>
                    </div>
                  `
                  : ''
              }
              ${
                livrableTexte
                  ? `
                    <div>
                      <dt class="inline font-semibold text-teal-950">${escapeHtml(livrableLibelle)} : </dt>
                      <dd class="inline">${escapeHtml(livrableTexte)}</dd>
                    </div>
                  `
                  : ''
              }
            </dl>
          </div>
          ${outilsHtml}
        </article>
      `
    })
    .join('')

  return `
    <section
      id="projets"
      aria-labelledby="projets-titre"
      data-aos="fade-up"
      class="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none"
    >
      ${renderSectionHeading('projets', sections.projets)}
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 print:grid-cols-2 print:gap-3">
        ${itemsHtml}
      </div>
    </section>
  `
}

const renderContact = (data) => {
  const { contact, sections, ui } = data
  const elementsHtml = contact.elements
    .map((el) => {
      const safeHref = sanitizeHref(el.href)
      const external = isExternalHref(safeHref)
      const isSocial = el.type === 'linkedin' || el.type === 'github'
      const linkStyle = isSocial
        ? 'cv-social-contact active:scale-[0.98]'
        : 'border-slate-700 bg-slate-800/80 hover:border-teal-400 hover:bg-slate-800'
      const iconStyle = isSocial ? 'bg-white text-teal-900' : 'bg-light text-slate-900'
      const layoutStyle = isSocial ? '' : 'min-[360px]:col-span-2 sm:col-span-1'
      const textStyle = isSocial ? 'text-slate-900' : 'text-white'
      const labelStyle = isSocial ? 'text-slate-600' : 'text-slate-300'
      return `
        <a
          href="${escapeHtml(safeHref)}"
          ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}
          class="cv-interactive ${layoutStyle} flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-sm ${textStyle} transition-colors ${linkStyle} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 print:border-slate-300 print:bg-white print:px-3 print:py-2 print:text-xs print:text-slate-900"
        >
          <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconStyle} print:bg-slate-100 print:text-slate-900">
            ${getIconSvg(el.type)}
          </span>
          <span class="min-w-0">
            <span class="block text-xs font-medium ${labelStyle} print:text-slate-600">${escapeHtml(el.label)}</span>
            <span class="block truncate font-semibold">${escapeHtml(el.valeur)}</span>
          </span>
          ${external ? `<span class="sr-only">${escapeHtml(ui.lienExterneSuffixe)}</span>` : ''}
        </a>
      `
    })
    .join('')

  return `
    <section
      id="contact"
      aria-labelledby="contact-titre"
      data-aos="fade-up"
      class="scroll-mt-24 rounded-2xl bg-slate-900 p-6 text-white shadow-sm sm:p-8 print:rounded-lg print:border print:border-slate-300 print:bg-white print:p-4 print:text-slate-900 print:shadow-none"
    >
      <div class="mb-5 border-b border-slate-700 pb-3 print:mb-3 print:border-slate-200 print:pb-2">
        <h2 id="contact-titre" class="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl print:text-lg print:text-slate-900">
          <span class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-teal-900 text-white print:bg-slate-100 print:text-slate-900">
            ${getLucideIcon(sectionIcons.contact, 'h-5 w-5')}
          </span>
          <span>${escapeHtml(sections.contact.titre)}</span>
        </h2>
        <p class="mt-1 text-sm text-slate-300 print:text-xs print:text-slate-600">
          ${escapeHtml(sections.contact.sousTitre)}
        </p>
      </div>

      <p class="text-sm leading-relaxed text-slate-200 sm:text-base print:text-xs print:text-slate-700">
        ${escapeHtml(contact.message)}
      </p>

      ${
        contact.localisation
          ? `
            <p class="mt-3 inline-flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm print:mt-2 print:text-xs print:text-slate-700">
              ${getIconSvg('location')}
              <span>${escapeHtml(contact.localisation)}</span>
            </p>
          `
          : ''
      }

      <div class="mt-5 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-3 print:mt-3 print:grid-cols-3 print:gap-2">
        ${elementsHtml}
      </div>
    </section>
  `
}

const renderQrCode = (data) => `
  <section
    id="acces-rapide"
    aria-labelledby="acces-rapide-titre"
    class="scroll-mt-24 rounded-2xl border border-slate-200 bg-light p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:border-b print:border-slate-300 print:p-0 print:pb-4 print:shadow-none"
  >
    <div class="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
      <div
        id="qr-code-preview"
        class="flex h-40 w-40 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-3 text-center text-xs font-medium text-slate-600 print:h-32 print:w-32"
      >
        ${escapeHtml(data.ui.qrEnAttente)}
      </div>
      <div class="min-w-0 text-center sm:text-left">
        <h2 id="acces-rapide-titre" class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl print:text-lg">
          ${escapeHtml(data.ui.qrTitre)}
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-slate-700 print:text-xs">
          ${escapeHtml(data.ui.qrMention)}
        </p>
        <button
          type="button"
          id="download-qr-code"
          disabled
          class="cv-interactive mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 print:hidden"
        >
          ${getLucideIcon(Download, 'h-4 w-4')}
          <span>${escapeHtml(data.ui.qrTelecharger)}</span>
        </button>
      </div>
    </div>
  </section>
`

let cvEscapeKeyHandler = null

const setupInteractions = (data, onLanguageChange) => {
  const printButton = document.getElementById('print-btn')
  if (printButton) {
    printButton.addEventListener('click', () => {
      window.print()
    })
  }

  const menuToggle = document.getElementById('mobile-menu-toggle')
  const mobileNav = document.getElementById('mobile-nav')
  if (menuToggle && mobileNav) {
    const iconOpen = menuToggle.querySelector('[data-icon-open]')
    const iconClose = menuToggle.querySelector('[data-icon-close]')

    const setMenuState = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open))
      menuToggle.setAttribute(
        'aria-label',
        open ? data.ui.boutonMenuFermer : data.ui.boutonMenuOuvrir
      )
      mobileNav.classList.toggle('hidden', !open)
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden', open)
        iconClose.classList.toggle('hidden', !open)
      }
    }

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'
      setMenuState(!isOpen)
    })

    mobileNav.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false))
    })

    if (cvEscapeKeyHandler) {
      document.removeEventListener('keydown', cvEscapeKeyHandler)
    }
    cvEscapeKeyHandler = (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuState(false)
        menuToggle.focus()
      }
    }
    document.addEventListener('keydown', cvEscapeKeyHandler)
  }

  document.querySelectorAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => {
      onLanguageChange(button.getAttribute('data-language'))
    })
  })

  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'))
  const sections = data.navigation
    .map((item) => document.getElementById(item.id))
    .filter(Boolean)

  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const setActiveLink = (activeId) => {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('data-nav-link') === activeId
        link.classList.toggle('bg-teal-50', isActive)
        link.classList.toggle('text-teal-950', isActive)
        link.classList.toggle('text-slate-700', !isActive)
        if (isActive) {
          link.setAttribute('aria-current', 'location')
        } else {
          link.removeAttribute('aria-current')
        }
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveLink(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.4] }
    )

    sections.forEach((section) => observer.observe(section))
  }
}

let animationsInitialized = false

const initAnimations = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!animationsInitialized) {
    AOS.init({
      duration: 550,
      easing: 'ease-out-cubic',
      once: true,
      offset: 30,
      disable: prefersReducedMotion,
    })
    animationsInitialized = true
  } else {
    AOS.refreshHard()
  }

  if (prefersReducedMotion) return

  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())

  const heroTargets = document.querySelectorAll('[data-gsap="hero-name"], [data-gsap="hero-title"]')
  if (heroTargets.length > 0) {
    gsap.from(heroTargets, {
      y: 14,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    })
  }

  ScrollTrigger.batch('[data-gsap="skill-bar"]', {
    start: 'top 92%',
    once: true,
    onEnter: (bars) => {
      gsap.fromTo(
        bars,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      )
    },
  })

  ScrollTrigger.batch('[data-gsap="experience"]', {
    start: 'top 92%',
    once: true,
    onEnter: (cards) => {
      gsap.fromTo(
        cards,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      )
    },
  })
}

const initQrCode = async (data) => {
  const preview = document.getElementById('qr-code-preview')
  const downloadButton = document.getElementById('download-qr-code')
  const url = String(data.qrCode?.url ?? '').trim()

  if (!isPublicCvUrl(url)) {
    preview.textContent = data.ui.qrEnAttente
    preview.setAttribute('aria-live', 'polite')
    downloadButton.disabled = true
    return
  }

  try {
    const dataUrl = await QRCode.toDataURL(url, {
      width: 1024,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#0f172a',
        light: '#f8fafc',
      },
    })

    const image = document.createElement('img')
    image.src = dataUrl
    image.alt = data.ui.qrImageAlt
    image.className = 'h-full w-full object-contain'
    preview.replaceChildren(image)

    downloadButton.disabled = false
    downloadButton.addEventListener('click', async () => {
      try {
        const blob = await (await fetch(dataUrl)).blob()
        const objectUrl = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = objectUrl
        link.download = 'diana-roa-cv-qrcode.png'
        document.body.appendChild(link)
        link.click()
        link.remove()
        setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
      } catch (error) {
        console.error('Impossible de télécharger le QR Code.', error)
        preview.textContent = data.ui.qrErreur
      }
    })
  } catch (error) {
    console.error('Impossible de générer le QR Code.', error)
    preview.textContent = data.ui.qrErreur
    preview.setAttribute('aria-live', 'polite')
    downloadButton.disabled = true
  }
}

const initCv = () => {
  const dataScript = document.getElementById('cv-data')
  const app = document.getElementById('app')
  if (!dataScript || !app) return

  const sourceData = JSON.parse(dataScript.textContent)
  let currentLanguage = 'fr'

  const renderCv = (language) => {
    currentLanguage = language
    const data = getLocalizedData(sourceData, currentLanguage)
    document.documentElement.lang = currentLanguage
    document.title = `${data.identite.nom} — ${data.identite.titre}`

    app.innerHTML = `
    <a
      href="#contenu-principal"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-teal-400 print:hidden"
    >
      ${escapeHtml(data.ui.lienEvitement)}
    </a>

    ${renderNavbar(data, currentLanguage)}

    <main
      id="contenu-principal"
      tabindex="-1"
      class="mx-auto max-w-5xl space-y-6 px-4 pt-20 pb-12 sm:px-6 sm:pt-24 print:max-w-none print:space-y-4 print:px-0 print:pt-0 print:pb-0"
    >
      ${renderHero(data)}
      ${renderProfil(data)}
      ${renderExperiences(data)}
      ${renderFormation(data)}
      ${renderCertifications(data)}
      ${renderCompetences(data)}
      ${renderLangues(data)}
      ${renderProjets(data)}
      ${renderContact(data)}
      ${renderQrCode(data)}
    </main>

    <footer class="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-600 print:hidden">
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <p>${escapeHtml(data.identite.nom)} — ${escapeHtml(data.ui.libelles.piedDePage)}</p>
      </div>
    </footer>
    `

    setupInteractions(data, renderCv)
    initAnimations()
    initQrCode(data)
  }

  renderCv(currentLanguage)
}

initCv()
