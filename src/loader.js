export const loadLocalJSON = async (filename) => {
  const cleanFilename = filename.replace(/\.json$/, '')
  const res = await fetch(`/jsonresume-gist-service/json/${cleanFilename}.json`)
  if (!res.ok) throw new Error(`JSON not found: ${cleanFilename}`)
  return res.json()
}

export const loadGist = async (gistId) => {
  const res = await fetch(`https://api.github.com/gists/${gistId}`)
  if (!res.ok) throw new Error(`Gist not found: ${gistId}`)
  
  const gist = await res.json()
  const file = gist.files['resume.json'] || Object.values(gist.files)[0]
  
  if (!file) throw new Error('No resume file found in gist')
  
  return JSON.parse(file.content)
}
