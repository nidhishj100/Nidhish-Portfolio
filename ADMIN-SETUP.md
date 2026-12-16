# Portfolio Admin Setup

The admin interface is available at `/admin/` and uses Decap Turbo with GitHub authentication.

- Repository: `nidhishj100/Nidhish-Portfolio`
- Production branch: `main`
- CMS configuration: `admin/config.yml`
- Editable content: `content/portfolio.json`
- Uploaded media: `uploads/`

The CMS commits edits to `main`. Allow-list the production admin URL in Decap Turbo:
`https://nidhish-cyan.vercel.app/admin/`

All six existing public pages load `content/portfolio.json` through `js/portfolio-cms.js`. If the JSON cannot be loaded, original HTML remains as fallback. Never place credentials or secrets in frontend files.
