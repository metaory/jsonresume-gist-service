export const Basics = (data) => {
  if (!data) return document.createElement('div')

  const section = document.createElement('section')
  section.className = 'basics'

  const nameEl = document.createElement('h1')
  nameEl.className = 'basics-name'
  nameEl.textContent = data.name || 'Unnamed'
  section.appendChild(nameEl)

  if (data.label) {
    const labelEl = document.createElement('div')
    labelEl.className = 'basics-label'
    labelEl.innerHTML = data.label
    section.appendChild(labelEl)
  }

  if (data.summary) {
    const summaryEl = document.createElement('div')
    summaryEl.className = 'basics-summary'
    summaryEl.innerHTML = data.summary
    section.appendChild(summaryEl)
  }

  const contacts = [
    data.email && { label: data.email, href: `mailto:${data.email}` },
    data.phone && { label: data.phone, href: `tel:${data.phone}` },
    data.url && { label: data.url, href: data.url },
    data.location?.city && { label: `${data.location.city}${data.location.region ? `, ${data.location.region}` : ''}` },
  ].filter(Boolean)

  if (contacts.length > 0) {
    const contactsEl = document.createElement('div')
    contactsEl.className = 'basics-contacts'
    
    contacts.forEach(contact => {
      const contactEl = document.createElement(contact.href ? 'a' : 'span')
      contactEl.className = 'basics-contact'
      contactEl.textContent = contact.label
      if (contact.href) contactEl.href = contact.href
      contactsEl.appendChild(contactEl)
    })
    
    section.appendChild(contactsEl)
  }

  if (data.profiles?.length > 0) {
    const profilesEl = document.createElement('div')
    profilesEl.className = 'basics-profiles'
    
    data.profiles.forEach(profile => {
      const profileEl = document.createElement('a')
      profileEl.className = 'basics-profile'
      profileEl.href = profile.url
      profileEl.textContent = profile.network
      profileEl.target = '_blank'
      profileEl.rel = 'noopener noreferrer'
      profilesEl.appendChild(profileEl)
    })
    
    section.appendChild(profilesEl)
  }

  return section
}
