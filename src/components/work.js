const formatDate = (dateStr) => {
  if (!dateStr) return 'Present'
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
}

const renderItem = (item) => {
  const div = document.createElement('div')
  div.className = 'item'

  const header = document.createElement('div')
  header.className = 'item-header'

  const leftCol = document.createElement('div')
  
  const title = document.createElement('div')
  title.className = 'item-title'
  title.textContent = item.name || item.title || item.institution || item.organization || 'Untitled'
  leftCol.appendChild(title)

  if (item.position || item.area || item.studyType) {
    const subtitle = document.createElement('div')
    subtitle.className = 'item-subtitle'
    subtitle.textContent = item.position || `${item.studyType || ''} ${item.area || ''}`.trim()
    leftCol.appendChild(subtitle)
  }

  header.appendChild(leftCol)

  if (item.startDate || item.endDate || item.date) {
    const dates = document.createElement('div')
    dates.className = 'item-dates'
    const displayDate = item.date || `${formatDate(item.startDate)} - ${formatDate(item.endDate)}`
    dates.textContent = displayDate
    header.appendChild(dates)
  }

  div.appendChild(header)

  if (item.summary) {
    const summary = document.createElement('div')
    summary.className = 'item-summary'
    summary.innerHTML = item.summary
    div.appendChild(summary)
  }

  if (item.description) {
    const description = document.createElement('div')
    description.className = 'item-summary'
    description.innerHTML = item.description
    div.appendChild(description)
  }

  if (item.reference) {
    const reference = document.createElement('div')
    reference.className = 'item-summary'
    reference.innerHTML = item.reference
    div.appendChild(reference)
  }

  if (item.highlights?.length > 0) {
    const highlights = document.createElement('ul')
    highlights.className = 'item-highlights'
    item.highlights.forEach(highlight => {
      const li = document.createElement('li')
      li.textContent = highlight
      highlights.appendChild(li)
    })
    div.appendChild(highlights)
  }

  if (item.courses?.length > 0) {
    const courses = document.createElement('ul')
    courses.className = 'item-highlights'
    item.courses.forEach(course => {
      const li = document.createElement('li')
      li.textContent = course
      courses.appendChild(li)
    })
    div.appendChild(courses)
  }

  if (item.keywords?.length > 0 || item.roles?.length > 0) {
    const keywords = document.createElement('div')
    keywords.className = 'item-keywords'
    const tags = item.keywords || item.roles || []
    tags.forEach(keyword => {
      const tag = document.createElement('span')
      tag.className = 'tag'
      tag.textContent = keyword
      keywords.appendChild(tag)
    })
    div.appendChild(keywords)
  }

  return div
}

export const Work = (items) => {
  const container = document.createElement('div')
  
  if (!Array.isArray(items)) {
    container.appendChild(renderItem(items))
    return container
  }

  items.forEach(item => {
    container.appendChild(renderItem(item))
  })

  return container
}
