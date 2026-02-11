# JSON Resume Gist Service

A fully static, client-side JSON Resume renderer with support for local files and GitHub Gists.

## Features

- 🚀 Fully static SPA with client-side routing
- 📦 Zero dependencies (vanilla JS only)
- 🎨 Dynamic theming with HSL color system
- 📱 Responsive design
- 🔗 Load resumes from local JSON files or GitHub Gists
- ⚡ Built with Vite


## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

### 1. Loading from Local JSON Files

**How it works:** Resume files are served directly from the `public/json/` directory.

**Steps:**
1. Place your JSON resume file in `public/json/` (e.g., `myresume.json`)
2. Access via: `http://localhost:5173/jsonresume-gist-service/json/myresume`

**Examples (from `public/json/`):**
- `/jsonresume-gist-service/json/basic` → `basic.json`
- `/jsonresume-gist-service/json/complete` → `complete.json`

**Note:** No `.json` extension in the URL.

### 2. Loading from GitHub Gists (Public or Secret)

**How it works:** Fetches resume data from GitHub's Gist API using only the gist ID.

**Steps:**
1. Create a gist at https://gist.github.com (public or secret, both work)
2. Name your file `resume.json` (or any `.json` file as fallback)
3. Copy the gist ID from the URL (e.g., `edc7eed02fa5124c49ef3a2c34f2810d`)
4. Access via: `http://localhost:5173/jsonresume-gist-service/gist/{gist_id}`

**Examples (working gists):**
| Type   | Gist ID   | Service URL |
|--------|-----------|-------------|
| Public | `bcde3f7a6ec4dd41322ccfb3571ef00c` | `/jsonresume-gist-service/gist/bcde3f7a6ec4dd41322ccfb3571ef00c` |
| Secret | `edc7eed02fa5124c49ef3a2c34f2810d` | `/jsonresume-gist-service/gist/edc7eed02fa5124c49ef3a2c34f2810d` |

**Public vs Secret Gists:**
- **Public gists:** Listed on your profile, searchable, accessible by anyone
- **Secret gists:** Unlisted, not searchable, but accessible to anyone with the gist ID
- Both work without authentication - just need the gist ID

**Note:** Secret gists are perfect for resumes you want to share selectively via direct link without listing them publicly on your GitHub profile.

## Theme Customization

Add a `meta.themeOptions` object to your resume JSON:

```json
{
  "meta": {
    "themeOptions": {
      "hue": 240,
      "sat": 60,
      "dark": true,
      "sectionTitles": {
        "work": "Work Experience",
        "skills": "Technical Skills"
      }
    }
  }
}
```

## GitHub Pages

1. **Settings → Pages → Build and deployment:** Source = **GitHub Actions**
2. Push to `master` (or run the workflow manually). The `pages` workflow builds and deploys `dist/`
3. Live base URL: `https://<owner>.github.io/jsonresume-gist-service/`
   - Local examples: `.../json/basic`, `.../json/complete`
   - Gist: `.../gist/<gist_id>`

## JSON Resume Schema

Follows the official JSON Resume schema:
- https://jsonresume.org/schema
- https://raw.githubusercontent.com/jsonresume/resume-schema/master/schema.json


## License
[MIT](LICENSE)