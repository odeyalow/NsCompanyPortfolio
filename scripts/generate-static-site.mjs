// Builds the static portfolio into static-html/ (no dependencies: `node scripts/generate-static-site.mjs`).
// Texts and projects live in portfolio-content.mjs, the stylesheet in portfolio-styles.mjs.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import { SITE_URL, contacts, dictionary, localeMeta, locales, projects } from "./portfolio-content.mjs";
import { stylesheet } from "./portfolio-styles.mjs";

// Cloudflare caches static files at the edge for hours: a content hash in the URL makes every stylesheet change reach visitors at once.
const CSS_FILE = `styles.css?v=${crypto.createHash("sha256").update(stylesheet.trimStart()).digest("hex").slice(0, 10)}`;

const rootDir = path.resolve(process.cwd());
const outputDir = path.join(rootDir, "static-html");
const assetsDir = path.join(outputDir, "assets");

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500&family=Onest:wght@400..700&display=swap";

const featured = projects.find((project) => project.featured);
const others = projects.filter((project) => project !== featured);

// ---------------------------------------------------------------- helpers

// Russian/Kazakh typography: short words stick to the next one, no line break before a dash or inside numbers.
function typo(value) {
  return String(value)
    .replace(/(?<=^|[\s(\u00ab"])([\p{L}]{1,2})\s+(?=\S)/gu, "$1\u00a0")
    .replace(/\s+\u2014/g, "\u00a0\u2014")
    .replace(/(\d)\s+(?=[\d\p{L}])/gu, "$1\u00a0");
}

function escapeHtml(value) {
  return typo(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const pad = (n) => String(n).padStart(2, "0");

const ICONS = {
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'
};

function icon(name, extraClass = "") {
  return `<svg class="i ${extraClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
}

// The NS Shop mark, as used on shop.ns-company.kz.
function nsShopMark(id) {
  return `<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs><rect width="36" height="36" rx="10" fill="url(#${id})"/><path d="M14 7v3M22 7v3M14 26v3M22 26v3M7 14h3M7 22h3M26 14h3M26 22h3" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/><rect x="10.5" y="10.5" width="15" height="15" rx="3.5" fill="none" stroke="#fff" stroke-width="2.2"/><rect x="15" y="15" width="6" height="6" rx="1.5" fill="#fff"/></svg>`;
}

let markCounter = 0;

function coverArt(project, locale, assets) {
  if (project.mark === "ns-shop") return nsShopMark(`nsm-${++markCounter}`);
  if (project.logo) {
    const { file, width, height } = project.logo;
    return `<img src="${assets}/${file}" width="${width}" height="${height}" alt="" loading="lazy" decoding="async">`;
  }
  return `<span class="cover__word" aria-hidden="true">${escapeHtml(project.title[locale])}</span>`;
}

function cover(project, locale, assets) {
  return `<div class="cover" style="--tint:${project.tint};--ink-accent:${project.ink}">${coverArt(project, locale, assets)}</div>`;
}

function screenshot(project, screen, locale, assets, { lazy = true } = {}) {
  return `<div class="shot">
            <div class="shot__bar" aria-hidden="true"><span></span><span></span><span></span><div class="shot__url">${escapeHtml(project.siteLabel)}</div></div>
            <img src="${assets}/${screen.file}" width="${screen.width}" height="${screen.height}" alt="${escapeHtml(screen.alt[locale])}"${lazy ? ' loading="lazy"' : ""} decoding="async">
          </div>`;
}

function externalLink(project, locale, label, className) {
  const t = dictionary[locale];
  return `<a class="${className}" href="${escapeHtml(project.siteUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ${icon("arrowUpRight", "i--out")}<span class="visually-hidden"> ${escapeHtml(t.project.newTab)}</span></a>`;
}

function card(project, locale, { projectHref, assets }) {
  const t = dictionary[locale];
  return `
        <a class="card" href="${projectHref(project)}">
          ${cover(project, locale, assets)}
          <div class="card__body">
            <div class="card__meta"><span>${escapeHtml(project.category[locale])}</span><span>${escapeHtml(project.year)}</span></div>
            <h3 class="card__title">${escapeHtml(project.title[locale])}</h3>
            <p class="card__summary">${escapeHtml(project.summary[locale])}</p>
            <div class="tags">${project.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
          </div>
          <div class="card__more"><span>${escapeHtml(t.project.more)}</span>${icon("arrowRight")}</div>
        </a>`;
}

// ---------------------------------------------------------------- layout

function pageUrl(locale, slug) {
  return slug ? `${SITE_URL}/${locale}/projects/${slug}/` : `${SITE_URL}/${locale}/`;
}

function renderHead({ locale, title, description, slug, depth, image }) {
  const meta = localeMeta[locale];
  const css = `${depth}${CSS_FILE}`;
  const alternates = locales
    .map((l) => `<link rel="alternate" hreflang="${localeMeta[l].lang}" href="${pageUrl(l, slug)}">`)
    .join("\n    ");
  return `<meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="theme-color" content="#f8fafc">
    <link rel="canonical" href="${pageUrl(locale, slug)}">
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${pageUrl("ru", slug)}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="NS Company">
    <meta property="og:locale" content="${meta.og}">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${pageUrl(locale, slug)}">
    <meta property="og:image" content="${SITE_URL}/assets/${image}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="${FONTS_URL}">
    <link rel="stylesheet" href="${css}">`;
}

function renderHeader(locale, { home, slug }) {
  const t = dictionary[locale];
  const toHome = home ? "" : "../../";
  const langHref = (l) => (home ? `../${l}/` : `../../../${l}/projects/${slug}/`);
  const langs = locales
    .map((l) => {
      const current = l === locale ? ' aria-current="true"' : "";
      return `<a href="${langHref(l)}" hreflang="${localeMeta[l].lang}" lang="${localeMeta[l].lang}"${current} aria-label="${escapeHtml(localeMeta[l].name)}">${localeMeta[l].short}</a>`;
    })
    .join("");

  return `
    <a class="skip-link" href="#main">${escapeHtml(t.skip)}</a>
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="brand" href="${home ? "./" : "../../"}"><span class="brand__dot" aria-hidden="true"></span>${escapeHtml(t.brand)}</a>
        <nav class="site-nav" aria-label="${escapeHtml(t.nav.main)}">
          <a href="${toHome}#projects">${escapeHtml(t.nav.projects)}</a>
          <a href="${toHome}#approach">${escapeHtml(t.nav.approach)}</a>
          <a href="${toHome}#contact">${escapeHtml(t.nav.contact)}</a>
        </nav>
        <div class="header-actions">
          <nav class="lang" aria-label="${escapeHtml(t.nav.languages)}">${langs}</nav>
          <a class="btn btn--primary btn--sm header-cta" href="${toHome}#contact">${escapeHtml(t.nav.cta)}</a>
        </div>
      </div>
    </header>`;
}

function renderContact(locale, { id }) {
  const t = dictionary[locale];
  return `
      <section class="section section--flush-top section--last"${id ? ` id="${id}"` : ""} aria-labelledby="contact-title">
        <div class="container">
          <div class="contact on-dark reveal">
            <div>
              <span class="eyebrow">${escapeHtml(t.contact.eyebrow)}</span>
              <h2 class="contact__title" id="contact-title">${escapeHtml(t.contact.title)}</h2>
              <p class="contact__lead">${escapeHtml(t.contact.lead)}</p>
              <div class="actions">
                <a class="btn btn--light" href="mailto:${contacts.email}">${icon("mail")} ${escapeHtml(t.contact.write)}</a>
              </div>
            </div>
            <dl class="contact-list">
              <div class="contact-item"><dt>${escapeHtml(t.contact.phoneLabel)}</dt><dd><a href="${contacts.phoneHref}">${escapeHtml(contacts.phone)}</a></dd></div>
              <div class="contact-item"><dt>${escapeHtml(t.contact.emailLabel)}</dt><dd><a href="mailto:${contacts.email}">${escapeHtml(contacts.email)}</a></dd></div>
              <div class="contact-item"><dt>${escapeHtml(t.contact.addressLabel)}</dt><dd>${escapeHtml(t.contact.address)}</dd></div>
            </dl>
          </div>
        </div>
      </section>`;
}

function renderFooter(locale) {
  const t = dictionary[locale];
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="site-footer__inner">
          <span>© 2026 NS Company</span>
          <a href="#top">${icon("arrowUp")} ${escapeHtml(t.footer.top)}</a>
        </div>
      </div>
    </footer>`;
}

function renderLayout({ locale, title, description, slug = "", body, image }) {
  const home = !slug;
  const depth = home ? "../" : "../../../";
  return `<!doctype html>
<html lang="${localeMeta[locale].lang}">
  <head>
    ${renderHead({ locale, title, description, slug, depth, image })}
  </head>
  <body id="top">
    ${renderHeader(locale, { home, slug })}
    <main id="main">${body}
    </main>
    ${renderFooter(locale)}
  </body>
</html>
`;
}

// ---------------------------------------------------------------- pages

function renderHomePage(locale) {
  const t = dictionary[locale];
  const assets = "../assets";
  const projectHref = (project) => `./projects/${project.slug}/`;

  const index = projects
    .map(
      (project, i) => `
                <li>
                  <a href="${projectHref(project)}">
                    <span class="num">${pad(i + 1)}</span>
                    <span>
                      <span class="name">${escapeHtml(project.title[locale])}${project.featured ? ` <span class="chip chip--new">${escapeHtml(t.flagship.isNew)}</span>` : ""}</span>
                      <span class="cat">${escapeHtml(project.category[locale])}</span>
                    </span>
                    ${icon("arrowRight")}
                  </a>
                </li>`
    )
    .join("");

  const flagship = featured
    ? `
      <section class="section section--flush-top" aria-labelledby="flagship-title">
        <div class="container">
          <article class="flagship on-dark">
            <div class="flagship__grid">
              <div>
                <span class="eyebrow">${escapeHtml(t.flagship.eyebrow)}</span>
                <div class="flagship__brand">
                  ${nsShopMark("nsm-flagship")}
                  <h2 class="flagship__title" id="flagship-title">${escapeHtml(featured.title[locale])}</h2>
                </div>
                <div class="flagship__meta">
                  <span class="chip chip--new">${escapeHtml(t.flagship.isNew)}</span>
                  <span class="chip chip--dark">${escapeHtml(featured.category[locale])}</span>
                  <span class="chip chip--dark">${escapeHtml(featured.year)}</span>
                </div>
                <p class="flagship__summary">${escapeHtml(featured.summary[locale])}</p>
                <ul class="checklist">
                  ${featured.highlights[locale].map((item) => `<li>${icon("check")}<span>${escapeHtml(item)}</span></li>`).join("\n                  ")}
                </ul>
                <div class="actions">
                  <a class="btn btn--light" href="${projectHref(featured)}">${escapeHtml(t.flagship.caseStudy)} ${icon("arrowRight", "i--move")}</a>
                  ${externalLink(featured, locale, t.flagship.visit, "btn btn--outline-light")}
                </div>
              </div>
              ${screenshot(featured, featured.screens[0], locale, assets, { lazy: false })}
            </div>
            <dl class="stats">
              ${featured.facts[locale].map(([label, value]) => `<div class="stat"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("\n              ")}
            </dl>
          </article>
        </div>
      </section>`
    : "";

  const body = `
      <section class="hero" aria-labelledby="hero-title">
        <div class="container hero__grid">
          <div>
            <span class="eyebrow">${escapeHtml(t.hero.eyebrow)}</span>
            <h1 class="hero__title" id="hero-title">${escapeHtml(t.hero.title)}</h1>
            <p class="hero__lead">${escapeHtml(t.hero.lead)}</p>
            <div class="actions">
              <a class="btn btn--primary" href="#projects">${escapeHtml(t.hero.primary)} ${icon("arrowRight", "i--move")}</a>
              <a class="btn btn--ghost" href="#contact">${escapeHtml(t.hero.secondary)}</a>
            </div>
          </div>
          <nav class="index-card" aria-label="${escapeHtml(t.hero.indexTitle)}">
            <div class="index-card__head">
              <span class="index-card__title">${escapeHtml(t.hero.indexTitle)}</span>
              <span class="index-card__count">${escapeHtml(t.hero.count(projects.length))}</span>
            </div>
            <ol class="index-list">${index}
            </ol>
          </nav>
        </div>
      </section>
${flagship}
      <section class="section section--flush-top" id="projects" aria-labelledby="projects-title">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">${escapeHtml(t.projects.eyebrow)}</span>
              <h2 class="section-title" id="projects-title">${escapeHtml(t.projects.title)}</h2>
            </div>
            <p class="section-lead">${escapeHtml(t.projects.lead)}</p>
          </div>
          <div class="cards reveal">${others.map((project) => card(project, locale, { projectHref, assets })).join("")}
          </div>
        </div>
      </section>

      <section class="section section--flush-top" id="approach" aria-labelledby="approach-title">
        <div class="container approach reveal">
          <div>
            <span class="eyebrow">${escapeHtml(t.approach.eyebrow)}</span>
            <h2 class="section-title" id="approach-title">${escapeHtml(t.approach.title)}</h2>
            <p class="section-lead">${escapeHtml(t.approach.lead)}</p>
          </div>
          <ol class="steps">
            ${t.approach.steps
              .map(([title, text], i) => `<li><span class="num">${pad(i + 1)}</span><div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></div></li>`)
              .join("\n            ")}
          </ol>
        </div>
      </section>
${renderContact(locale, { id: "contact" })}`;

  return renderLayout({
    locale,
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    body,
    image: featured ? featured.screens[0].file : "ns_shop_home.jpg"
  });
}

function renderProjectPage(locale, project) {
  const t = dictionary[locale];
  const assets = "../../../assets";
  const projectHref = (item) => `../${item.slug}/`;

  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  const media = project.screens
    ? screenshot(project, project.screens[0], locale, assets, { lazy: false })
    : cover(project, locale, assets);

  const gallery =
    project.screens && project.screens.length > 1
      ? `
          <div class="case-section">
            <h2>${escapeHtml(t.project.screens)}</h2>
            <div class="gallery">
              ${project.screens
                .slice(1)
                .map(
                  (screen) => `<figure>
              ${screenshot(project, screen, locale, assets)}
              <figcaption>${escapeHtml(screen.caption[locale])}</figcaption>
            </figure>`
                )
                .join("\n            ")}
            </div>
          </div>`
      : "";

  const body = `
      <div class="container">
        <nav class="crumbs" aria-label="${escapeHtml(t.project.breadcrumb)}">
          <a href="../../#projects">${icon("arrowLeft")} ${escapeHtml(t.project.breadcrumb)}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${escapeHtml(project.title[locale])}</span>
        </nav>
      </div>

      <section class="case-hero" aria-labelledby="case-title">
        <div class="container case-hero__grid">
          <div>
            <span class="eyebrow">${escapeHtml(project.category[locale])} · ${escapeHtml(project.year)}</span>
            <h1 class="case-title" id="case-title">${escapeHtml(project.title[locale])}</h1>
            <p class="case-lead">${escapeHtml(project.description[locale])}</p>
          </div>
          <div class="case-aside">
            <div class="tags">${project.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
            ${externalLink(project, locale, t.project.visit, "btn btn--primary")}
            <span class="case-aside__site">${escapeHtml(project.siteLabel)}</span>
          </div>
        </div>
      </section>

      <section class="section section--flush-top" aria-label="${escapeHtml(t.project.facts)}">
        <div class="container">
          <div class="case-media">${media}</div>
          <h2 class="visually-hidden">${escapeHtml(t.project.facts)}</h2>
          <dl class="facts">
            ${project.facts[locale].map(([label, value]) => `<div class="fact"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("\n            ")}
          </dl>
          <div class="case-body">
            ${project.sections[locale]
              .map(([title, text]) => `<div class="case-section reveal"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p></div>`)
              .join("\n            ")}${gallery}
          </div>
        </div>
      </section>

      <section class="section section--flush-top" aria-labelledby="related-title">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">${escapeHtml(t.project.breadcrumb)}</span>
              <h2 class="section-title" id="related-title">${escapeHtml(t.project.related)}</h2>
            </div>
          </div>
          <div class="cards reveal">${related.map((item) => card(item, locale, { projectHref, assets })).join("")}
          </div>
        </div>
      </section>
${renderContact(locale, {})}`;

  return renderLayout({
    locale,
    title: `${project.title[locale]} — ${project.category[locale]} | NS Company`,
    description: project.summary[locale],
    slug: project.slug,
    body,
    image: project.screens ? project.screens[0].file : featured.screens[0].file
  });
}

function renderRootIndex() {
  return `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="refresh" content="0; url=./ru/">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>NS Company</title>
    <link rel="canonical" href="${SITE_URL}/ru/">
  </head>
  <body>
    <p><a href="./ru/">NS Company</a></p>
  </body>
</html>
`;
}

// Served by nginx for unknown paths with <base href="/"> injected, so links here are root-relative.
function renderNotFound() {
  const t = dictionary.ru;
  return `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>${escapeHtml(t.meta.notFoundTitle)} — NS Company</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="${FONTS_URL}">
    <link rel="stylesheet" href="./${CSS_FILE}">
  </head>
  <body>
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="brand" href="./ru/"><span class="brand__dot" aria-hidden="true"></span>NS Company</a>
      </div>
    </header>
    <main class="not-found">
      <div class="container">
        <div class="not-found__code">404</div>
        <h1>${escapeHtml(t.meta.notFoundTitle)}</h1>
        <p>${escapeHtml(t.meta.notFoundText)}</p>
        <div class="actions">
          ${locales.map((l) => `<a class="btn ${l === "ru" ? "btn--primary" : "btn--ghost"}" href="./${l}/" lang="${localeMeta[l].lang}">${localeMeta[l].name}</a>`).join("\n          ")}
        </div>
      </div>
    </main>
  </body>
</html>
`;
}

function renderSitemap() {
  const urls = [];
  for (const locale of locales) {
    urls.push(pageUrl(locale));
    for (const project of projects) urls.push(pageUrl(locale, project.slug));
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;
}

// ---------------------------------------------------------------- build

function writeFile(targetPath, content) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, content, "utf8");
}

function copyAssets() {
  fs.mkdirSync(assetsDir, { recursive: true });
  const files = new Set();
  for (const project of projects) {
    if (project.logo) files.add(project.logo.file);
    for (const screen of project.screens ?? []) files.add(screen.file);
  }
  for (const file of files) {
    fs.copyFileSync(path.join(rootDir, "icons", file), path.join(assetsDir, file));
  }
}

function build() {
  fs.rmSync(outputDir, { recursive: true, force: true });
  copyAssets();

  writeFile(path.join(outputDir, "styles.css"), stylesheet.trimStart());
  writeFile(path.join(outputDir, "index.html"), renderRootIndex());
  writeFile(path.join(outputDir, "404.html"), renderNotFound());
  writeFile(path.join(outputDir, "sitemap.xml"), renderSitemap());
  writeFile(path.join(outputDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

  for (const locale of locales) {
    markCounter = 0;
    writeFile(path.join(outputDir, locale, "index.html"), renderHomePage(locale));
    for (const project of projects) {
      markCounter = 0;
      writeFile(path.join(outputDir, locale, "projects", project.slug, "index.html"), renderProjectPage(locale, project));
    }
  }

  console.log(`Static site generated in ${outputDir}`);
}

build();
