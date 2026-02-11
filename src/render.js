import { Basics } from './components/basics.js'
import { Section } from './components/section.js'
import { Work } from './components/work.js'
import { Skills } from './components/skills.js'

const sectionRenderers = {
  work: Work,
  volunteer: Work,
  education: Work,
  projects: Work,
  skills: Skills,
  languages: Skills,
  interests: Skills,
  awards: Work,
  certificates: Work,
  publications: Work,
  references: Work,
}

const getSectionTitle = (key, meta) => {
  const titles = meta?.themeOptions?.sectionTitles || {}
  const defaultTitles = {
    work: 'Work Experience',
    volunteer: 'Volunteer',
    education: 'Education',
    projects: 'Projects',
    skills: 'Skills',
    languages: 'Languages',
    interests: 'Interests',
    awards: 'Awards',
    certificates: 'Certificates',
    publications: 'Publications',
    references: 'References',
  }
  return titles[key] || defaultTitles[key] || key
}

export const render = (resume, container) => {
  container.innerHTML = ''
  container.className = 'resume'

  const basics = Basics(resume.basics)
  container.appendChild(basics)

  Object.entries(sectionRenderers).forEach(([key, renderer]) => {
    const data = resume[key]
    if (!data || (Array.isArray(data) && data.length === 0)) return

    const title = getSectionTitle(key, resume.meta)
    const section = Section(title, renderer(data))
    container.appendChild(section)
  })
}
