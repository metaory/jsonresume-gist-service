import { init as initRouter } from './router.js'
import { loadLocalJSON, loadGist } from './loader.js'
import { applyTheme } from './theme.js'
import { render } from './render.js'
import './styles/main.css'

const app = document.getElementById('app')

const showLoading = () => {
  app.innerHTML = '<div class="loading">Loading resume...</div>'
}

const showError = (message) => {
  app.innerHTML = `<div class="error">
    <h2>Error</h2>
    <p>${message}</p>
    <a href="/jsonresume-gist-service/">Go Home</a>
  </div>`
}

const showHome = () => {
  app.innerHTML = `<div class="home">
    <h1>JSON Resume Service</h1>
    <div class="links">
      <h2>Local Resumes</h2>
      <ul>
        <li><a href="/jsonresume-gist-service/json/basic">Basic Resume</a></li>
        <li><a href="/jsonresume-gist-service/json/complete">Complete Resume</a></li>
        <li><a href="/jsonresume-gist-service/json/private">Private Resume</a></li>
      </ul>
      <h2>Load from Gist</h2>
      <p>URL format: <code>/jsonresume-gist-service/gist/{gist_id}</code></p>
      <p>Example: <a href="/jsonresume-gist-service/gist/edc7eed02fa5124c49ef3a2c34f2810d">Demo Gist</a></p>
    </div>
  </div>`
}

const handleJSON = async (filename) => {
  showLoading()
  const resume = await loadLocalJSON(filename)
  if (!resume) return showError('Resume not found')
  if (!resume.basics) return showError('Invalid resume format')
  applyTheme(resume.meta?.themeOptions)
  render(resume, app)
}

const handleGist = async (gistId) => {
  showLoading()
  const resume = await loadGist(gistId)
  if (!resume) return showError('Gist not found')
  if (!resume.basics) return showError('Invalid resume format')
  applyTheme(resume.meta?.themeOptions)
  render(resume, app)
}

initRouter({
  home: showHome,
  json: handleJSON,
  gist: handleGist,
  notFound: () => showError('Page not found')
})
