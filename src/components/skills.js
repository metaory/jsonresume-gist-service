const renderSkill = (skill) => {
  const div = document.createElement('div')
  div.className = 'skill-item'

  const name = document.createElement('div')
  name.className = 'skill-name'
  name.textContent = skill.name || skill.language
  div.appendChild(name)

  if (skill.level || skill.fluency) {
    const level = document.createElement('div')
    level.className = 'skill-level'
    level.textContent = skill.level || skill.fluency
    div.appendChild(level)
  }

  if (skill.keywords?.length > 0) {
    const keywords = document.createElement('div')
    keywords.className = 'item-keywords'
    skill.keywords.forEach(keyword => {
      const tag = document.createElement('span')
      tag.className = 'tag'
      tag.textContent = keyword
      keywords.appendChild(tag)
    })
    div.appendChild(keywords)
  }

  return div
}

export const Skills = (items) => {
  const grid = document.createElement('div')
  grid.className = 'skills-grid'

  if (!Array.isArray(items)) {
    grid.appendChild(renderSkill(items))
    return grid
  }

  items.forEach(item => {
    grid.appendChild(renderSkill(item))
  })

  return grid
}
