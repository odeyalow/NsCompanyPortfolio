// Stylesheet of the static portfolio (written to static-html/styles.css).
// Direction: Swiss minimalism + bento cards for a B2B studio; navy ink, one accent blue,
// Onest (full Cyrillic incl. Kazakh) for text, JetBrains Mono for small labels.

export const stylesheet = `
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --surface-2: #f1f5f9;
  --ink: #0f172a;
  --ink-2: #334155;
  --muted: #475569;
  --line: #e2e8f0;
  --line-2: #cbd5e1;
  --accent: #0369a1;
  --accent-2: #075985;
  --night: #0b1220;
  --night-line: rgba(148, 163, 184, 0.2);
  --night-ink: #f8fafc;
  --night-muted: #a8b6c9;
  --night-accent: #7cc4fa;

  --font-sans: "Onest", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;

  --r-xl: 28px;
  --r-lg: 20px;
  --r-md: 14px;
  --r-sm: 8px;
  --shadow-1: 0 1px 2px rgba(15, 23, 42, 0.05);
  --shadow-2: 0 22px 44px -24px rgba(15, 23, 42, 0.28);
  --ease: cubic-bezier(0.22, 0.8, 0.24, 1);
  --t-fast: 160ms;
  --t: 240ms;

  --container: 1200px;
  --gutter: clamp(20px, 4vw, 40px);
  --section: clamp(72px, 9vw, 128px);
  --header-h: 72px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  -webkit-text-size-adjust: 100%;
  scroll-behavior: smooth;
  scroll-padding-top: calc(var(--header-h) + 16px);
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

img,
svg {
  display: block;
}

img {
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
  text-decoration: none;
}

h1,
h2,
h3,
p,
figure,
dl,
dd {
  margin: 0;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: 6px;
}

.on-dark :focus-visible {
  outline-color: var(--night-accent);
}

::selection {
  background: #bae6fd;
  color: var(--ink);
}

.container {
  width: 100%;
  max-width: calc(var(--container) + var(--gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--gutter);
}

.visually-hidden {
  position: absolute !important;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: absolute;
  left: 16px;
  top: -64px;
  z-index: 100;
  padding: 12px 18px;
  border-radius: 10px;
  background: var(--ink);
  color: #fff;
  font-weight: 600;
  transition: top var(--t-fast) var(--ease);
}

.skip-link:focus {
  top: 12px;
}

.i {
  width: 18px;
  height: 18px;
  flex: none;
}

/* ---------------------------------------------------------------- header */

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(248, 250, 252, 0.86);
  -webkit-backdrop-filter: saturate(180%) blur(14px);
  backdrop-filter: saturate(180%) blur(14px);
  border-bottom: 1px solid var(--line);
}

.site-header__inner {
  display: flex;
  align-items: center;
  gap: 24px;
  min-height: var(--header-h);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.brand__dot {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  background: var(--accent);
  box-shadow: 5px 5px 0 var(--ink);
  margin-right: 6px;
}

.site-nav {
  display: flex;
  gap: 4px;
  margin-left: auto;
}

.site-nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  color: var(--ink-2);
  font-size: 0.95rem;
  font-weight: 500;
  transition: background-color var(--t-fast) var(--ease), color var(--t-fast) var(--ease);
}

.site-nav a:hover {
  background: var(--surface-2);
  color: var(--ink);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.lang {
  display: inline-flex;
  padding: 3px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
}

.lang a {
  display: inline-grid;
  place-items: center;
  min-width: 44px;
  min-height: 38px;
  padding: 0 10px;
  border-radius: 999px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  transition: background-color var(--t-fast) var(--ease), color var(--t-fast) var(--ease);
}

.lang a:hover {
  color: var(--ink);
}

.lang a[aria-current="true"] {
  background: var(--ink);
  color: #fff;
}

@media (pointer: coarse) {
  .lang a {
    min-height: 44px;
  }
}

/* ---------------------------------------------------------------- buttons, chips */

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 48px;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: 999px;
  font: inherit;
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--t-fast) var(--ease), border-color var(--t-fast) var(--ease),
    color var(--t-fast) var(--ease), transform var(--t-fast) var(--ease);
}

.btn:active {
  transform: translateY(1px);
}

.btn .i {
  transition: transform var(--t) var(--ease);
}

.btn:hover .i--move {
  transform: translateX(3px);
}

.btn:hover .i--out {
  transform: translate(2px, -2px);
}

.btn--sm {
  min-height: 44px;
  padding: 0 18px;
  font-size: 0.92rem;
}

.btn--primary {
  background: var(--ink);
  color: #fff;
}

.btn--primary:hover {
  background: #1e293b;
}

.btn--ghost {
  background: var(--surface);
  border-color: var(--line-2);
  color: var(--ink);
}

.btn--ghost:hover {
  border-color: var(--ink);
}

.btn--light {
  background: #fff;
  color: var(--night);
}

.btn--light:hover {
  background: #e2e8f0;
}

.btn--outline-light {
  border-color: rgba(255, 255, 255, 0.3);
  color: #fff;
}

.btn--outline-light:hover {
  border-color: #fff;
  background: rgba(255, 255, 255, 0.06);
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 30px;
  padding: 0 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-2);
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
}

.chip--new {
  border-color: #2563eb;
  background: #2563eb;
  color: #fff;
}

.chip--dark {
  border-color: var(--night-line);
  background: rgba(255, 255, 255, 0.04);
  color: var(--night-muted);
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.eyebrow::before {
  content: "";
  width: 24px;
  height: 1px;
  background: currentColor;
}

.on-dark .eyebrow {
  color: var(--night-muted);
}

.tag {
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  padding: 0 9px;
  border-radius: var(--r-sm);
  background: var(--surface-2);
  color: var(--ink-2);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

/* ---------------------------------------------------------------- hero */

.hero {
  padding-block: clamp(56px, 8vw, 112px) clamp(48px, 6vw, 88px);
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: end;
}

.hero__title {
  max-width: 15ch;
  margin-top: 22px;
  font-size: clamp(2.35rem, 1.05rem + 4.4vw, 4.5rem);
  font-weight: 650;
  line-height: 1.03;
  letter-spacing: -0.038em;
  text-wrap: balance;
}

.hero__lead {
  max-width: 56ch;
  margin-top: 24px;
  color: var(--ink-2);
  font-size: clamp(1.06rem, 0.98rem + 0.35vw, 1.25rem);
  text-wrap: pretty;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero .actions {
  margin-top: 36px;
}

.index-card {
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--surface);
  box-shadow: var(--shadow-1);
}

.index-card__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}

.index-card__title {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.index-card__count {
  font-size: 1.05rem;
  font-weight: 600;
}

.index-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.index-list a {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  min-height: 56px;
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
}

.index-list li:last-child a {
  border-bottom: 0;
  padding-bottom: 0;
}

.index-list .num {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.75rem;
}

.index-list .name {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  transition: color var(--t-fast) var(--ease);
}

.index-list .name .chip {
  min-height: 22px;
  padding: 0 8px;
  font-size: 0.7rem;
}

.index-list .cat {
  display: block;
  color: var(--muted);
  font-size: 0.86rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.index-list .i {
  color: var(--muted);
  transition: transform var(--t) var(--ease), color var(--t-fast) var(--ease);
}

.index-list a:hover .name {
  color: var(--accent);
}

.index-list a:hover .i {
  color: var(--ink);
  transform: translateX(3px);
}

/* ---------------------------------------------------------------- flagship */

.flagship {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: var(--r-xl);
  background: var(--night);
  color: var(--night-ink);
}

.flagship::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(55% 70% at 88% 0%, rgba(37, 99, 235, 0.38), transparent 62%),
    radial-gradient(45% 55% at 0% 100%, rgba(3, 105, 161, 0.28), transparent 70%);
}

.flagship::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px);
  background-size: 22px 22px;
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 75%);
  mask-image: linear-gradient(to bottom, #000, transparent 75%);
}

.flagship__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.18fr);
  gap: clamp(32px, 4.5vw, 64px);
  align-items: center;
  padding: clamp(28px, 4.5vw, 64px);
}

.flagship__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.flagship__brand {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 22px;
}

.flagship__brand svg {
  width: 52px;
  height: 52px;
  flex: none;
}

.flagship__title {
  font-size: clamp(2.1rem, 1.4rem + 2.4vw, 3.4rem);
  font-weight: 650;
  line-height: 1.02;
  letter-spacing: -0.035em;
}

.flagship__summary {
  max-width: 50ch;
  margin-top: 18px;
  color: var(--night-muted);
  font-size: 1.08rem;
  text-wrap: pretty;
}

.checklist {
  display: grid;
  gap: 10px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.checklist li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: #e2e8f0;
}

.checklist .i {
  margin-top: 3px;
  color: var(--night-accent);
}

.flagship .actions {
  margin-top: 32px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--night-line);
}

.stat {
  padding: 22px clamp(20px, 3vw, 36px);
  border-left: 1px solid var(--night-line);
}

.stat:first-child {
  border-left: 0;
}

.stat dd {
  font-size: clamp(1.5rem, 1.2rem + 1vw, 2.1rem);
  font-weight: 650;
  line-height: 1.1;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
}

.stat dt {
  margin-top: 6px;
  color: var(--night-muted);
  font-size: 0.88rem;
}

.stat {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
}

/* ---------------------------------------------------------------- screenshot frame */

.shot {
  overflow: hidden;
  border-radius: var(--r-md);
  background: #fff;
  box-shadow: 0 0 0 1px var(--line), 0 28px 56px -30px rgba(15, 23, 42, 0.4);
}

.on-dark .shot {
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 34px 70px -28px rgba(0, 0, 0, 0.7);
}

.shot__bar {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 14px;
  border-bottom: 1px solid var(--line);
  background: #eef2f7;
}

.shot__bar span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #cbd5e1;
}

.shot__url {
  display: flex;
  align-items: center;
  flex: 1;
  max-width: 280px;
  height: 22px;
  margin-left: 10px;
  padding: 0 10px;
  border-radius: 6px;
  background: #fff;
  color: #64748b;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  overflow: hidden;
  white-space: nowrap;
}

.shot img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
}

/* ---------------------------------------------------------------- sections */

.section {
  padding-block: var(--section);
}

.section--flush-top {
  padding-top: 0;
}

.section--last {
  padding-bottom: clamp(40px, 5vw, 72px);
}

.section-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
  gap: 20px 48px;
  align-items: end;
  margin-bottom: clamp(32px, 4vw, 52px);
}

.section-title {
  margin-top: 16px;
  font-size: clamp(1.95rem, 1.3rem + 2.3vw, 3.1rem);
  font-weight: 650;
  line-height: 1.06;
  letter-spacing: -0.032em;
  text-wrap: balance;
}

.section-lead {
  justify-self: end;
  max-width: 44ch;
  color: var(--muted);
  font-size: 1.06rem;
  text-wrap: pretty;
}

/* ---------------------------------------------------------------- project cards */

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--surface);
  transition: border-color var(--t) var(--ease), box-shadow var(--t) var(--ease), transform var(--t) var(--ease);
}

.card:hover {
  border-color: var(--line-2);
  box-shadow: var(--shadow-2);
  transform: translateY(-3px);
}

.card:focus-visible {
  outline-offset: 4px;
  border-radius: var(--r-lg);
}

.cover {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 10;
  padding: 28px;
  overflow: hidden;
  background-color: var(--tint, var(--surface-2));
  background-image: radial-gradient(rgba(15, 23, 42, 0.09) 1px, transparent 1px);
  background-size: 18px 18px;
}

.cover img {
  width: auto;
  max-width: 72%;
  max-height: 88px;
  object-fit: contain;
  transition: transform var(--t) var(--ease);
}

.cover__word {
  color: var(--ink-accent, var(--ink));
  font-size: clamp(1.9rem, 1.4rem + 1.5vw, 2.7rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1;
  transition: transform var(--t) var(--ease);
}

.cover svg {
  width: 84px;
  height: 84px;
  transition: transform var(--t) var(--ease);
}

.card:hover .cover img,
.card:hover .cover__word,
.card:hover .cover svg {
  transform: scale(1.04);
}

.card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  padding: 24px 24px 20px;
}

.card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.card__title {
  font-size: 1.42rem;
  font-weight: 650;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.card__summary {
  color: var(--muted);
  font-size: 0.98rem;
  text-wrap: pretty;
}

.card .tags {
  margin-top: auto;
  padding-top: 6px;
}

.card__more {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  padding: 0 24px;
  border-top: 1px solid var(--line);
  font-size: 0.95rem;
  font-weight: 600;
}

.card__more .i {
  transition: transform var(--t) var(--ease);
}

.card:hover .card__more .i {
  transform: translateX(3px);
}

/* ---------------------------------------------------------------- approach */

.approach {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: clamp(32px, 6vw, 96px);
  align-items: start;
}

.approach .section-lead {
  justify-self: start;
  margin-top: 20px;
}

.steps {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

.steps li {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  gap: 16px;
  padding: 28px 0;
  border-bottom: 1px solid var(--line);
}

.steps .num {
  padding-top: 5px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 500;
}

.steps h3 {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.012em;
}

.steps p {
  margin-top: 6px;
  color: var(--muted);
}

/* ---------------------------------------------------------------- contact */

.contact {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 72px);
  overflow: hidden;
  padding: clamp(32px, 5vw, 72px);
  border-radius: var(--r-xl);
  background: var(--night);
  color: var(--night-ink);
}

.contact::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(50% 80% at 100% 100%, rgba(3, 105, 161, 0.35), transparent 70%);
}

.contact__title {
  margin-top: 16px;
  font-size: clamp(2.1rem, 1.3rem + 2.8vw, 3.6rem);
  font-weight: 650;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.contact__lead {
  max-width: 44ch;
  margin-top: 18px;
  color: var(--night-muted);
  font-size: 1.08rem;
}

.contact .actions {
  margin-top: 32px;
}

.contact-list {
  display: grid;
  align-content: start;
}

.contact-item {
  display: grid;
  gap: 6px;
  padding: 22px 0;
  border-bottom: 1px solid var(--night-line);
}

.contact-item:first-child {
  border-top: 1px solid var(--night-line);
}

.contact-item dt {
  color: var(--night-muted);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.contact-item dd {
  font-size: clamp(1.15rem, 1rem + 0.6vw, 1.5rem);
  font-weight: 600;
  letter-spacing: -0.012em;
  overflow-wrap: anywhere;
}

.contact-item a {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  transition: color var(--t-fast) var(--ease);
}

.contact-item a:hover {
  color: var(--night-accent);
}

/* ---------------------------------------------------------------- footer */

.site-footer {
  padding-block: 8px 40px;
  color: var(--muted);
  font-size: 0.9rem;
}

.site-footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}

.site-footer a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-weight: 500;
}

.site-footer a:hover {
  color: var(--ink);
}

/* ---------------------------------------------------------------- case page */

.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  padding-top: clamp(24px, 3vw, 36px);
  color: var(--muted);
  font-size: 0.92rem;
}

.crumbs a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-weight: 500;
}

.crumbs a:hover {
  color: var(--ink);
}

.case-hero {
  padding-block: clamp(16px, 2vw, 28px) clamp(40px, 5vw, 64px);
}

.case-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 28px clamp(32px, 5vw, 72px);
  align-items: end;
}

.case-title {
  margin-top: 18px;
  font-size: clamp(2.7rem, 1.3rem + 4.8vw, 5.2rem);
  font-weight: 650;
  line-height: 0.98;
  letter-spacing: -0.045em;
}

.case-lead {
  max-width: 62ch;
  margin-top: 24px;
  color: var(--ink-2);
  font-size: clamp(1.05rem, 0.98rem + 0.3vw, 1.2rem);
  text-wrap: pretty;
}

.case-aside {
  display: grid;
  gap: 20px;
  justify-items: start;
}

.case-aside__site {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.8rem;
}

.case-media {
  margin-bottom: clamp(40px, 5vw, 64px);
}

.case-media .cover {
  aspect-ratio: 21 / 8;
  border: 1px solid var(--line);
  border-radius: var(--r-xl);
}

.case-media .cover img {
  max-height: 120px;
}

.case-media .cover svg {
  width: 112px;
  height: 112px;
}

.case-media .cover__word {
  font-size: clamp(2.6rem, 1.6rem + 3vw, 4.4rem);
}

.facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  background: var(--surface);
}

.fact {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  padding: 24px;
  border-left: 1px solid var(--line);
}

.fact:first-child {
  border-left: 0;
}

.fact dd {
  font-size: clamp(1.2rem, 1.02rem + 0.8vw, 1.75rem);
  font-weight: 650;
  line-height: 1.2;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-wrap: balance;
}

.fact dt {
  margin-top: 8px;
  color: var(--muted);
  font-size: 0.88rem;
}

.case-body {
  margin-top: clamp(40px, 5vw, 64px);
  border-top: 1px solid var(--line);
}

.case-section {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 12px 48px;
  padding: 36px 0;
  border-bottom: 1px solid var(--line);
}

.case-section h2 {
  font-size: 1.35rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.012em;
}

.case-section p {
  max-width: 68ch;
  color: var(--ink-2);
  font-size: 1.06rem;
  line-height: 1.7;
  text-wrap: pretty;
}

.gallery {
  display: grid;
  gap: 24px;
}

.gallery figcaption {
  margin-top: 12px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.04em;
}

/* ---------------------------------------------------------------- 404 */

.not-found {
  display: grid;
  min-height: calc(100vh - var(--header-h));
  place-items: center;
  padding-block: 64px;
  text-align: center;
}

.not-found__code {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.9rem;
  letter-spacing: 0.12em;
}

.not-found h1 {
  margin-top: 12px;
  font-size: clamp(2rem, 1.4rem + 2.4vw, 3.2rem);
  font-weight: 650;
  letter-spacing: -0.03em;
}

.not-found p {
  max-width: 46ch;
  margin: 16px auto 0;
  color: var(--muted);
}

.not-found .actions {
  justify-content: center;
  margin-top: 32px;
}

/* ---------------------------------------------------------------- motion */

@keyframes reveal {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal {
      animation: reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 40%;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    animation: none !important;
  }
}

/* ---------------------------------------------------------------- responsive */

@media (max-width: 1080px) {
  .hero__grid,
  .flagship__grid,
  .approach,
  .contact,
  .case-hero__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero__grid {
    align-items: start;
  }

  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .site-nav {
    display: none;
  }

  .header-actions {
    margin-left: auto;
  }

  .section-head {
    grid-template-columns: minmax(0, 1fr);
  }

  .section-lead {
    justify-self: start;
  }

  .stats,
  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .stat:nth-child(3),
  .fact:nth-child(3) {
    border-left: 0;
  }

  .stat:nth-child(n + 3) {
    border-top: 1px solid var(--night-line);
  }

  .fact:nth-child(n + 3) {
    border-top: 1px solid var(--line);
  }

  .gallery {
    grid-template-columns: minmax(0, 1fr);
  }

  .case-media .cover {
    aspect-ratio: 16 / 9;
  }
}

@media (max-width: 640px) {
  :root {
    --header-h: 64px;
  }

  .header-cta {
    display: none;
  }

  .cards {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero .actions .btn,
  .flagship .actions .btn,
  .contact .actions .btn {
    flex: 1 1 100%;
  }

  .case-section {
    grid-template-columns: minmax(0, 1fr);
    padding: 28px 0;
  }

  .shot__bar {
    height: 28px;
  }

  .shot__url {
    display: none;
  }

  .stat,
  .fact {
    padding: 18px 16px;
  }
}
`;
