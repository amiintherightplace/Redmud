# Redmud Coffee website

Static site: HTML, CSS and vanilla JavaScript. No build step, no backend.

## Structure
- index.html, about.html, menu.html, gallery.html, faq.html, contact.html
- css/style.css  colours and layout (edit the variables in :root)
- js/config.js   phone number, menu items, gallery photos
- js/main.js     menu, gallery, mobile nav, WhatsApp form
- images/        your photos and favicon.svg
- robots.txt, sitemap.xml  replace YOUR-DOMAIN with your real domain

## Edit business info
- Phone/WhatsApp: PHONE_INTL in js/config.js, plus the tel: links in the HTML files.
- Menu: MENU in js/config.js.
- Photos: copy files into images/, then set src in GALLERY (js/config.js).
- Address, hours and FAQ text: edit the HTML files directly.
- About story: replace the HTML comment in about.html.

## Deploy
GitHub Pages: push the folder to a repo, then Settings > Pages > Deploy from branch (main, root).
Cloudflare Pages or Netlify: create a project, upload the folder, leave build command empty and output directory as the root.

## External services
Google Fonts (typefaces), Google Maps link, WhatsApp (wa.me) for the inquiry form.
Without a backend, the form cannot store messages; it opens WhatsApp with the text filled in.
