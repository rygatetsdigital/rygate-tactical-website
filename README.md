# Rygate Tactical Solutions — Public Website

Static, responsive website for Rygate Tactical Solutions. The site is intended for zero-cost hosting on GitHub Pages and uses the existing Rygate Digital Platform API for public enquiry and recruitment submissions.

## Files
- `index.html` — public website, image-led capability showcase, quotation/risk-assessment enquiry form, careers application form and company profile link
- `styles.css` — responsive styles and Rygate brand palette
- `script.js` — public API submission, vacancy lookup and form handling
- `assets/rygate-logo.jpg` — supplied Rygate logo
- `assets/rygate-company-profile-2026.pdf` — supplied company profile

## Connected functionality
- Quotation and security-assessment requests submit to `/api/enquiries` on the existing Render platform and display the generated enquiry reference.
- Careers applicants can submit a PDF CV (maximum 4 MB) to `/api/recruitment/applications`. Open vacancies are loaded from `/api/recruitment/vacancies`.
- The public platform applies origin checks, request validation, rate limits and server-side file signature/size validation.
- WhatsApp click-to-chat, telephone and email links are provided.
- A Staff Portal link opens the authorised staff console at `https://rygate-digital-platform-staging.onrender.com/admin`; access remains protected by platform authentication.
- The public enquiry portal and staff console link back to `https://rygatesecurity.co.za/` for straightforward switching between the public website and internal platform.
- The image-led capability showcase uses Unsplash image delivery and responsive hover/focus states; it introduces no paid image subscription.
- Company profile PDF is available for download.

## Deployment and domain safety
- The intended zero-cost static host is GitHub Pages.
- The custom domain is `rygatesecurity.co.za`; the existing WordPress/cPanel website remains the live site until a complete replacement has been verified and a rollback/backup plan is ready.
- Do not change DNS, cPanel, Plesk or the existing WordPress installation as part of routine website commits.
- Before public cutover, verify the GitHub Pages deployment URL, custom-domain mapping, HTTPS, API CORS allowlist and live form submissions end to end.

## Configuration and operational notes
- API base URL is currently configured in `script.js` as `https://rygate-digital-platform-staging.onrender.com`.
- The Render service is currently on its Free plan. It may sleep when idle; first requests can take longer while it wakes.
- Outbound email dispatch is not yet configured. Enquiries and recruitment applications are stored in the platform; in-app notifications are generated for permitted departments.
- The hero image and Google Fonts currently load from external providers. They do not require paid subscriptions, but the page is not fully self-contained/offline.
- Review company contact details, POPIA/privacy notice, WhatsApp number ownership and content/image rights before public cutover.
