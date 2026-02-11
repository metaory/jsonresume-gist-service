export const Section = (title, content) => {
  const section = document.createElement('section')
  section.className = 'section'

  const titleEl = document.createElement('h2')
  titleEl.className = 'section-title'
  titleEl.textContent = title
  section.appendChild(titleEl)

  const contentEl = document.createElement('div')
  contentEl.className = 'section-content'
  
  if (content instanceof HTMLElement) {
    contentEl.appendChild(content)
  } else if (Array.isArray(content)) {
    content.forEach(item => contentEl.appendChild(item))
  }
  
  section.appendChild(contentEl)

  return section
}
