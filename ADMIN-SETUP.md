# Portfolio Admin Setup

The admin interface is served from `/admin/` and uses Decap CMS with the `turbo-github` backend.

## One-time setup

1. Create a Decap Turbo account at https://app.decapcms.com/ and sign in with the GitHub account that owns `nidhishj100/Nidhish-Portfolio`.
2. Connect GitHub by installing the Decap Turbo GitHub App and grant access only to `Nidhish-Portfolio`.
3. Create a site for repository `nidhishj100/Nidhish-Portfolio`, branch `feature/admin-dashboard`, config path `admin/config.yml`, and admin URL `https://nidhish-cyan.vercel.app/admin/`.
4. Copy the Site ID from the site Overview page.
5. Replace `YOUR_DECAP_TURBO_SITE_ID` in `admin/config.yml` with that Site ID.
6. Deploy the branch to Vercel for testing. After merging to `main`, update the backend branch in `admin/config.yml` to `main`.

## Content and uploads

The editor stores editable content in `content/portfolio.json`. Uploaded media is stored in `uploads/` and served from `/uploads/`.

Do not put GitHub passwords, personal access tokens, OAuth client secrets, or other credentials in frontend files.

## Integration status

The admin UI and editable content schema are prepared. The existing static pages still need to be connected to `content/portfolio.json` before CMS edits automatically appear on all public pages. Treat the CMS as not live until that frontend integration and authentication setup are complete and tested.
