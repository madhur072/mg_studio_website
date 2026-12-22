# MG Studio Website

A responsive, one-page agency website built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page structure and content
- `style.css` — responsive black-and-white visual design
- `script.js` — mobile navigation and WhatsApp enquiry form
- `about.html`, `contact.html`, `terms.html` — linked business and legal pages
- `robots.txt`, `sitemap.xml`, `llms.txt`, `index.md` — agent discovery files
- `.well-known/mcp/server-card.json` — SEP-1649 MCP server card
- `netlify.toml`, `netlify/` — markdown negotiation and MCP endpoint configuration

## Enquiries and publishing

The form opens WhatsApp with an encoded draft. Replace the placeholder WhatsApp number in `script.js` before publishing. The email fallback opens a prefilled message to `madhur0723@gmail.com`. No server endpoint is currently configured, so leads are delivered only after the visitor sends the WhatsApp message or sends the email.

Before publishing, set a canonical URL and matching `og:url` in `index.html`, confirm the Open Graph title and description, add the production favicon, and verify HTTPS/SSL on the chosen host. These production details depend on the final domain and hosting setup.

## Before publishing
1. Open `script.js` and replace `91XXXXXXXXXX` with your WhatsApp number (country code + number, digits only).
2. In `index.html`, replace `hello@mgstudio.digital` with your real business email if that address is not active.
3. Confirm package prices, inclusions, delivery timelines and any additional charges before publishing.
4. The portfolio items are illustrative concepts. Keep them labelled as concepts until they are genuine client projects.
5. Add your own logo file if desired; the current MG monogram is text-based.

## Preview
Open `index.html` in a browser. No build tools are required.

## Hosting

The site is configured for Netlify. The repository root is the publish directory, and `netlify.toml` configures the `/mcp` function endpoint and Accept-based Markdown negotiation. Connect the repository to Netlify and assign `mgstudio.digital` as the primary domain.
