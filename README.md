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
- An Admin Console link opens the authorised administration console at `https://rygate-digital-platform-staging.onrender.com/admin`; access remains protected by platform authentication.
- The public enquiry portal and Admin Console link back to `https://rygatesecurity.co.za/` for straightforward switching between the public website and internal platform.
- Alarm Monitoring & Armed Response sign-up and Standard Alarm Rental Agreement forms link to the supplied Jotform forms on the public website and in the Admin Console.
- The enquiry service catalogue now covers guarding, alarms, electronic security installation/maintenance, risk assessment and technical consultation. Guard deployment details are only shown when guarding-related services are selected.
- The website includes an Eastern Cape / Gqeberha regional section, a selected client-reference wordmark wall, and a Vivid Fire & Security Technology partner reference. Client logo artwork is still required before replacing the text wordmarks with official logos.
- The image-led capability showcase uses Unsplash image delivery and responsive hover/focus states; it introduces no paid image subscription.
- Company profile PDF is available for download.

## Deployment and domain safety
- The intended zero-cost static host is GitHub Pages.
- The custom domain is `rygatesecurity.co.za`; as checked on 6 December 2026, it serves the redesigned Rygate website over HTTPS and the repository contains the matching GitHub Pages `CNAME` file.
- Keep the previous WordPress/cPanel installation and its backup available as a rollback copy. Routine website commits must not modify DNS, cPanel, Plesk or that installation.
- The custom-domain page is publicly reachable, but enquiry and recruitment forms still require a live end-to-end submission test against the Render API before operational sign-off.

## Configuration and operational notes
- API base URL is currently configured in `script.js` as `https://rygate-digital-platform-staging.onrender.com`.
- The Render service is currently on its Free plan. It may sleep when idle; first requests can take longer while it wakes.
- Microsoft Graph outbound email is configured on the platform using the existing `admin1@rygatesecurity.co.za` mailbox. Exchange Application RBAC restricts the sender application to that mailbox; end-to-end delivery still requires confirmation from a genuine workflow notification. In-app notifications remain active independently.
- The hero image and Google Fonts currently load from external providers. They do not require paid subscriptions, but the page is not fully self-contained/offline.
- A POPIA privacy-notice draft is available at `docs/POPIA_PRIVACY_NOTICE_DRAFT.md`; it is internal only and must not be published until legal entity, Information Officer, address, retention, recipients and cross-border processing details are completed and approved.
- Remaining public-site sign-off: confirm WhatsApp number ownership; confirm image/content rights; and test quotation, assessment and recruitment submissions end to end.


## Website content management
- The Management-only Website Content Manager is available in the Admin Console under Configuration for users with the admin:settings permission.
- It edits homepage wording, About copy, Eastern Cape wording, client-name references, Vivid partner details, approved theme presets, hero imagery and the Rygate logo image.
- The website retrieves content from the platform public content API and retains static HTML copy as a fallback if the API is unavailable or cold-starting.
- Uploaded JPG/PNG/WebP images are limited to 2 MB and stored in the platform PostgreSQL database. Content changes are recorded in an audit log.
- The CMS uses structured fields and approved theme presets. It is not a drag-and-drop page builder and does not expose raw HTML/CSS or GitHub credentials.
- Client references remain text wordmarks until approved artwork is supplied. The Website Content Manager supports uploading approved logos and mapping each image URL to its client name; the website then displays the logo with its label.
