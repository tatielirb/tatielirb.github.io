import type messages from '@messages/pt.json'

type Skills = typeof messages.skills

/** Nomes de tecnologia, iguais nos três idiomas. */
export const hardSkills = ['Vue.js', 'Nuxt', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SASS', 'Tailwind CSS', 'Vuetify', 'Python', 'Node.js', 'REST APIs', 'Git', 'GitHub', 'GitLab', 'Docker', 'AWS', 'Storybook', 'Design Tokens', 'Testing Library', 'Vitest', 'Jest', 'GitHub Actions', 'CI/CD', 'ESLint', 'Prettier']

export const aiTools = ['Claude', 'GitHub Copilot', 'Gemini', 'Kiro (AWS)']

/** Itens traduzidos: o texto fica em messages/*.json. */
export const aiPractices: (keyof Skills['ai'])[] = ['agents', 'skillCreation', 'promptEngineering', 'codeReview']
export const softSkills: (keyof Skills['soft'])[] = ['leadership', 'communication', 'problemSolving', 'criticalThinking', 'ownership', 'collaboration', 'mentoring', 'adaptability', 'continuousLearning', 'strategicThinking', 'productMindset']

export const differentials: (keyof Skills['differentials'])[] = ['frontendArchitecture', 'designSystems', 'componentLibraries', 'accessibilityWcag', 'performanceOptimization', 'codeReview', 'technicalLeadership', 'agileMethodologies', 'cleanCode', 'developerExperience', 'monorepo', 'seo']

export const languages: (keyof Skills['languages'])[] = ['portuguese', 'english', 'spanish']

export const heroStack = ['React', 'Next.js', 'Vue.js', 'Nuxt', 'TypeScript', 'Python', 'API REST', 'AI-Assisted Development']
