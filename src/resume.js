// resume page — same single source of truth as the site
import '@fontsource/instrument-serif'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/spline-sans-mono'
import './styles/resume.css'
import content from './content/site-content.json'

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

const r = content.resume
const s = r.sections
const sheet = document.getElementById('resume-sheet')
const linkedin = content.contact.links.find((l) => l.label === 'LinkedIn')
const github = content.contact.links.find((l) => l.label === 'GitHub')
const phone = content.contact.links.find((l) => l.url.startsWith('tel:'))
const shortUrl = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
const contactParts = [
  esc(content.contact.email),
  phone ? esc(phone.label) : '',
  linkedin ? `<a href="${esc(linkedin.url)}">${esc(shortUrl(linkedin.url))}</a>` : '',
  github ? `<a href="${esc(github.url)}">${esc(shortUrl(github.url))}</a>` : ''
].filter(Boolean)

sheet.innerHTML = `
  <header class="rs-head">
    <h1 class="rs-name">${esc(r.headline)}</h1>
    <p class="rs-subline">${esc(r.subline)}</p>
    <p class="rs-contactline">${contactParts.join(' · ')}</p>
  </header>
  <p class="rs-summary">${esc(r.summary)}</p>

  <h2 class="rs-h">Education</h2>
  <div class="rs-item">
    <div class="rs-row"><span class="rs-role">${esc(s.education.degree)} — <span class="rs-org">${esc(s.education.school)}</span></span><span class="rs-dates">${esc(s.education.dates)}</span></div>
    <ul class="rs-bullets"><li>Coursework: ${esc(s.education.coursework)}</li></ul>
  </div>

  <h2 class="rs-h">Experience</h2>
  ${s.experience.map((e) => `
  <div class="rs-item">
    <div class="rs-row"><span class="rs-role">${esc(e.title)} — <span class="rs-org">${esc(e.company)}</span></span><span class="rs-dates">${esc(e.dates)}</span></div>
    <ul class="rs-bullets">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
  </div>`).join('')}

  <h2 class="rs-h">Projects</h2>
  ${s.projects.map((p) => `
  <div class="rs-item">
    <div class="rs-row"><span class="rs-role">${esc(p.name)}</span></div>
    ${p.repos ? `<p class="rs-links">${p.repos.map((u) => `<a href="${esc(u)}">${esc(shortUrl(u))}</a>`).join(' · ')}</p>` : ''}
    <ul class="rs-bullets">${p.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
  </div>`).join('')}

  <h2 class="rs-h">Skills</h2>
  <p class="rs-skill-line"><strong>Design:</strong> ${esc(s.skills.design)}</p>
  <p class="rs-skill-line"><strong>Data:</strong> ${esc(s.skills.data)}</p>
  <p class="rs-skill-line"><strong>Build and languages:</strong> ${esc(s.skills.build)}</p>
`

document.getElementById('print-btn').addEventListener('click', () => window.print())
