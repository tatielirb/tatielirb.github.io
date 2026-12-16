import type messages from '@messages/pt.json'

export type Project = {
  /** Também é a chave do subtítulo em messages/*.json. */
  id: keyof typeof messages.projects.items
  title: string
  company: string
  image: string
  tags: string[]
}

export const projects: Project[] = [
  {
    id: 'portfolio-2026',
    title: 'Tatieli Ramos',
    company: 'Tatieli',
    image: '/projects/portfolio-2026-v2.jpg',
    tags: ['Next.js', 'React', 'TypeScript', 'UX'],
  },
  {
    id: 'csp-omie',
    title: 'Customer Success - Omie',
    company: 'Omie',
    image: '/projects/csp-omie.png',
    tags: ['TypeScript', 'Vue.js', 'Python', 'FastAPI'],
  },
  {
    id: 'ds-omie',
    title: 'Design System Omie',
    company: 'Omie',
    image: '/projects/ds-omie.png',
    tags: ['DS', 'Vue.js', 'TypeScript'],
  },
  {
    id: 'crm-omie',
    title: 'CRM Omie',
    company: 'Omie',
    image: '/projects/crm-omie.png',
    tags: ['Vue.js', 'Python', 'FastAPI'],
  },
  {
    id: 'sharelink',
    title: 'Sharelink',
    company: 'INXP',
    image: '/projects/sharelink.png',
    tags: ['React', 'UX'],
  },
  {
    id: 'tatielirb',
    title: 'Tatieli Ramos',
    company: 'Tatieli',
    image: '/projects/tatielirb.png',
    tags: ['React', 'UX'],
  },
  {
    id: 'atlas-warren',
    title: 'Atlas',
    company: 'Warren',
    image: '/projects/atlas-warren.png',
    tags: ['Vue.js', 'TypeScript', 'BFF', 'REST APIs'],
  },
  {
    id: 'warren',
    title: 'Warren',
    company: 'Warren',
    image: '/projects/warren.png',
    tags: ['Vue.js', 'TypeScript'],
  },
  {
    id: 'warren-login',
    title: 'Warren',
    company: 'Warren',
    image: '/projects/warren-login.png',
    tags: ['Vue.js', 'TypeScript'],
  },
  {
    id: 'seguindo-em-frente-petrobras',
    title: 'Petrobras',
    company: 'HUIA & H3Haus',
    image: '/projects/seguindo-em-frente-petrobras.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'now-w3haus',
    title: 'NOW3',
    company: 'HUIA & H3Haus',
    image: '/projects/now-w3haus.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'samsung-nextinnovation',
    title: 'Samsung',
    company: 'HUIA & H3Haus',
    image: '/projects/sansung-nextinnovation.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'tintas-renner',
    title: 'Tintas Renner',
    company: 'HUIA',
    image: '/projects/tintas-renner.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'samsung-galaxy-a',
    title: 'Samsung',
    company: 'HUIA & H3Haus',
    image: '/projects/sansung-galaxy-a.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'cartoriodeprotestors',
    title: 'Cartórios de Protesto RS',
    company: 'HUIA',
    image: '/projects/cartoriodeprotestors.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'senar',
    title: 'SENAR',
    company: 'HUIA',
    image: '/projects/senar.jpg',
    tags: ['.NET', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'hackathon-petrobras',
    title: 'Petrobras',
    company: 'HUIA & H3Haus',
    image: '/projects/hackathon-petrobras.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'tintas-renner-majestic',
    title: 'Tintas Renner',
    company: 'HUIA',
    image: '/projects/tintas-renner-majestic.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'anittaagenda',
    title: 'ANITTA',
    company: 'Base Digital',
    image: '/projects/anittaagenda.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'musekeria',
    title: 'MUSIKERIA',
    company: 'Base Digital',
    image: '/projects/musekeria.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'favorita-planejado-2015',
    title: 'FAVORITA',
    company: 'Aldeia',
    image: '/projects/favorita_planejado_2015.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'inovacao-2015-fiergs',
    title: 'INOVAÇÃO FIERGS',
    company: 'Aldeia',
    image: '/projects/inovacao_2015_fiergs.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'tecnopuc-10anos',
    title: 'TECNOPUC',
    company: 'Aldeia',
    image: '/projects/tecnopuc_10anos.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'colcci-inverno2015',
    title: 'COLCCI',
    company: 'Aldeia',
    image: '/projects/colcci_inverno2015.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'forum-web-site',
    title: 'Forum',
    company: 'Aldeia',
    image: '/projects/forum-web-site.png',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'colcci-spfw-2015',
    title: 'COLCCI SPFW',
    company: 'Aldeia',
    image: '/projects/colcci_spfw_2015.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'elevato',
    title: 'ELEVATO',
    company: 'Aldeia',
    image: '/projects/elevato.jpg',
    tags: ['WordPress'],
  },
  {
    id: 'power-skinnyjeans-edition',
    title: 'COLCCI',
    company: 'Aldeia',
    image: '/projects/power-skinnyjeans-edition.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'ariaht',
    title: 'ARIA HT',
    company: 'Aldeia',
    image: '/projects/ariaht.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'danielcassin-natalmaisbonito2015',
    title: 'DANIEL CASSIN',
    company: 'Aldeia',
    image: '/projects/danielCassin_natalmaisbonito2015.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'dellanno-best-2015',
    title: 'DELL ANNO BEST',
    company: 'Aldeia',
    image: '/projects/dellanno_best_2015.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'mudamundo',
    title: 'MUDA MUNDO',
    company: 'Aldeia',
    image: '/projects/mudamundo.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'pequenosvalentes-hmd',
    title: 'PEQUENOS VALENTES',
    company: 'Aldeia',
    image: '/projects/pequenosValentes_HMD.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'dona-walk-run-paquetaesportes-2014',
    title: 'DONNA WALK RUN',
    company: 'Aldeia',
    image: '/projects/dona_walk_run_paquetaesportes_2014.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'walkrun-paquetaesportes-2014',
    title: 'WALK RUN',
    company: 'Aldeia',
    image: '/projects/walkrun_paquetaesportes_2014.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'querovergol-paquetaesporte',
    title: '#QUEROVERGOL',
    company: 'Aldeia',
    image: '/projects/queroVerGol_paquetaesporte.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'natalfavorita',
    title: 'MEU NATAL FAVORITO',
    company: 'Aldeia',
    image: '/projects/natalfavorita.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'sommer-sabrinasato',
    title: 'SOMMER',
    company: 'Aldeia',
    image: '/projects/sommer_sabrinasato.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'new-moveis-sorte',
    title: 'NEW MÓVEIS',
    company: 'Aldeia',
    image: '/projects/new_moveis_sorte.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'tartoni',
    title: 'TARTONI',
    company: 'Aldeia',
    image: '/projects/tartoni.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'garmin-paquetaesportes',
    title: 'GARMIN',
    company: 'Aldeia',
    image: '/projects/garmin_paquetaesportes.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'sommer2015',
    title: 'SOMMER',
    company: 'Aldeia',
    image: '/projects/sommer2015.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'minha-favorita',
    title: 'MINHA FAVORITA',
    company: 'Aldeia',
    image: '/projects/minha-favorita.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'educarintercampios',
    title: 'EDUCAR',
    company: 'POP3',
    image: '/projects/educarIntercampios.jpg',
    tags: ['Web', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'glaucciodutra',
    title: 'GLAUCCIO DUTRA',
    company: 'POP3',
    image: '/projects/glaucciodutra.jpg',
    tags: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
]

export type Filter = { id: string; label: string | null; tags: string[] }

export const filters: Filter[] = [
  { id: 'all', label: null, tags: [] },
  { id: 'vue', label: 'Vue.js', tags: ['Vue.js'] },
  { id: 'react', label: 'React / Next.js', tags: ['React', 'Next.js'] },
  { id: 'typescript', label: 'TypeScript', tags: ['TypeScript'] },
  { id: 'python', label: 'Python', tags: ['Python'] },
  { id: 'wordpress', label: 'WordPress', tags: ['WordPress'] },
]

export function filterProjects({ tags }: Filter) {
  if (!tags.length) return projects
  return projects.filter((project) => project.tags.some((tag) => tags.includes(tag)))
}
