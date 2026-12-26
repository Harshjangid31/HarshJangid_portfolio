import { useEffect, useId, useRef, useState, type FormEvent, type PointerEvent, type ReactNode, type Ref } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const FORM_ENDPOINT = "https://api.web3forms.com/submit";
// Paste your free Web3Forms Access Key here. This form key is public; never paste a private API secret.
const WEB3FORMS_ACCESS_KEY = '816c0efa-5d6b-481d-9dd8-f1430857e89f'

const icons = {
  code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></>,
  user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/></>,
  resume: <><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Zm0 0v6h6M8 13h8m-8 4h6"/></>,
  projects: <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>,
  award: <><circle cx="12" cy="9" r="6"/><path d="m8 14-2 7 6-3 6 3-2-7"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
  phone: <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2c-2.6-1.2-4.8-3.4-6-6l2-2Z"/>,
  pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>,
  moon: <path d="M20.9 13.4A9 9 0 0 1 10.6 3.1a9 9 0 1 0 10.3 10.3Z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  chevronUp: <path d="m6 15 6-6 6 6"/>,
  github: <path d="M9 19c-4 1.5-4-2-6-2.5m12 4v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8A5.3 5.3 0 0 0 19 3.5a5 5 0 0 0-.1-3.7S17.7-.5 15 1.3a14 14 0 0 0-6 0C6.3-.5 5.1-.2 5.1-.2A5 5 0 0 0 5 3.5a5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8a3.4 3.4 0 0 0-.8 2.6v3.9" transform="translate(1 2) scale(.92)"/>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v6m0-8v.1m4 7.9v-6m0 2.5a2.5 2.5 0 0 1 5 0V16"/></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.1"/></>,
  spark: <path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/>,
  arrow: <path d="M6 18 18 6M8 6h10v10"/>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18m-12 0v11m3-7h5m-5 3h3"/></>,
  collaboration: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-15a3 3 0 0 1 0 6m1 3a4 4 0 0 1 3 4v2"/></>,
  education: <><path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3.7 3 8.3 3 12 0v-5m4-2v7"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12a22 22 0 0 0 18 0m-9 0v3"/></>,
  chart: <path d="M4 4v16h16M9 15v-3m5 3V8m5 7V5"/>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  zoom: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4m-9.5-12v5m-2.5-2.5h5"/></>,
  up: <path d="M12 19V5m-6 6 6-6 6 6"/>,
  send: <path d="m22 2-7 20-4-9-9-4L22 2ZM22 2 11 13"/>,
} satisfies Record<string, ReactNode>
type IconName = keyof typeof icons

function Icon({ name, size = 18, gradient = false }: { name: IconName; size?: number; gradient?: boolean }) {
  const gradientId = useId()
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={gradient ? `url(#${gradientId})` : 'currentColor'} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
    {gradient && <defs><linearGradient id={gradientId} x2="100%" y2="100%"><stop stopColor="var(--tone)" /><stop offset="1" stopColor="var(--accent-end)" /></linearGradient></defs>}
    {icons[name]}
  </svg>
}

const sections = [
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'resume', label: 'Resume', icon: 'resume' },
  { id: 'skills', label: 'Skills', icon: 'chart' },
  { id: 'projects', label: 'Projects', icon: 'projects' },
  { id: 'certifications', label: 'Certifications', icon: 'award' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
] as const
const sectionTotal = String(sections.length).padStart(2, '0')

const services = [
  { title: 'UI/UX Design', icon: 'layout', description: 'Wireframing, prototyping, and designing responsive interface layouts in Figma and Framer.' },
  { title: 'Frontend Development', icon: 'code', description: 'Building clean, interactive, responsive web apps with HTML5, CSS3, JavaScript, and React.js.' },
  { title: 'AI-Assisted Workflows', icon: 'spark', description: 'Using AI coding and design tools to prototype ideas and speed up development.' },
  { title: 'Problem Solving & Collaboration', icon: 'collaboration', description: 'Delivering projects with a team, managing version control with Git and GitHub, and learning as I go.' },
] as const

type TimelineItem = { title: string; organization: string; dates: string; grade?: { label: 'CGPA' | 'Percentage'; value: string }; notes?: readonly string[] }
const resumeTimelines = [
  { id: 'education', title: 'Education', icon: 'education', items: [
    { title: 'Master of Computer Applications (MCA)', organization: 'JECRC University, Jaipur', dates: '2025 – 2027', grade: { label: 'CGPA', value: '7.15' } },
    { title: 'Bachelor of Computer Applications (BCA)', organization: "St. Wilfred's PG College, Jaipur", dates: '2021 – 2025', grade: { label: 'CGPA', value: '6.6' } },
    { title: 'Senior Secondary (12th)', organization: 'Sand Dunes Academy', dates: '2021', grade: { label: 'Percentage', value: '72.80%' } },
    { title: 'Secondary (10th)', organization: 'Sand Dunes Academy', dates: '2019', grade: { label: 'Percentage', value: '60%' } },
  ] },
  { id: 'experience', title: 'Virtual Internships', icon: 'briefcase', items: [
    { title: 'Frontend Developer Virtual Internship', organization: 'Saiket Systems', dates: 'Mar 2025 – Apr 2025', notes: [
      'Built quiz, to-do, and blog web apps with HTML, CSS, and JavaScript.',
      'Focused on responsive UI development and DOM manipulation.',
    ] },
    { title: 'Web Development Virtual Internship', organization: 'Bharat Intern', dates: 'Sep 2023 – Oct 2023', notes: [
      'Built a portfolio website and a temperature converter with HTML, CSS, and JavaScript.',
    ] },
  ] },
] satisfies readonly { id: string; title: string; icon: IconName; items: readonly TimelineItem[] }[]

const leadership = [
  { title: 'Student Coordinator', detail: 'CPBFI Training Program, Bajaj Finserv', icon: 'collaboration' },
  { title: 'School House Captain & Volunteer', detail: '3 years', icon: 'award' },
] as const

const skillGroups = [
  { title: 'UI/UX Design', icon: 'layout', skills: [
    ['Figma (Basic)', 45], ['Framer', 60], ['Wireframing', 75], ['Prototyping', 70],
  ] },
  { title: 'Frontend', icon: 'code', skills: [
    ['HTML5', 90], ['CSS3', 85], ['JavaScript', 75], ['React.js', 70], ['Bootstrap', 75], ['Responsive Design', 85],
  ] },
  { title: 'Database & Tools', icon: 'database', skills: [
    ['MySQL', 65], ['Git', 75], ['GitHub', 80], ['VS Code', 90], ['Postman', 60], ['AI-Assisted Development Tools', 75],
  ] },
] as const

const projectFilters = ['All', 'Web Dev', 'UI/UX', 'Mini Apps'] as const
type ProjectFilter = typeof projectFilters[number]
type Project = {
  id: string
  title: string
  category: Exclude<ProjectFilter, 'All'>
  stack: readonly string[]
  description: string
  summary: string
  artwork: 'dashboard' | 'portfolio' | 'streaming' | 'converter' | 'tasks' | 'quiz'
  team?: boolean
  currentSite?: boolean
  demoUrl?: string
  repoUrl?: string
}
const projects: readonly Project[] = [
  { id: 'smart-platter', title: 'Smart Platter', team: true, category: 'Web Dev', stack: ['React.js', 'Node.js', 'MongoDB'], artwork: 'dashboard',
    summary: 'Team project for meal planning, expense tracking, and spending analytics.',
    description: 'Full-stack meal planning and expense management app with authentication, dashboards, expense tracking, and analytics.',
    demoUrl: 'https://smartplatter.lovable.app/' },
  { id: 'personal-portfolio', title: 'Personal Portfolio Website (Current Build)', category: 'UI/UX', stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite'], artwork: 'portfolio', currentSite: true,
    summary: 'Responsive React portfolio with an interactive spotlight and dark and light modes.',
    description: 'My latest responsive developer portfolio features the Obsidian & Champagne Gold theme, an interactive cursor spotlight, Web3Forms contact integration, and a dark/light mode toggle.' },
  { id: 'netflix-home-page', title: 'Netflix Home Page Clone', category: 'UI/UX', stack: ['HTML', 'CSS', 'Responsive Design'], artwork: 'streaming',
    summary: 'Responsive recreation of the Netflix landing page.',
    description: 'Responsive frontend recreation of the Netflix landing page featuring a hero banner, media rows, and an FAQ section.',
    repoUrl: 'https://github.com/Harshjangid31/Home-page-of-Netflix' },
  { id: 'temperature-converter', title: 'Temperature Converter', category: 'Mini Apps', stack: ['HTML', 'CSS', 'JS'], artwork: 'converter',
    summary: 'Celsius, Fahrenheit, and Kelvin converter built during my Bharat Intern internship.',
    description: 'Interactive Celsius, Fahrenheit, and Kelvin converter built during the Bharat Intern Web Development internship.',
    repoUrl: 'https://github.com/Harshjangid31/Temperature_Converter_' },
  { id: 'to-do-list', title: 'To-Do List Application', category: 'Mini Apps', stack: ['HTML', 'CSS', 'JS'], artwork: 'tasks',
    summary: 'JavaScript task manager for creating and deleting to-dos.',
    description: 'Interactive task manager with task creation, deletion, and DOM manipulation.' },
  { id: 'quiz', title: 'Quiz Application', category: 'Mini Apps', stack: ['HTML', 'CSS', 'JS'], artwork: 'quiz',
    summary: 'Interactive quiz with question navigation and answer selection.',
    description: 'Interactive quiz app with question navigation and answer selection.' },
]
const projectScreenshots = import.meta.glob<string>('../assets/images/projects/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default', query: '?url' })
const githubProfile = 'https://github.com/Harshjangid31'

const certificateCategories = ['Web & Full Stack', 'Cloud & DevOps', 'AI & Design', 'Professional & Domain Programs'] as const
const certificateFilters = ['All', ...certificateCategories] as const
type CertificateCategory = typeof certificateCategories[number]
type CertificateFilter = typeof certificateFilters[number]
type CertificateDetails = { title: string; issuer: string; category: CertificateCategory; imageUrl?: string; credentialUrl?: string }
type Certificate = CertificateDetails & { id: string; period?: string; achievement?: string }
const featuredCertificates: readonly Certificate[] = [
  { id: 'ibm-javascript', title: 'JavaScript', issuer: 'IBM', category: 'Web & Full Stack' },
  { id: 'ibm-web-development-html', title: 'Web Development using HTML', issuer: 'IBM', category: 'Web & Full Stack' },
  { id: 'ibm-angular-js', title: 'Angular JS', issuer: 'IBM', category: 'Web & Full Stack' },
  { id: 'ibm-node-js', title: 'Node.js', issuer: 'IBM', category: 'Web & Full Stack' },
  { id: 'ibm-spring-framework', title: 'Spring Framework', issuer: 'IBM', category: 'Web & Full Stack' },
  { id: 'ibm-web-services', title: 'Web Services', issuer: 'IBM', category: 'Web & Full Stack' },
  { id: 'ibm-cloud-fundamental', title: 'IBM Cloud Fundamental', issuer: 'IBM', category: 'Cloud & DevOps' },
  { id: 'ibm-docker-kubernetes', title: 'Docker & Kubernetes', issuer: 'IBM', category: 'Cloud & DevOps' },
  { id: 'ibm-devops-fundamentals', title: 'DevOps Fundamentals', issuer: 'IBM', category: 'Cloud & DevOps' },
  { id: 'ibm-private-cloud', title: 'Deployment of Private Cloud', issuer: 'IBM', category: 'Cloud & DevOps' },
  { id: 'ibm-design-thinking', title: 'Design Thinking', issuer: 'IBM', category: 'AI & Design' },
  { id: 'ibm-watson-studio', title: 'IBM Watson Studio', issuer: 'IBM', category: 'AI & Design' },
]
const additionalCertificates: readonly Certificate[] = [
  { id: 'medhavi-full-stack', title: 'Certificate Course in Full Stack Development', issuer: 'Medhavi Skills University & AU Ignite (Skill India / NSDC)', category: 'Web & Full Stack', period: 'April 2025', achievement: '500 Hours · Grade B+' },
  { id: 'au-ignite-vocational-full-stack', title: 'Vocational Training Program: Full Stack Developer', issuer: 'AU Foundation Ignite & Ambuja Foundation', category: 'Web & Full Stack', period: 'Dec 2024 – Mar 2025' },
  { id: 'jecrc-aws-cloud-arena', title: 'AWS Cloud Arena 2.0 (Cloud Quiz Challenge)', issuer: 'JECRC University', category: 'Cloud & DevOps', period: 'Nov 2025' },
  { id: 'bajaj-finserv-cpbfi', title: 'Certificate Programme in Banking, Finance & Insurance', issuer: 'Bajaj Finserv Limited', category: 'Professional & Domain Programs', period: 'Dec 2023', achievement: 'CPBFI — 100 Hours' },
  { id: 'linkedin-intro-ai', title: 'Introduction to Artificial Intelligence', issuer: 'LinkedIn Learning', category: 'AI & Design' },
  { id: 'skill-india-ai', title: 'AI for India 2.0', issuer: 'Skill India / GUVI', category: 'AI & Design' },
  { id: 'microsoft-generative-ai', title: 'Generative AI', issuer: 'Microsoft & LinkedIn', category: 'AI & Design' },
  { id: 'google-digital-marketing', title: 'Google Digital Marketing', issuer: 'Google', category: 'AI & Design' },
]
// Add an image with the certificate ID as its filename, or supply imageUrl in the record.
const certificateImages = import.meta.glob<string>('../assets/certifications/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default', query: '?url' })

function certificateImageUrl(certificate: Certificate) {
  return certificate.imageUrl ?? Object.entries(certificateImages).find(([path]) => path.split('/').pop()?.split('.')[0] === certificate.id)?.[1]
}

function CertificateFacts({ achievement, period }: Pick<Certificate, 'achievement' | 'period'>) {
  if (!achievement && !period) return null
  return <span className="block text-sm leading-snug text-secondary">{[achievement, period].filter(Boolean).join(' · ')}</span>
}

type Section = typeof sections[number]
const email = 'harshjangid400@gmail.com'
const phone = { label: 'Phone', value: '+91-9351647074', icon: 'phone', href: 'tel:+919351647074' } as const
const linkedInProfile = 'https://www.linkedin.com/in/harshjangid31/'
const locationName = 'Jaipur, Rajasthan, India'
const contactItems = [
  { label: 'Email', value: email, icon: 'mail', href: `mailto:${email}` },
  phone,
  { label: 'Location', value: locationName, icon: 'pin' },
  { label: 'Birthday', value: '20 - March - 2002', dateTime: '2002-03-20', icon: 'calendar' },
] as const
const socials = [
  { label: 'GitHub', icon: 'github', href: githubProfile },
  { label: 'LinkedIn', icon: 'linkedin', href: linkedInProfile },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/harshharsh31/' },
] as const
const contactChannels = [
  { label: 'Email', value: email, icon: 'mail', href: `mailto:${email}`, external: false },
  { ...phone, external: false },
  { label: 'LinkedIn', value: '/in/harshjangid31', icon: 'linkedin', href: linkedInProfile, external: true },
  { label: 'GitHub', value: '@Harshjangid31', icon: 'github', href: githubProfile, external: true },
  { label: 'Location', value: locationName, icon: 'pin', href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationName)}`, external: true },
] as const
const media = import.meta.glob<string>(['../assets/images/harsh-jangid.{jpg,jpeg,png,webp}', '../assets/resume/Harsh_Jangid_Resume.pdf'], { eager: true, import: 'default', query: '?url' })
const profilePhoto = Object.entries(media).find(([path]) => path.includes('/images/'))?.[1]
const resumeFile = media['../assets/resume/Harsh_Jangid_Resume.pdf']
const lift = 'transition-[transform,border-color,box-shadow] duration-[250ms] ease-[ease] motion-safe:hover:[transform:translateY(-4px)] hover:border-[var(--accent-end)] hover:shadow-[0_8px_24px_var(--glow)]'
const pill = 'font-mono text-xs font-medium tracking-[.14em] uppercase'
const iconBox = 'flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-chip text-tone'
const primaryButton = `flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-transparent bg-[var(--button-fill)] px-4 text-sm font-extrabold whitespace-nowrap text-[var(--button-ink)] ${lift}`

function Effects() {
  const spotlight = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const cursor = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== 'mouse' || motion.matches) return
      spotlight.current?.style.setProperty('--x', `${event.clientX}px`)
      spotlight.current?.style.setProperty('--y', `${event.clientY}px`)
    }
    const update = () => {
      const distance = document.documentElement.scrollHeight - innerHeight
      if (progress.current) progress.current.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0})`
      setShowTop(scrollY > Math.max(100, Math.min(360, distance * 0.65)))
    }
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    update()
    window.addEventListener('pointermove', cursor, { passive: true })
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', cursor)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return <>
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 [background-image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:36px_36px]" />
    <div ref={spotlight} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(350px_circle_at_var(--x,72%)_var(--y,20%),var(--spotlight-wash),transparent_70%)]" />
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-[2px] bg-linear-to-r from-[var(--accent)] to-[var(--accent-end)] opacity-40" />
    <div ref={progress} aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-linear-to-r from-[var(--accent)] to-[var(--accent-end)]" />
    {showTop && <div className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 motion-safe:animate-section-enter sm:right-6 sm:bottom-6">
      <button type="button" aria-label="Scroll to top" title="Scroll to top" onClick={() => {
        document.getElementById('site-top')?.focus({ preventScroll: true })
        window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      }} className={`grid size-12 place-items-center rounded-2xl border border-[var(--accent)] bg-[var(--button-fill)] text-[var(--button-ink)] shadow-[0_0_24px_var(--glow)] ${lift}`}>
        <Icon name="up" size={20} />
      </button>
    </div>}
  </>
}

type ToastMessage = { text: string; icon: IconName }
type Notify = (text: string, icon?: IconName) => void

function Toast({ message, dismiss }: { message: ToastMessage | null; dismiss: () => void }) {
  return <>
    <p role="status" aria-atomic="true" className="sr-only">{message?.text}</p>
    {message && <div className="fixed right-4 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+3.75rem)] left-4 z-50 flex items-center gap-3 rounded-2xl border border-[var(--accent)] bg-panel px-3 py-2 shadow-[0_0_28px_var(--glow),0_12px_35px_#00000030] motion-safe:animate-section-enter sm:right-6 sm:bottom-[5.5rem] sm:left-auto sm:w-[360px]">
      <span className={iconBox}><Icon name={message.icon} size={19} /></span>
      <p aria-hidden="true" className="min-w-0 flex-1 text-sm leading-relaxed font-extrabold text-ink">{message.text}</p>
      <button type="button" aria-label="Dismiss notification" onClick={dismiss} className={`grid size-11 shrink-0 place-items-center rounded-lg border border-transparent text-tone hover:bg-chip ${lift}`}><Icon name="close" size={16} /></button>
    </div>}
  </>
}

async function copyEmailAddress(notify: Notify) {
  try {
    await navigator.clipboard.writeText(email)
  } catch {
    const previous = document.activeElement
    const field = document.createElement('textarea')
    field.value = email
    field.readOnly = true
    field.tabIndex = -1
    field.className = 'sr-only'
    document.body.append(field)
    try {
      field.select()
      if (!document.execCommand('copy')) throw new Error('Copy unavailable')
    } catch {
      notify('Couldn’t copy automatically. You can select the email address and copy it manually.', 'copy')
      return
    } finally {
      field.remove()
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
    }
  }
  notify('Email copied to clipboard!')
}

function Profile({ openResume, copyEmail }: { openResume: () => void; copyEmail: () => void }) {
  const [expanded, setExpanded] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  return <aside aria-label="Profile" className={`relative rounded-[24px] border border-line bg-panel p-4 backdrop-blur-xl sm:p-6 lg:sticky lg:top-6 lg:p-6 ${lift}`}>
    <div className={`mb-5 hidden items-center gap-2 text-tone lg:flex ${pill}`}><Icon name="user" size={14} /> Profile</div>
    <div className="flex items-center gap-x-4 gap-y-3 lg:flex-col lg:gap-0 lg:text-center">
      <div className="relative size-[64px] shrink-0 rounded-[19px] bg-linear-to-br from-[var(--accent)] to-[var(--accent-end)] p-px shadow-[0_0_34px_var(--glow)] sm:size-[78px] lg:mb-4 lg:size-[148px] lg:rounded-[28px] lg:p-[2px]">
        <div className="relative grid size-full place-items-center overflow-hidden rounded-[18px] bg-inset lg:rounded-[26px]">
          <div aria-hidden="true" className="absolute inset-0 [background-image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px),radial-gradient(circle_at_top_right,var(--glow),transparent_80%)] [background-size:14px_14px,14px_14px,100%_100%]" />
          {profilePhoto && !imageFailed
            ? <img src={profilePhoto} alt="Harsh Jangid" className="absolute inset-0 size-full object-cover object-top" onError={() => setImageFailed(true)} />
            : <span aria-hidden="true" className="relative text-[27px] leading-none font-extrabold tracking-[-.09em] text-tone lg:text-[42px]">HJ<span className="text-[var(--accent-end)]">.</span></span>}
        </div>
      </div>
      <div className="min-w-0">
        <h1 className="text-[24px] leading-tight font-extrabold tracking-[-.045em] sm:text-[30px]">Harsh Jangid</h1>
        <p className="mt-1.5 text-sm leading-snug font-semibold text-tone lg:mt-2.5 lg:rounded-lg lg:border lg:border-line lg:bg-chip lg:px-2.5 lg:py-1.5">UI/UX Designer &amp; Frontend Developer</p>
      </div>
    </div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 lg:justify-center">
      <div className="inline-flex min-h-8 items-center gap-2 rounded-full bg-[var(--ready-bg)] px-3 py-1 text-sm leading-tight font-bold text-ready">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[var(--accent)] motion-safe:animate-available" /> Open for Internships / Freelance
      </div>
      <button type="button" aria-expanded={expanded} aria-controls="profile-contacts" onClick={() => setExpanded(!expanded)} className={`inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-inset px-3 text-sm font-bold whitespace-nowrap text-tone lg:hidden ${lift}`}>
        {expanded ? 'Hide Contacts' : 'Show Contacts'} <Icon name={expanded ? 'chevronUp' : 'chevron'} size={16} />
      </button>
    </div>
    <div id="profile-contacts" className={`${expanded ? 'block' : 'hidden'} mt-5 border-t border-line pt-5 lg:block`}>
      <ul className="space-y-2">
        {contactItems.map((item) => (
          <li key={item.label} className={`flex min-h-[58px] min-w-0 items-center rounded-xl border border-transparent p-1 hover:bg-inset ${item.label === 'Email' ? 'gap-1' : 'gap-2'} ${lift}`}>
            <span className={`${iconBox} ${item.label === 'Email' ? 'max-[359px]:size-8 max-[319px]:hidden' : 'max-[359px]:size-9'}`}><Icon name={item.icon} /></span>
            {'href' in item
              ? <a href={item.href} title={item.value} className="group/contact flex min-h-11 min-w-0 flex-1 flex-col justify-center gap-1 text-ink">
                <span className={`${pill} text-muted`}>{item.label}</span>
                <span className={`font-bold group-hover/contact:text-tone group-hover/contact:underline ${item.label === 'Email' ? 'text-[12.5px] tracking-tight whitespace-nowrap' : 'text-sm'}`}>{item.value}</span>
              </a>
              : <div className="flex min-h-11 min-w-0 flex-1 flex-col justify-center gap-1">
                <p className={`${pill} text-muted`}>{item.label}</p>
                <p className="text-sm font-bold text-ink">{'dateTime' in item ? <time dateTime={item.dateTime}>{item.value}</time> : item.value}</p>
              </div>}
            {item.label === 'Email' && <button type="button" aria-label="Copy email address" onClick={copyEmail} className={`grid size-11 shrink-0 place-items-center rounded-lg border border-transparent text-tone hover:bg-chip ${lift}`}><Icon name="copy" size={16} /></button>}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-center gap-3 border-t border-line pt-4">
        {socials.map((social) => <a key={social.icon} href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.label} (opens in a new tab)`} title={social.label} className={`${iconBox} bg-inset ${lift}`}><Icon name={social.icon} /></a>)}
      </div>
      {resumeFile
        ? <a className={`${primaryButton} mt-4`} href={resumeFile} download="Harsh_Jangid_Resume.pdf"><Icon name="download" /> Download Resume</a>
        : <button type="button" className={`${primaryButton} mt-4 w-full`} onClick={openResume} aria-describedby="resume-availability"><Icon name="download" /> Download Resume</button>}
      {!resumeFile && <span id="resume-availability" className="sr-only">The résumé file hasn’t been added yet. Opens the Resume section.</span>}
    </div>
  </aside>
}

function Artwork({ icon, compact = false }: { icon: IconName; compact?: boolean }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 right-0 hidden items-center justify-center overflow-hidden ${compact ? 'w-[37%] xl:flex' : 'w-[46%] sm:flex'}`}>
    <svg viewBox="0 0 320 300" fill="none" className="absolute h-full w-full text-[var(--art-line)]">
      <defs>
        <radialGradient id="orb-halo"><stop stopColor="var(--accent-end)" stopOpacity=".22"/><stop offset="1" stopColor="var(--accent)" stopOpacity="0"/></radialGradient>
        <linearGradient id="orb-tile" x1="106" y1="86" x2="230" y2="213" gradientUnits="userSpaceOnUse"><stop stopColor="var(--accent)" stopOpacity=".48"/><stop offset="1" stopColor="var(--accent-end)" stopOpacity=".12"/></linearGradient>
      </defs>
      <circle cx="168" cy="150" r="145" fill="url(#orb-halo)"/>
      <circle cx="168" cy="150" r="112" stroke="currentColor" opacity=".24" strokeDasharray="3 7"/>
      <circle cx="168" cy="150" r="91" stroke="currentColor" opacity=".25"/>
      <circle cx="168" cy="150" r="70" stroke="currentColor" opacity=".28" strokeDasharray="2 5"/>
      <path d="M168 23v254M39 150h258" stroke="currentColor" opacity=".23" strokeDasharray="3 7"/>
      <ellipse cx="168" cy="150" rx="122" ry="48" stroke="currentColor" opacity=".52"/>
      <circle cx="79" cy="183" r="3.5" fill="currentColor"/>
      <circle cx="254" cy="116" r="4" fill="currentColor"/>
      <circle cx="127" cy="46" r="2.5" fill="currentColor" opacity=".8"/>
      <circle cx="218" cy="250" r="2.5" fill="currentColor" opacity=".75"/>
      <path d="M65 93v14m-7-7h14m194 86v18m-9-9h18" stroke="currentColor" opacity=".65"/>
      <rect x="125" y="107" width="86" height="86" rx="24" fill="var(--inset)" stroke="currentColor" strokeOpacity=".78"/>
      <rect x="125" y="107" width="86" height="86" rx="24" fill="url(#orb-tile)"/>
      <rect x="131" y="113" width="74" height="74" rx="18" stroke="currentColor" strokeOpacity=".26"/>
    </svg>
    <span className="relative translate-x-2 text-tone"><Icon name={icon} size={38} /></span>
  </div>
}

function trackCardPointer(event: PointerEvent<HTMLLIElement>) {
  if (event.pointerType === 'touch') return
  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
  card.style.setProperty('--card-x', `${x * 100}%`)
  card.style.setProperty('--card-y', `${y * 100}%`)
}

function CardSpotlight() {
  return <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] bg-[radial-gradient(350px_circle_at_var(--card-x,50%)_var(--card-y,50%),var(--spotlight-wash),transparent_70%)] opacity-0 transition-opacity duration-[250ms] group-hover:opacity-100" />
}

function CardPreviewIndicator() {
  return <span aria-hidden="true" className="pointer-events-none ml-auto shrink-0 text-tone opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
    <Icon name="arrow" size={16} />
  </span>
}

function ServiceCard({ service, index }: { service: typeof services[number]; index: number }) {
  return <li className="group min-w-0" onPointerEnter={trackCardPointer} onPointerMove={trackCardPointer}>
    <article className={`relative isolate h-full rounded-[18px] border border-line bg-inset p-4 sm:p-5 ${lift}`}>
      <CardSpotlight />
      <div className="relative z-1">
        <div className="mb-3.5 flex items-start justify-between gap-3">
          <span className={iconBox}><Icon name={service.icon} size={22} /></span>
          <span aria-hidden="true" className={`${pill} pt-1 text-muted`}>0{index + 1}</span>
        </div>
        <h4 className="text-base leading-snug font-extrabold text-heading">{service.title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-copy">{service.description}</p>
      </div>
    </article>
  </li>
}

function SectionIndex({ number }: { number: string }) {
  return <p className={`flex items-center gap-2 text-tone ${pill}`}><span aria-hidden="true" className="h-px w-5 bg-[var(--accent)]" /> Section {number} / {sectionTotal}</p>
}

function AboutSection({ number }: { number: string }) {
  return <section aria-labelledby="section-title">
    <div className={`relative isolate overflow-hidden rounded-[20px] border border-line bg-inset ${lift}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full [background-image:radial-gradient(ellipse_at_94%_40%,var(--glow),transparent_62%)]" />
      <Artwork icon="code" compact />
      <div className="relative px-5 py-7 sm:px-8 sm:py-8 xl:w-[67%] xl:pl-10">
        <SectionIndex number={number} />
        <h2 id="section-title" className="mt-3.5 text-[clamp(2.35rem,5.1vw,4.6rem)] leading-[1.03] font-extrabold tracking-[-.07em] text-heading">About Me</h2>
        <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-linear-to-r from-[var(--accent)] to-[var(--accent-end)] shadow-[0_0_18px_var(--glow)]" />
        <div className="mt-5 max-w-[64ch] space-y-3 text-base leading-relaxed font-medium">
          <p className="text-copy">I’m an aspiring UI/UX designer and frontend developer pursuing a <strong className="font-bold text-heading">Master of Computer Applications (2025–2027)</strong> at JECRC University in Jaipur.</p>
          <p className="text-copy">I build responsive web interfaces with HTML5, CSS3, JavaScript, and React.js, and design and prototype in Figma and Framer. Through academic team projects, virtual internships, and AI-assisted workflows, I’ve focused on making digital experiences clean and intuitive.</p>
        </div>
      </div>
    </div>
    <section aria-labelledby="services-title" className="mt-6 sm:mt-7">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-line bg-chip text-tone"><Icon name="spark" size={16} /></span>
        <h3 id="services-title" className="text-2xl leading-tight font-extrabold tracking-[-.035em] text-heading sm:text-[28px]">What I’m Doing</h3>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}
      </ul>
    </section>
  </section>
}

function ResumeHeading({ id, icon, children }: { id: string; icon: IconName; children: ReactNode }) {
  return <div className="mb-4 flex items-center gap-3">
    <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-line bg-chip text-tone"><Icon name={icon} size={17} gradient /></span>
    <h3 id={id} className="text-xl leading-tight font-extrabold tracking-[-.035em] text-heading sm:text-2xl">{children}</h3>
  </div>
}

function ResumeTimeline({ id, title, icon, items }: { id: string; title: string; icon: IconName; items: readonly TimelineItem[] }) {
  return <section aria-labelledby={id} className="min-w-0 rounded-[20px] border border-line bg-inset/50 p-4 sm:p-5">
    <ResumeHeading id={id} icon={icon}>{title}</ResumeHeading>
    <ol className="space-y-3 pl-5">
      {items.map((item) => <li key={item.title} className="relative not-last:before:absolute not-last:before:top-[25px] not-last:before:-bottom-[37px] not-last:before:-left-4 not-last:before:w-0.5 not-last:before:bg-[var(--accent-end)]">
        <span aria-hidden="true" className="absolute top-5 -left-5 z-10 size-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--glow)]" />
        <article className={`rounded-[14px] border border-line bg-inset p-3.5 ${lift}`}>
          <p className={`${pill} text-tone`}>{item.dates}</p>
          <h4 className="mt-1.5 text-base leading-snug font-extrabold text-heading">{item.title}</h4>
          <p className="mt-1 text-sm leading-relaxed text-secondary">{item.organization}</p>
          {item.grade && <p className="mt-2.5 inline-flex rounded-md border border-line bg-chip px-2 py-1 font-mono text-xs font-medium text-tone">{item.grade.label}: {item.grade.value}</p>}
          {item.notes && <ul className="mt-2.5 list-disc space-y-1 pl-4 text-sm leading-relaxed text-copy marker:text-tone">
            {item.notes.map((note) => <li key={note}>{note}</li>)}
          </ul>}
        </article>
      </li>)}
    </ol>
  </section>
}

function SkillsSection({ number }: { number: string }) {
  const container = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const cards = container.current?.querySelectorAll<HTMLElement>('[data-skill]')
    if (!cards) return
    if (typeof IntersectionObserver === 'undefined') {
      cards.forEach((card) => { card.dataset.visible = 'true' })
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.setAttribute('data-visible', 'true')
        observer.unobserve(target)
      })
    }, { threshold: 0.3 })
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return <section aria-labelledby="section-title" className="rounded-[20px] border border-line bg-panel">
    <div className="rounded-t-[19px] border-b border-line px-5 py-6 [background-image:radial-gradient(ellipse_at_top_right,var(--glow),transparent_65%)] sm:px-8 sm:py-7">
      <SectionIndex number={number} />
      <h2 id="section-title" className="mt-3 text-[clamp(2.35rem,5.1vw,4.6rem)] leading-[1.03] font-extrabold tracking-[-.07em] text-heading">Skills</h2>
      <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-linear-to-r from-[#E5C158] to-[#F5E6A3]" />
      <p id="skill-scale-note" className="mt-4 text-sm leading-relaxed text-muted">Percentages are illustrative, not measured proficiency scores.</p>
    </div>
    <div ref={container} className="divide-y divide-line px-5 sm:px-8">
      {skillGroups.map((group) => <div key={group.title} className="py-5 sm:py-6">
        <h3 className="mb-4 flex items-center gap-2.5 text-lg font-extrabold text-heading"><span className="text-tone"><Icon name={group.icon} size={18} /></span>{group.title}</h3>
        <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
          {group.skills.map(([name, value]) => <li key={name} data-skill className="group/skill grid min-w-0 content-between gap-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 text-sm leading-snug font-bold text-ink">{name}</span>
              <span aria-hidden="true" className="shrink-0 font-mono text-sm font-medium text-tone">{value}%</span>
            </div>
            <div role="meter" aria-label={name} aria-describedby="skill-scale-note" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-valuetext={`${value}% (illustrative)`} className="h-2 rounded-full bg-[var(--skill-track)] transition-shadow duration-[250ms] group-hover/skill:shadow-[0_0_12px_var(--glow)]">
              <div className="h-full origin-left rounded-full bg-linear-to-r from-[#E5C158] to-[#F5E6A3] transition-shadow duration-[250ms] group-hover/skill:shadow-[0_0_8px_var(--glow)] motion-safe:scale-x-0 motion-safe:transition-[transform,box-shadow] motion-safe:duration-[700ms,250ms] motion-safe:ease-out motion-safe:group-data-[visible=true]/skill:scale-x-100" style={{ width: `${value}%` }} />
            </div>
          </li>)}
        </ul>
      </div>)}
    </div>
  </section>
}

function ResumeSection({ number, headingRef }: { number: string; headingRef: Ref<HTMLHeadingElement> }) {
  return <section aria-labelledby="section-title" className="space-y-6 sm:space-y-7">
    <div className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-4 rounded-[20px] border border-line bg-inset px-5 py-6 [background-image:radial-gradient(ellipse_at_top_right,var(--glow),transparent_65%)] sm:px-8 sm:py-7 ${lift}`}>
      <div>
        <SectionIndex number={number} />
        <h2 id="section-title" ref={headingRef} tabIndex={-1} className="mt-3 text-[clamp(2.35rem,5.1vw,4.6rem)] leading-[1.03] font-extrabold tracking-[-.07em] text-heading">Resume</h2>
        <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-linear-to-r from-[var(--accent)] to-[var(--accent-end)]" />
      </div>
      {resumeFile && <a className={primaryButton} href={resumeFile} download="Harsh_Jangid_Resume.pdf"><Icon name="download" /> Download Resume</a>}
    </div>
    <div className="grid gap-3.5 xl:grid-cols-2">
      {resumeTimelines.map((timeline) => <ResumeTimeline key={timeline.id} {...timeline} />)}
    </div>
    <section aria-labelledby="resume-projects" className="rounded-[20px] border border-line bg-inset/50 p-4 sm:p-5">
      <ResumeHeading id="resume-projects" icon="projects">Key Projects</ResumeHeading>
      <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {projects.map((project) => <li key={project.id} className="flex items-start gap-2.5 border-t border-line pt-3">
          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
          <div className="min-w-0">
            <h4 className="text-base leading-snug font-extrabold text-heading">{project.title}</h4>
            <p className="mt-1 text-sm leading-relaxed text-copy">{project.summary}</p>
          </div>
        </li>)}
      </ul>
      <a href="#projects" onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        document.querySelector<HTMLAnchorElement>('#portfolio-nav a[href="#projects"]')?.focus()
      }} className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-chip px-3 text-sm font-bold text-tone ${lift}`}>Explore Projects <Icon name="arrow" size={15} /></a>
    </section>
    <section aria-labelledby="leadership">
      <ResumeHeading id="leadership" icon="award">Leadership &amp; Extracurricular</ResumeHeading>
      <ul className="grid gap-3.5 sm:grid-cols-2">
        {leadership.map((item) => <li key={item.title} className={`flex items-center gap-3 rounded-[17px] border border-line bg-inset px-4 py-3.5 ${lift}`}>
          <span className={iconBox}><Icon name={item.icon} size={20} gradient /></span>
          <div className="min-w-0">
            <h4 className="text-base leading-snug font-extrabold text-heading">{item.title}</h4>
            <p className="mt-1 text-sm leading-relaxed text-copy">{item.detail}</p>
          </div>
        </li>)}
      </ul>
    </section>
  </section>
}

function ProjectArtwork({ variant }: { variant: Project['artwork'] }) {
  return <svg aria-hidden="true" viewBox="0 0 320 158" fill="none" className="h-full w-full max-w-[420px] text-[var(--art-line)]">
    <rect x="45" y="16" width="230" height="126" rx="12" fill="var(--inset)" stroke="currentColor" strokeOpacity=".62" />
    <path d="M45 37h230" stroke="currentColor" strokeOpacity=".3" />
    {[57, 65, 73].map((x, index) => <circle key={x} cx={x} cy="27" r="2" fill={index === 0 ? 'var(--accent-end)' : 'currentColor'} opacity={index === 0 ? 1 : .5} />)}
    {variant === 'dashboard' && <>
      <rect x="57" y="48" width="39" height="81" rx="5" fill="var(--chip)" />
      <path d="M64 59h21m-21 10h16m-16 10h19" stroke="currentColor" strokeOpacity=".75" strokeWidth="2" strokeLinecap="round" />
      {[106, 159, 212].map((x) => <rect key={x} x={x} y="48" width="49" height="23" rx="5" fill="var(--chip)" stroke="currentColor" strokeOpacity=".38" />)}
      <rect x="106" y="80" width="155" height="49" rx="6" fill="var(--chip)" />
      <path d="M117 116h132M117 105h132m-132-12h132" stroke="currentColor" strokeOpacity=".18" />
      <path d="m119 113 20-9 15 4 20-15 19 8 21-12 14 4 20-6" stroke="var(--accent-end)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>}
    {variant === 'portfolio' && <>
      <rect x="58" y="50" width="53" height="79" rx="6" fill="var(--chip)" />
      <circle cx="84.5" cy="69" r="10" fill="var(--accent)" opacity=".68" />
      <path d="M70 90h29m-23 8h17m-21 12h25" stroke="currentColor" strokeOpacity=".68" strokeWidth="2" strokeLinecap="round" />
      <rect x="120" y="50" width="142" height="48" rx="6" fill="var(--chip)" />
      <path d="M131 66h49m-49 13h34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="227" cy="74" r="15" stroke="var(--accent-end)" strokeWidth="1.5" />
      <ellipse cx="227" cy="74" rx="23" ry="6" stroke="currentColor" strokeOpacity=".75" />
      {[120, 169, 218].map((x) => <rect key={x} x={x} y="106" width="44" height="23" rx="5" fill="var(--chip)" stroke="currentColor" strokeOpacity=".38" />)}
    </>}
    {variant === 'streaming' && <>
      <rect x="57" y="47" width="206" height="46" rx="5" fill="var(--chip)" />
      <path d="M70 62h55m-55 9h40m-40 9h23" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="228" cy="70" r="13" stroke="var(--accent-end)" />
      <path d="m225 64 9 6-9 6z" fill="var(--accent)" />
      {[57, 110, 163, 216].map((x) => <rect key={x} x={x} y="103" width="47" height="24" rx="4" fill="var(--chip)" stroke="currentColor" strokeOpacity=".45" />)}
    </>}
    {variant === 'converter' && <>
      <path d="M102 95V59a9 9 0 0 1 18 0v36a15 15 0 1 1-18 0Z" stroke="currentColor" strokeWidth="2" />
      <path d="M111 72v33" stroke="var(--accent-end)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="111" cy="107" r="6" fill="var(--accent)" />
      {[54, 80, 106].map((y) => <rect key={y} x="144" y={y} width="82" height="17" rx="4" fill="var(--chip)" stroke="currentColor" strokeOpacity=".5" />)}
      <path d="M156 62h28m-28 26h40m-40 26h33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>}
    {variant === 'tasks' && <>
      <rect x="89" y="49" width="142" height="19" rx="5" fill="var(--chip)" stroke="currentColor" strokeOpacity=".38" />
      <path d="M99 58.5h55m60 0h9m-4.5-4.5v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {[77, 95, 113].map((y, index) => <g key={y}>
        <rect x="89" y={y} width="142" height="14" rx="5" fill="var(--chip)" />
        <rect x="96" y={y + 3} width="8" height="8" rx="2" stroke="var(--accent-end)" />
        {index === 0 && <path d={`m98 ${y + 7} 1.5 1.5 2.5-3`} stroke="currentColor" strokeLinecap="round" />}
        <path d={`M111 ${y + 7}h${65 - index * 11}m51 0h5`} stroke="currentColor" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />
      </g>)}
    </>}
    {variant === 'quiz' && <>
      <path d="M93 51h135" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" />
      <path d="M93 51h48" stroke="var(--accent-end)" strokeWidth="4" strokeLinecap="round" />
      <path d="M93 66h104" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {[[91, 77], [163, 77], [91, 97], [163, 97]].map(([x, y], index) => <g key={`${x}-${y}`}>
        <rect x={x} y={y} width="66" height="15" rx="4" fill="var(--chip)" stroke={index === 1 ? 'var(--accent-end)' : 'var(--line)'} />
        <path d={`M${x + 8} ${y + 7.5}h33`} stroke="currentColor" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />
      </g>)}
      <rect x="195" y="119" width="34" height="8" rx="4" fill="var(--accent)" />
    </>}
  </svg>
}

function ProjectThumbnail({ project, large = false }: { project: Project; large?: boolean }) {
  const [failed, setFailed] = useState(false)
  const image = Object.entries(projectScreenshots).find(([path]) => path.split('/').pop()?.split('.')[0] === project.id)?.[1]
  return <span className={`relative flex w-full items-center justify-center overflow-hidden bg-base [background-image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px),radial-gradient(ellipse_at_center,var(--glow),transparent_75%)] [background-size:16px_16px,16px_16px,100%_100%] ${large ? 'aspect-[2/1] max-h-[270px] rounded-xl border border-line' : 'aspect-[2.1/1] border-b border-line'}`}>
    {image && !failed
      ? <img src={image} alt={`${project.title} screenshot`} className={`absolute inset-0 size-full ${large ? 'object-contain' : 'object-cover'}`} onError={() => setFailed(true)} />
      : <>
        <ProjectArtwork variant={project.artwork} />
        <span className="absolute bottom-1.5 left-1.5 rounded-md border border-line bg-inset px-1.5 py-0.5 font-mono text-xs font-medium text-muted sm:bottom-2 sm:left-2">Placeholder</span>
      </>}
  </span>
}

function ProjectStack({ stack }: { stack: readonly string[] }) {
  return <span className="flex flex-wrap gap-1.5">
    {stack.map((tool) => <span key={tool} className="rounded-md border border-line bg-chip px-2 py-1 font-mono text-xs font-medium text-tone">{tool}</span>)}
  </span>
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (trigger: HTMLButtonElement) => void }) {
  const detailsId = useId()
  return <li className="group min-w-0 motion-safe:animate-section-enter" style={{ animationDelay: `${index * 45}ms` }} onPointerEnter={trackCardPointer} onPointerMove={trackCardPointer}>
    <button type="button" aria-haspopup="dialog" aria-label={`View ${project.title} details`} aria-describedby={detailsId} onClick={(event) => onOpen(event.currentTarget)} className={`relative isolate flex h-full w-full flex-col rounded-[18px] border border-line bg-inset text-left ${lift}`}>
      <CardSpotlight />
      <span id={detailsId} className="sr-only">{project.category}{project.team ? ', Team Project' : ''}. Tech stack: {project.stack.join(', ')}.</span>
      <span className="relative z-1 block w-full overflow-hidden rounded-t-[17px]">
        <ProjectThumbnail project={project} />
      </span>
      <span className="relative z-1 flex w-full flex-1 flex-col gap-2.5 p-4">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className={`${pill} text-tone`}>{project.category}</span>
          {project.team && <span className="rounded-md border border-line px-1.5 py-0.5 text-xs font-medium text-muted">Team Project</span>}
          <CardPreviewIndicator />
        </span>
        <span className="text-base leading-tight font-extrabold text-heading">{project.title}</span>
        <ProjectStack stack={project.stack} />
      </span>
    </button>
  </li>
}

function PortfolioDialog({ trigger, onDismiss, titleId, descriptionId, wide = false, children }: {
  trigger: HTMLButtonElement
  onDismiss: () => void
  titleId: string
  descriptionId?: string
  wide?: boolean
  children: (close: () => void) => ReactNode
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const overflow = document.body.style.overflow
    dialog.showModal()
    dialog.querySelector<HTMLElement>('[data-dialog-focus]')?.focus({ preventScroll: true })
    document.body.style.overflow = 'hidden'
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = overflow
      if (trigger.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [trigger])

  return <dialog ref={dialogRef} aria-labelledby={titleId} aria-describedby={descriptionId} onClose={onDismiss} onClick={(event) => {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }} className={`fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto overscroll-contain rounded-[22px] border border-line bg-panel p-0 text-ink shadow-[0_24px_90px_#00000065] backdrop-blur-xl backdrop:bg-[#080b0dbf] backdrop:backdrop-blur-sm motion-safe:animate-section-enter ${wide ? 'max-w-[780px]' : 'max-w-[610px]'}`}>
    {children(() => dialogRef.current?.close())}
  </dialog>
}

function ProjectDialog({ project, trigger, onDismiss }: { project: Project; trigger: HTMLButtonElement; onDismiss: () => void }) {
  const titleId = useId()
  const descriptionId = useId()
  return <PortfolioDialog trigger={trigger} onDismiss={onDismiss} titleId={titleId} descriptionId={descriptionId}>
    {(close) => <div className="p-4 sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={`${pill} text-tone`}>{project.category}{project.team && ' · Team Project'}</p>
          <h3 id={titleId} className="mt-1.5 text-2xl leading-tight font-extrabold tracking-[-.04em] sm:text-3xl">{project.title}</h3>
        </div>
        <button type="button" data-dialog-focus aria-label="Close project preview" onClick={close} className={`${iconBox} bg-inset ${lift}`}><Icon name="close" size={20} /></button>
      </div>
      <ProjectThumbnail project={project} large />
      <p id={descriptionId} className="my-4 text-base leading-relaxed text-copy">{project.description}</p>
      <h4 className="mb-2 text-sm font-extrabold">Tech stack</h4>
      <ProjectStack stack={project.stack} />
      <div className="mt-5 flex flex-wrap gap-2.5 border-t border-line pt-4">
        {project.demoUrl
          ? <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={primaryButton}>Live Demo <Icon name="arrow" size={16} /><span className="sr-only"> (opens in a new tab)</span></a>
          : project.currentSite
            ? <span className="inline-flex min-h-12 items-center rounded-xl border border-line bg-chip px-4 py-2 text-sm font-bold text-tone">Live Demo — You’re viewing it</span>
            : <button type="button" disabled className="flex min-h-12 items-center gap-2 rounded-xl border border-line bg-inset px-4 text-sm font-bold text-muted">Live Demo <Icon name="arrow" size={16} /></button>}
        <a href={project.repoUrl ?? githubProfile} target="_blank" rel="noopener noreferrer" aria-label={`${project.repoUrl ? 'GitHub Repo' : 'GitHub Profile'} (opens in a new tab)`} className={primaryButton}><Icon name="github" /> {project.repoUrl ? 'GitHub Repo' : 'GitHub Profile'}</a>
      </div>
      {!project.demoUrl && !project.currentSite && <p className="mt-3 text-sm leading-relaxed text-muted">Live demo not available yet.</p>}
    </div>}
  </PortfolioDialog>
}

function ProjectsSection({ number }: { number: string }) {
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const [preview, setPreview] = useState<{ project: Project; trigger: HTMLButtonElement } | null>(null)
  const visible = projects.filter((project) => filter === 'All' || project.category === filter)

  return <section aria-labelledby="section-title">
    <div className={`relative isolate overflow-hidden rounded-[20px] border border-line bg-inset px-5 py-6 [background-image:radial-gradient(ellipse_at_top_right,var(--glow),transparent_65%)] sm:px-8 sm:py-7 ${lift}`}>
      <SectionIndex number={number} />
      <h2 id="section-title" className="mt-3 text-[clamp(2.35rem,5.1vw,4.6rem)] leading-[1.03] font-extrabold tracking-[-.07em] text-heading">Projects</h2>
      <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-linear-to-r from-[var(--accent)] to-[var(--accent-end)]" />
      <p className="mt-4 text-base leading-relaxed text-copy">Selected work in web development, interface design, and JavaScript mini apps.</p>
    </div>
    <div className="my-4 flex flex-wrap items-center justify-between gap-2.5 sm:my-5">
      <div role="group" aria-label="Filter projects by category" className="flex max-w-full flex-wrap items-center gap-1 rounded-[24px] border border-line bg-inset p-1">
        {projectFilters.map((item) => <button key={item} type="button" aria-pressed={item === filter} aria-controls="project-grid" onClick={() => setFilter(item)} className={`inline-flex min-h-11 items-center rounded-full border px-3 text-sm font-extrabold sm:px-4 ${lift} ${item === filter ? 'border-[var(--accent)] bg-[var(--button-fill)] text-[var(--button-ink)]' : 'border-transparent text-secondary hover:text-ink'}`}>
          {item}
        </button>)}
      </div>
      <p role="status" className="text-sm font-bold text-muted">{visible.length} {visible.length === 1 ? 'project' : 'projects'}<span className="sr-only">{filter === 'All' ? ' in all categories' : ` in ${filter}`}</span></p>
    </div>
    <ul id="project-grid" key={filter} className="grid gap-3.5 sm:grid-cols-2">
      {visible.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={(trigger) => setPreview({ project, trigger })} />)}
    </ul>
    {preview && <ProjectDialog project={preview.project} trigger={preview.trigger} onDismiss={() => setPreview(null)} />}
  </section>
}

function CertificateArtwork({ zoomed }: { zoomed: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 320 200" fill="none" className={`mx-auto h-auto w-full text-[var(--art-line)] ${zoomed ? '' : 'max-h-[235px] max-w-[390px]'}`}>
    <rect x="39" y="25" width="242" height="150" rx="9" fill="var(--inset)" stroke="currentColor" strokeOpacity=".7" />
    <rect x="50" y="36" width="220" height="128" rx="4" stroke="currentColor" strokeOpacity=".38" />
    <path d="M58 58V44h14m190 14V44h-14M58 142v14h14m190-14v14h-14" stroke="var(--accent-end)" strokeWidth="2" strokeLinecap="round" />
    <path d="M130 60h60m-85 21h110m-89 15h68m-61 12h54M65 137h45m100 0h45" stroke="currentColor" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
    <path d="m151 140-4 13 13-5 13 5-4-13" fill="var(--chip)" stroke="var(--accent-end)" />
    <circle cx="160" cy="132" r="12" fill="var(--chip)" stroke="var(--accent-end)" strokeWidth="1.5" />
    <path d="m156 132 3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function CertificateImage({ certificate, mode }: { certificate: Certificate; mode: 'thumbnail' | 'fit' | 'zoom' }) {
  const [failed, setFailed] = useState(false)
  const src = certificateImageUrl(certificate)
  const thumbnail = mode === 'thumbnail'
  return <span className={`flex flex-col items-center justify-center bg-base [background-image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px),radial-gradient(ellipse_at_center,var(--glow),transparent_70%)] [background-size:18px_18px,18px_18px,100%_100%] ${thumbnail ? 'aspect-[1.8/1] w-full' : mode === 'zoom' ? 'min-h-full w-[175%] max-w-none' : 'min-h-[180px] w-full'}`}>
    {src && !failed
      ? <img src={src} alt={thumbnail ? '' : `${certificate.title} certificate issued by ${certificate.issuer}`} loading={thumbnail ? 'lazy' : 'eager'} referrerPolicy="no-referrer" onError={() => setFailed(true)} className={thumbnail ? 'aspect-[1.8/1] w-full object-contain' : mode === 'zoom' ? 'h-auto w-full' : 'h-auto max-h-[50dvh] w-full object-contain'} />
      : <>
        <CertificateArtwork zoomed={mode === 'zoom'} />
        {thumbnail
          ? <span className="absolute bottom-2 left-2 rounded-md border border-line bg-inset px-1.5 py-0.5 font-mono text-xs text-muted">Placeholder</span>
          : <span className="px-4 pb-4 text-center text-sm font-bold text-muted">{failed ? 'The certificate image couldn’t load.' : 'No certificate image has been added yet.'}</span>}
      </>}
  </span>
}

function CertificateCard({ certificate, index, onOpen }: { certificate: Certificate; index: number; onOpen: (trigger: HTMLButtonElement) => void }) {
  return <li className="group min-w-0 motion-safe:animate-section-enter" style={{ animationDelay: `${Math.min(index, 5) * 40}ms` }} onPointerEnter={trackCardPointer} onPointerMove={trackCardPointer}>
    <button type="button" aria-haspopup="dialog" onClick={(event) => onOpen(event.currentTarget)} className={`relative isolate flex h-full w-full flex-col rounded-[17px] border border-line bg-inset text-left ${lift}`}>
      <CardSpotlight />
      <span className="relative z-1 block w-full overflow-hidden rounded-t-[16px] border-b border-line">
        <CertificateImage certificate={certificate} mode="thumbnail" />
      </span>
      <span className="relative z-1 flex w-full flex-1 flex-col items-start gap-2.5 p-4">
        <span className="flex w-full flex-wrap items-center gap-2">
          <span className="min-w-0 rounded-md border border-line bg-chip px-2 py-1 text-xs leading-tight font-bold text-tone [overflow-wrap:anywhere]">{certificate.issuer}</span>
          <span className="rounded-md border border-line px-2 py-1 text-xs leading-tight font-medium text-secondary">{certificate.category}</span>
          <CardPreviewIndicator />
        </span>
        <span className="w-full [overflow-wrap:anywhere] text-base leading-snug font-extrabold text-heading">{certificate.title}</span>
        <CertificateFacts achievement={certificate.achievement} period={certificate.period} />
        <span className="sr-only">View certificate</span>
      </span>
    </button>
  </li>
}

function CertificateLightbox({ certificate, trigger, onDismiss }: { certificate: Certificate; trigger: HTMLButtonElement; onDismiss: () => void }) {
  const [zoomed, setZoomed] = useState(false)
  const titleId = useId()
  const previewId = useId()
  return <PortfolioDialog trigger={trigger} onDismiss={onDismiss} titleId={titleId} wide>
    {(close) => <div className="p-4 sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0 [overflow-wrap:anywhere]">
          <p className={`${pill} text-tone`}>{certificate.issuer} · {certificate.category}</p>
          <h3 id={titleId} className="mt-1.5 text-2xl leading-tight font-extrabold tracking-[-.04em] sm:text-3xl">{certificate.title}</h3>
          {(certificate.achievement || certificate.period) && <div className="mt-2"><CertificateFacts achievement={certificate.achievement} period={certificate.period} /></div>}
        </div>
        <button type="button" data-dialog-focus aria-label="Close certificate preview" onClick={close} className={`${iconBox} bg-inset ${lift}`}><Icon name="close" size={20} /></button>
      </div>
      <div id={previewId} role="region" aria-label="Certificate image" tabIndex={zoomed ? 0 : undefined} className="max-h-[52dvh] overflow-auto overscroll-contain rounded-xl border border-line bg-base">
        <CertificateImage certificate={certificate} mode={zoomed ? 'zoom' : 'fit'} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {certificateImageUrl(certificate) && <button type="button" aria-label="Zoom certificate image" aria-pressed={zoomed} aria-controls={previewId} onClick={() => setZoomed(!zoomed)} className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-inset px-3 text-sm font-bold text-tone ${lift}`}><Icon name="zoom" /> {zoomed ? 'Reset Zoom' : 'Zoom In'}</button>}
        {certificate.credentialUrl && <a href={certificate.credentialUrl} target="_blank" rel="noreferrer" className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-chip px-3 text-sm font-bold text-tone ${lift}`}>View Credential <Icon name="arrow" size={15} /></a>}
        {zoomed && <p role="status" className="text-sm text-muted">Scroll the image to see more.</p>}
      </div>
    </div>}
  </PortfolioDialog>
}

type NewCertificate = CertificateDetails & { file?: File }
const certificateFileTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']
function certificateUrl(value: string) {
  if (!value) return undefined
  const url = new URL(value)
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('Use an HTTP or HTTPS link.')
  return url.href
}

function AddCertificateDialog({ trigger, onDismiss, onAdd, existing }: { trigger: HTMLButtonElement; onDismiss: () => void; onAdd: (certificate: NewCertificate) => void; existing: readonly Certificate[] }) {
  const [error, setError] = useState('')
  const titleId = useId()
  const descriptionId = useId()
  const fieldStyle = 'min-h-11 w-full min-w-0 rounded-lg border border-[var(--control-line)] bg-inset px-3 py-2 text-base text-ink placeholder:text-muted'
  function submit(event: FormEvent<HTMLFormElement>, close: () => void) {
    event.preventDefault()
    setError('')
    const form = new FormData(event.currentTarget)
    const field = (key: string) => String(form.get(key) ?? '').trim()
    const title = field('title')
    const issuer = field('issuer')
    if (!title || !issuer) return setError('Enter a title and issuer.')
    const category = certificateCategories.find((item) => item === field('category'))
    if (!category) return setError('Choose a category.')
    if (existing.some((item) => item.title.toLowerCase() === title.toLowerCase() && item.issuer.toLowerCase() === issuer.toLowerCase())) {
      return setError('This certificate is already listed.')
    }
    const upload = form.get('image')
    const file = upload instanceof File && upload.name ? upload : undefined
    if (file && (!file.size || file.size > 8 * 1024 * 1024 || !certificateFileTypes.includes(file.type))) {
      return setError('Choose a PNG, JPG, WebP, or AVIF image up to 8 MB.')
    }
    let imageUrl: string | undefined
    let credentialUrl: string | undefined
    try { imageUrl = file ? undefined : certificateUrl(field('imageUrl')) }
    catch { return setError('Enter a valid HTTP or HTTPS image URL.') }
    try { credentialUrl = certificateUrl(field('credentialUrl')) }
    catch { return setError('Enter a valid HTTP or HTTPS credential link.') }
    onAdd({ title, issuer, category, file, imageUrl, credentialUrl })
    close()
  }
  return <PortfolioDialog trigger={trigger} onDismiss={onDismiss} titleId={titleId} descriptionId={descriptionId}>
    {(close) => <div className="p-4 sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 id={titleId} className="text-2xl font-extrabold tracking-[-.04em]">Add Certificate</h3>
          <p id={descriptionId} className="mt-1.5 text-sm leading-relaxed text-copy">Cards added here are only visible to you and reset when you reload the page.</p>
        </div>
        <button type="button" aria-label="Close add certificate form" onClick={close} className={`${iconBox} bg-inset ${lift}`}><Icon name="close" size={20} /></button>
      </div>
      <form className="space-y-3.5" onSubmit={(event) => submit(event, close)}>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-bold">Title<input type="text" name="title" required maxLength={120} data-dialog-focus className={fieldStyle} /></label>
          <label className="grid gap-1.5 text-sm font-bold">Issuer<input type="text" name="issuer" required maxLength={90} className={fieldStyle} /></label>
        </div>
        <label className="grid gap-1.5 text-sm font-bold">Category
          <select name="category" required defaultValue="" className={fieldStyle}>
            <option value="" disabled>Choose a category</option>
            {certificateCategories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </label>
        <fieldset className="min-w-0 space-y-2.5 rounded-xl border border-line p-3">
          <legend className="px-1 text-sm font-extrabold">Certificate image (optional)</legend>
          <label className="grid gap-1.5 text-sm font-bold">Image URL<input type="url" name="imageUrl" placeholder="https://…" className={fieldStyle} /></label>
          <label className="grid gap-1.5 text-sm font-bold">Or upload an image<input type="file" name="image" accept={certificateFileTypes.join(',')} aria-describedby={`${descriptionId}-image`} className={`${fieldStyle} file:mr-2 file:rounded-md file:border-0 file:bg-chip file:px-2.5 file:py-1 file:text-sm file:font-bold file:text-tone`} /></label>
          <p id={`${descriptionId}-image`} className="text-sm leading-relaxed text-muted">PNG, JPG, WebP, or AVIF, up to 8 MB. If both are supplied, the uploaded image is used.</p>
        </fieldset>
        <label className="grid gap-1.5 text-sm font-bold">Credential link (optional)<input type="url" name="credentialUrl" placeholder="https://…" className={fieldStyle} /></label>
        {error && <p role="alert" className="rounded-lg border border-line bg-chip px-3 py-2 text-sm font-bold text-tone">{error}</p>}
        <div className="flex flex-wrap justify-end gap-2 border-t border-line pt-4">
          <button type="button" onClick={close} className={`min-h-12 rounded-xl border border-line bg-inset px-4 text-sm font-bold ${lift}`}>Cancel</button>
          <button type="submit" className={primaryButton}><Icon name="plus" /> Add Certificate</button>
        </div>
      </form>
    </div>}
  </PortfolioDialog>
}

function CertificationsSection({ number, entries, onAdd }: { number: string; entries: readonly Certificate[]; onAdd: (certificate: NewCertificate) => void }) {
  const [modal, setModal] = useState<{ type: 'add'; trigger: HTMLButtonElement } | { type: 'preview'; trigger: HTMLButtonElement; certificate: Certificate } | null>(null)
  const [message, setMessage] = useState('')
  const [filter, setFilter] = useState<CertificateFilter>('All')
  const groups = [
    { id: 'featured-certificates', title: 'Featured IBM Certifications', certificates: featuredCertificates },
    { id: 'additional-certificates', title: 'Additional Certifications', certificates: [...additionalCertificates, ...entries] },
  ].map((group) => ({ ...group, visible: group.certificates.filter((item) => filter === 'All' || item.category === filter) }))
  const count = groups.reduce((total, group) => total + group.visible.length, 0)
  return <section aria-labelledby="section-title">
    <div className={`rounded-[20px] border border-line bg-inset px-5 py-6 [background-image:radial-gradient(ellipse_at_top_right,var(--glow),transparent_65%)] sm:px-8 sm:py-7 ${lift}`}>
      <SectionIndex number={number} />
      <h2 id="section-title" className="mt-3 text-[clamp(2rem,5.1vw,4.6rem)] leading-[1.03] font-extrabold tracking-[-.07em] text-heading [overflow-wrap:anywhere]">Certifications</h2>
      <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-linear-to-r from-[var(--accent)] to-[var(--accent-end)]" />
      <p className="mt-4 text-base leading-relaxed text-copy">Explore my IBM certifications, technical training, and professional programs.</p>
    </div>
    <div className="my-4 flex flex-wrap items-center justify-between gap-2.5 sm:my-5">
      <div role="group" aria-label="Filter certifications by category" className="flex max-w-full flex-wrap items-center gap-1 rounded-[24px] border border-line bg-inset p-1">
        {certificateFilters.map((item) => <button key={item} type="button" aria-pressed={item === filter} aria-controls="certificate-results" onClick={() => setFilter(item)} className={`inline-flex min-h-11 items-center rounded-full border px-3 text-sm font-extrabold sm:px-4 ${lift} ${item === filter ? 'border-[var(--accent)] bg-[var(--button-fill)] text-[var(--button-ink)]' : 'border-transparent text-secondary hover:text-ink'}`}>
          {item}
        </button>)}
      </div>
      <button type="button" aria-haspopup="dialog" onClick={(event) => setModal({ type: 'add', trigger: event.currentTarget })} className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-inset px-3.5 text-sm font-extrabold text-tone ${lift}`}><Icon name="plus" size={16} /> Add Certificate</button>
    </div>
    <p role="status" className="mb-4 text-sm font-bold text-muted">{count} {count === 1 ? 'certificate' : 'certificates'}<span className="sr-only">{filter === 'All' ? ' in all categories' : ` in ${filter}`}</span></p>
    <p role="status" className={message ? 'mb-3 text-sm font-bold break-words text-tone' : 'sr-only'}>{message}</p>
    <div id="certificate-results" className="space-y-6">
      {groups.filter((group) => group.visible.length > 0).map((group) => <section key={group.id} aria-labelledby={group.id}>
        <ResumeHeading id={group.id} icon="award">{group.title}</ResumeHeading>
        <ul className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {group.visible.map((certificate, index) => <CertificateCard key={certificate.id} certificate={certificate} index={index} onOpen={(trigger) => setModal({ type: 'preview', trigger, certificate })} />)}
        </ul>
      </section>)}
    </div>
    {modal?.type === 'preview' && <CertificateLightbox certificate={modal.certificate} trigger={modal.trigger} onDismiss={() => setModal(null)} />}
    {modal?.type === 'add' && <AddCertificateDialog trigger={modal.trigger} existing={[...featuredCertificates, ...additionalCertificates, ...entries]} onDismiss={() => setModal(null)} onAdd={(entry) => {
      onAdd(entry)
      if (filter !== 'All') setFilter(entry.category)
      setMessage(`Added “${entry.title}” for this session.`)
    }} />}
  </section>
}

type ContactStatus = 'idle' | 'sending' | 'success' | 'error' | 'unconfigured'

function ContactSection({ number, copyEmail }: { number: string; copyEmail: () => void }) {
  const [status, setStatus] = useState<ContactStatus>('idle')
  const activeRequest = useRef<AbortController | null>(null)
  const sending = status === 'sending'
  useEffect(() => () => {
    activeRequest.current?.abort()
    activeRequest.current = null
  }, [])
  const fieldClass = 'min-h-12 w-full min-w-0 rounded-xl border border-[var(--control-line)] bg-panel px-3.5 py-2.5 text-base text-ink placeholder:text-muted transition-[border-color,box-shadow] duration-200 focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--glow),0_0_20px_var(--glow)]'
  const contactFields = [
    { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name', maxLength: 100 },
    { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email', maxLength: 150 },
    { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', maxLength: 120 },
  ] as const

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (activeRequest.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const fields = ['name', 'email', 'subject', 'message'] as const
    const values = fields.map((key) => String(data.get(key) ?? '').trim())
    const blankIndex = values.findIndex((value) => !value)
    if (blankIndex >= 0) {
      const field = form.elements.namedItem(fields[blankIndex])
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.setCustomValidity('Please fill out this field.')
        field.reportValidity()
      }
      return
    }
    const [name, replyEmail, subject, message] = values
    const accessKey = WEB3FORMS_ACCESS_KEY.trim()
    if (!accessKey) {
      setStatus('unconfigured')
      return
    }

    const request = new AbortController()
    activeRequest.current = request
    setStatus('sending')
    const timeout = window.setTimeout(() => request.abort(), 15000)
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        signal: request.signal,
        body: JSON.stringify({ access_key: accessKey, name, email: replyEmail, subject, message }),
      })
      if (!response.ok) throw new Error('Form delivery failed')
      const result = await response.json()
      if (result?.success !== true) throw new Error('Form delivery was not confirmed')
      if (activeRequest.current === request) {
        form.reset()
        setStatus('success')
      }
    } catch {
      if (activeRequest.current === request) setStatus('error')
    } finally {
      window.clearTimeout(timeout)
      if (activeRequest.current === request) activeRequest.current = null
    }
  }

  return <section aria-labelledby="section-title" className="space-y-5 sm:space-y-6">
    <div className={`rounded-[20px] border border-line bg-inset px-5 py-6 [background-image:radial-gradient(ellipse_at_top_right,var(--glow),transparent_65%)] sm:px-8 sm:py-7 ${lift}`}>
      <SectionIndex number={number} />
      <h2 id="section-title" className="mt-3 text-[clamp(2.35rem,5.1vw,4.6rem)] leading-[1.03] font-extrabold tracking-[-.07em] text-heading">Contact</h2>
      <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-linear-to-r from-[var(--accent)] to-[var(--accent-end)]" />
      <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-copy">Have an internship, a freelance project, or an idea to collaborate on? I’d love to hear from you.</p>
    </div>
    <ul aria-label="Contact details" className="grid gap-3 sm:grid-cols-2">
      {contactChannels.map((channel) => <li key={channel.label} className={`relative min-w-0 rounded-[16px] border border-line bg-inset focus-within:border-[var(--accent)] ${channel.label === 'Location' ? 'sm:col-span-2' : ''} ${lift}`}>
        <a href={channel.href} target={channel.external ? '_blank' : undefined} rel={channel.external ? 'noreferrer' : undefined} className="block h-full rounded-[15px] p-3.5 sm:p-4">
          <span className={`flex items-center gap-2.5 ${channel.label === 'Email' ? 'pr-19' : 'pr-6'}`}>
            <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-line bg-chip text-tone"><Icon name={channel.icon} size={17} gradient /></span>
            <span className="text-sm font-extrabold text-heading">{channel.label}</span>
            {channel.external && <span className="sr-only"> (opens in a new tab)</span>}
          </span>
          <span className="mt-2 block text-sm leading-relaxed font-bold text-secondary [overflow-wrap:anywhere]">{channel.value}</span>
          {channel.external && <span className="absolute top-4 right-4 text-tone"><Icon name="arrow" size={16} /></span>}
        </a>
        {channel.label === 'Email' && <button type="button" onClick={copyEmail} aria-label="Copy email address" className={`absolute top-2 right-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-chip px-2.5 text-sm font-bold text-tone ${lift}`}><Icon name="copy" size={15} /> Copy</button>}
      </li>)}
    </ul>
    <section aria-labelledby="contact-form-heading" className="rounded-[20px] border border-line bg-inset/55 p-4 sm:p-6">
      <ResumeHeading id="contact-form-heading" icon="send">Send a message</ResumeHeading>
      <p id="contact-delivery-note" className="mb-5 text-sm leading-relaxed text-copy">Send a message directly from this page. All fields are required.</p>
      <form aria-describedby="contact-delivery-note" aria-busy={sending} onSubmit={sendMessage} onInput={(event) => {
        if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) event.target.setCustomValidity('')
      }}>
        <fieldset disabled={sending} className="grid min-w-0 gap-4 sm:grid-cols-2">
          <legend className="sr-only">Message details</legend>
          {contactFields.map((field) => <label key={field.name} className={`grid min-w-0 gap-1.5 text-sm font-bold ${field.name === 'subject' ? 'sm:col-span-2' : ''}`}>
            {field.label}
            <input name={field.name} type={field.type} autoComplete={field.autoComplete} maxLength={field.maxLength} required className={fieldClass} />
          </label>)}
          <label className="grid min-w-0 gap-1.5 text-sm font-bold sm:col-span-2">
            Message
            <textarea name="message" required rows={5} maxLength={1200} className={`${fieldClass} resize-y`} />
          </label>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button type="submit" disabled={sending} className={`${primaryButton} w-full disabled:cursor-wait disabled:[transform:none] disabled:shadow-none sm:w-auto`}>
              {sending ? <span aria-hidden="true" className="size-[17px] shrink-0 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin" /> : <Icon name="send" size={17} />}
              {sending ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </fieldset>
      </form>
      <div role="status" aria-atomic="true">
        {sending && <span className="sr-only">Sending your message.</span>}
        {status === 'success' && <div className="mt-4 flex items-start gap-3 rounded-xl border border-[var(--accent)] bg-chip p-3.5 shadow-[0_0_24px_var(--glow)] motion-safe:animate-section-enter">
          <span className="mt-0.5 text-tone"><Icon name="check" size={19} /></span>
          <p className="text-sm leading-relaxed font-bold text-tone">Thank you! Your message has been sent successfully. I'll get back to you soon.</p>
        </div>}
      </div>
      <div role="alert" aria-atomic="true">
        {(status === 'error' || status === 'unconfigured') && <div className="mt-4 rounded-xl border border-amber-600 bg-amber-100 p-3.5 text-sm leading-relaxed text-amber-950">
          <p className="font-bold text-amber-950">Unable to send your message. Please try again.</p>
          {status === 'unconfigured' && <p className="mt-1 text-amber-950">Online delivery isn’t configured yet. You can still use the email link above.</p>}
        </div>}
      </div>
    </section>
  </section>
}

function readSection() {
  return sections.find((section) => `#${section.id}` === window.location.hash) ?? sections[0]
}

function App() {
  const [section, setSection] = useState<Section>(readSection)
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)
  const [addedCertificates, setAddedCertificates] = useState<Certificate[]>([])
  const certificateSequence = useRef(0)
  const certificateObjectUrls = useRef(new Set<string>())
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try { return localStorage.getItem('harsh-portfolio-theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
  })
  const sectionHeading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--base').trim())
    try { localStorage.setItem('harsh-portfolio-theme', theme) } catch { /* Theme still works in this session. */ }
  }, [theme])
  useEffect(() => {
    const onHashChange = () => setSection(readSection())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  useEffect(() => {
    const urls = certificateObjectUrls.current
    return () => { urls.forEach((url) => URL.revokeObjectURL(url)); urls.clear() }
  }, [])
  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  function dismissToast() {
    window.clearTimeout(toastTimer.current)
    setToast(null)
  }
  function notify(text: string, icon: IconName = 'check') {
    window.clearTimeout(toastTimer.current)
    setToast({ text, icon })
    toastTimer.current = window.setTimeout(() => setToast(null), 6500)
  }
  const copyEmail = () => { void copyEmailAddress(notify) }

  function addCertificate({ file, ...details }: NewCertificate) {
    const imageUrl = file ? URL.createObjectURL(file) : details.imageUrl
    if (file && imageUrl) certificateObjectUrls.current.add(imageUrl)
    const id = `session-certificate-${++certificateSequence.current}`
    setAddedCertificates((items) => [...items, { ...details, id, imageUrl }])
  }

  function openResume() {
    if (window.location.hash !== '#resume') window.history.pushState(null, '', '#resume')
    setSection(sections[1])
    requestAnimationFrame(() => sectionHeading.current?.focus())
  }
  const number = String(sections.indexOf(section) + 1).padStart(2, '0')
  return <div data-theme={theme} className="min-h-screen bg-base text-ink">
    <Effects />
    <a href="#main-content" onClick={(event) => {
      const main = document.getElementById('main-content')
      if (main) {
        event.preventDefault()
        main.focus()
      }
    }} className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-panel focus:p-3">Skip to content</a>
    <header className="relative border-b border-line/75">
      <div className="mx-auto flex min-h-[76px] max-w-[1336px] items-center justify-between gap-3 px-4 max-[319px]:flex-wrap max-[319px]:gap-2 max-[319px]:px-3 max-[319px]:py-2 sm:px-8 lg:px-12">
        <a id="site-top" href="#about" aria-label="Harsh Jangid portfolio home" className="flex min-h-11 items-center gap-3 rounded-lg">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--accent)] bg-chip text-tone"><Icon name="code" size={20} /></span>
          <span><span className="block text-sm font-extrabold tracking-wide">Harsh Jangid</span><span className={`${pill} text-muted`}>Portfolio</span></span>
        </a>
        <button type="button" aria-label="Light mode" aria-pressed={theme === 'light'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-panel px-3.5 text-sm font-bold whitespace-nowrap ${lift}`}>
          <span className="text-tone"><Icon name={theme === 'dark' ? 'moon' : 'sun'} size={17} /></span>
          {theme === 'dark' ? 'Dark mode' : 'Light mode'}
        </button>
      </div>
    </header>
    <div className="relative mx-auto grid max-w-[1336px] items-start gap-5 px-4 pt-6 sm:px-8 sm:pt-8 lg:grid-cols-[352px_minmax(0,1fr)] lg:gap-6 lg:px-12 lg:pt-10">
      <Profile openResume={openResume} copyEmail={copyEmail} />
      <main id="main-content" tabIndex={-1} className="min-w-0 rounded-[24px] border border-line bg-panel p-3 backdrop-blur-xl sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
          <span className={`hidden items-center gap-2 text-muted xl:flex ${pill}`}><span className="size-1.5 rounded-full bg-[var(--accent-end)]" /> Portfolio</span>
          <nav id="portfolio-nav" aria-label="Portfolio sections" className="flex w-full max-w-full flex-wrap items-center justify-center gap-0.5 rounded-[22px] border border-line bg-inset/90 p-1 shadow-[0_8px_20px_#00000016] backdrop-blur-lg sm:ml-auto sm:w-auto">
            {sections.map((item) => (
              <a key={item.id} href={`#${item.id}`} aria-current={item.id === section.id ? 'page' : undefined} className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-sm font-bold whitespace-nowrap sm:px-3 ${lift} ${item.id === section.id ? 'border-[var(--accent)] bg-[var(--button-fill)] text-[var(--button-ink)]' : 'border-transparent text-secondary hover:bg-chip hover:text-ink'}`}>
                <span className="hidden xl:inline-flex"><Icon name={item.icon} size={15} /></span>{item.label}
              </a>
            ))}
          </nav>
        </div>
        <div key={section.id} className="motion-safe:animate-section-enter">
          {section.id === 'about' && <AboutSection number={number} />}
          {section.id === 'resume' && <ResumeSection number={number} headingRef={sectionHeading} />}
          {section.id === 'skills' && <SkillsSection number={number} />}
          {section.id === 'projects' && <ProjectsSection number={number} />}
          {section.id === 'certifications' && <CertificationsSection number={number} entries={addedCertificates} onAdd={addCertificate} />}
          {section.id === 'contact' && <ContactSection number={number} copyEmail={copyEmail} />}
        </div>
        <div className="mt-5 flex flex-wrap justify-between gap-2 border-t border-line pt-4 text-muted">
          <span className={pill}>Portfolio index</span><span className={pill}>{number} — {sectionTotal}</span>
        </div>
      </main>
    </div>
    <footer className="relative mx-auto mt-8 flex max-w-[1336px] flex-wrap items-center justify-between gap-2 px-4 pb-6 text-sm text-muted sm:px-8 lg:mt-10 lg:px-12">
      <p className="text-muted">© {new Date().getFullYear()} Harsh Jangid</p>
      <p className="flex items-center gap-2 text-muted"><Icon name="pin" size={15} /> Jaipur, India</p>
    </footer>
    <Toast message={toast} dismiss={dismissToast} />
  </div>
}

createRoot(document.getElementById('root')!).render(<App />)
