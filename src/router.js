const routes = [
  { pattern: /^\/jsonresume-gist-service\/gist\/([^\/]+)$/, handler: 'gist' },
  { pattern: /^\/jsonresume-gist-service\/json\/([^\/]+)$/, handler: 'json' },
  { pattern: /^\/jsonresume-gist-service\/?$/, handler: 'home' }
]

const matchRoute = (path) => {
  for (const route of routes) {
    const match = path.match(route.pattern)
    if (match) return { handler: route.handler, params: match.slice(1) }
  }
  return null
}

export const init = (handlers) => {
  const handleRoute = async () => {
    const path = window.location.pathname
    const match = matchRoute(path)
    
    if (!match) return handlers.notFound?.()
    
    const handler = handlers[match.handler]
    if (!handler) return handlers.notFound?.()
    
    await handler(...match.params)
  }

  window.addEventListener('popstate', handleRoute)
  
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="/"]')
    if (!link) return
    
    e.preventDefault()
    window.history.pushState({}, '', link.href)
    handleRoute()
  })

  handleRoute()
}

export const navigate = (path) => {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}
