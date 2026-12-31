const $ = selector => document.querySelector(selector)
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`

const skills = ['Python', 'Machine Learning', 'Generative AI', 'LangChain', 'Data Science', 'Streamlit', 'Scikit-learn', 'NLP', 'LangGraph', 'OpenCV']
$('.skills').innerHTML = skills.map(name => icon('star') + name).join('')
const copy = $('.skills').cloneNode(true)
copy.setAttribute('aria-hidden','true')
$('.track').append(copy)

// The repository is optional for work that isn't public.
const projects = [
  {
    title: 'Ask Buddy', type: 'Conversational AI', color: '#96ebf3',
    summary: 'A chatbot that remembers earlier messages so you can ask follow-up questions without repeating the context.',
    stack: ['LangChain', 'Gemini', 'Streamlit'],
    art: '<path d="M-59-36h75a15 15 0 0 1 15 15v30a15 15 0 0 1-15 15h-39l-20 19V24h-16a15 15 0 0 1-15-15v-30a15 15 0 0 1 15-15Z" fill="white"/><path d="M-53-9h45M-53 3h24"/><rect x="6" y="-11" width="70" height="57" rx="18" fill="currentColor"/><path d="M23 17h.1m17 0h.1m17 0h.1" stroke="#fff" stroke-width="8"/>'
  },
  {
    title: 'Emotion Sense AI', type: 'Natural language processing', color: '#ffcca2',
    summary: 'A text classifier that turns words into TF-IDF features and uses logistic regression to predict the emotion in a sentence.',
    stack: ['Python', 'scikit-learn', 'Streamlit'], repo: 'Emotion-Sense-AI',
    art: '<circle r="50" fill="white"/><path d="M-23 11q23 34 46 0"/><path d="M-18-17v9m36-9v9" stroke-width="9"/><path d="M-90-12l21 7m-13 20 14-4M72-8l20-11M73 6l16 4"/>'
  },
  {
    title: 'Heart Disease Prediction', type: 'Predictive modeling', color: '#ffb5ba',
    summary: 'An interactive demo that processes health attributes and displays a risk estimate from a trained logistic regression model.',
    stack: ['Pandas', 'scikit-learn', 'Streamlit'], repo: 'Heart-Disease-Prediction',
    art: '<path d="M0 52C-117-22-38-79 0-35 38-79 117-22 0 52Z" fill="white"/><path d="M-90 2h62l10-16L-5 17 9-23 24 2h66"/>'
  },
  {
    title: 'Movie Reviews Classifier', type: 'Sentiment analysis', color: '#bcc7fe',
    summary: 'An app that cleans and vectorizes movie reviews, then classifies the sentiment of each review as positive or negative.',
    stack: ['Python', 'NLP', 'scikit-learn'], repo: 'Movie-Reviews-Classifier',
    art: '<rect x="-65" y="-36" width="130" height="85" rx="8" fill="white"/><path d="M-65-12H65M-65-13v-22l128-18 3 20Z" fill="currentColor"/><path d="M-50-17l13-21m18 17L-6-42m18 17 13-21m18 17 13-21" stroke="white" stroke-width="8"/><path d="M-10 2v32l25-16Z" fill="currentColor"/>'
  }
]
$('.cards').innerHTML = projects.map(({title,type,color,summary,stack,repo,art}, i) => `
  <article>
    <div class="art" style="--paper:${color}">
      <small>0${i+1} / ${type}</small>
      <svg viewBox="-110 -65 220 130" aria-hidden="true" stroke-width="5"><g>${art}</g></svg>
    </div>
    <div class="project">
      <h3>${title}</h3><p>${summary}</p>
      <ul>${stack.map(tool=>`<li>${tool}</li>`).join('')}</ul>
      ${repo ? `<a class="text-link" href="https://github.com/lakhvir2507/${repo}" target="_blank" rel="noopener">View on GitHub ${icon('external')}</a>` : ''}
    </div>
  </article>`).join('')

const post = id => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`
const count = n => String(n).padStart(2, '0')
const events = [
  {
    title: 'A1Asset AI Studio Hackathon', year: 2026,
    award: '1st place · Grand Prize', score: '90.5',
    project: 'LocalLift AI',
    summary: 'I built and deployed LocalLift AI solo in seven days. It helps small businesses spot slow sales days, plan promotions in seven languages and check whether a discount could cost them money.',
    announcement: 'https://www.linkedin.com/posts/lakhvir-singh-7047162b3_hackathonwinner-a1assetai-artificialintelligence-ugcPost-7544434686937223168-M_Yb/',
    demo: 'https://a1-assest-hackathon.vercel.app/',
    repo: 'https://github.com/lakhvir2507/A1-Assest'
  },
  {
    title: 'Odoo × Jalandhar Hackathon', host: 'Lovely Professional University', year: 2026,
    summary: 'Our team reached the in-person final at LPU with SOLVIX, a platform for managing solar installations.',
    activity: '7532534571603632128'
  },
  {
    title: 'OpenAI Codex Hackathon', host: 'OpenAI & NamasteDev', year: 2026,
    summary: 'Our two-person team finished in the top 30% with AI Business Builder. We used 12 AI agents to turn an idea into a business plan.',
    activity: '7486755732499931136'
  },
  {
    title: 'GenAI Hackathon', host: 'ML Chandigarh', year: 2025,
    summary: 'My team designed MediGuard, a health monitoring concept that combines computer vision, multiple AI agents and Google Gemini.',
    activity: '7408794330183766016'
  },
  {
    title: 'HACKNAUTS', host: 'GNDEC Ludhiana', year: 2025,
    summary: 'I represented Team Codeverse in a 24-hour national hackathon, working with teammates to break down a problem and prototype a solution.',
    activity: '7398384942419759104'
  },
  {
    title: 'HACKHAZARDS', host: 'The NAMESPACE Community', year: 2025,
    summary: 'I participated with Team HashCraze in an international hackathon covering AI, Web3 and software development.',
    activity: '7332797960067444736'
  },
  {
    title: 'Technovate-25', host: 'GDGC UIET, Panjab University', year: 2025,
    summary: 'I took part in a 24-hour team hackathon organized with Google Developer Groups on February 19–20.',
    activity: '7307420136984973312'
  }
]
function renderEvent(event, i) {
  const { title, host, year, summary, activity, award } = event
  if (award) return `
    <article class="winner">
      <div class="result">
        <small>${icon('trophy')} ${award}</small>
        <h3>${title} ${year}</h3>
        <div class="score"><strong>${event.score}</strong> / 100</div>
      </div>
      <div>
        <h3>${event.project}</h3>
        <p>${summary}</p>
        <div class="award-links">
          <a class="text-link" target="_blank" rel="noopener" href="${event.announcement}">LinkedIn post ${icon('external')}</a>
          <a class="text-link" target="_blank" rel="noopener" href="${event.demo}">Live demo ${icon('external')}</a>
          <a class="text-link" target="_blank" rel="noopener" href="${event.repo}">GitHub ${icon('external')}</a>
        </div>
      </div>
    </article>`
  return `
  <article>
    <small>${count(i+1)} / ${year}</small>
    <div><h3>${title}</h3><p>${host}</p></div>
    <div>
      <p>${summary}</p>
      <a class="text-link" target="_blank" rel="noopener" href="${post(activity)}"
         aria-label="View ${title} participation certificate on LinkedIn">View certificate on LinkedIn ${icon('external')}</a>
    </div>
    </article>`
}
$('.events').innerHTML = events.map(renderEvent).join('')
$('#event-count').textContent = count(events.length)

// Use issuer records where available, otherwise link to the original certificate.
const certificates = [
  ['ANSH Infotech', 'Technical Workshop on AI Agents', '2026', post('7459901469111226368')],
  ['Red Hat', 'System Administration I (RH124 – RHA), version 8.2', 'Sep 2025',
    'https://www.linkedin.com/in/lakhvir-singh-7047162b3/overlay/Certifications/1638642337/treasury/?profileId=ACoAAEtkAXQB7J92DuVw9vyH7eIPWMBXN61lk5k'],
  ['Oracle', 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', 'Sep 2025',
    'https://catalog-education.oracle.com/ords/certview/sharebadge?id=BEF319F6CFE3DB4D1AFE49DBE6C49DFA3C91EF4EFF49F79A23BE4800AC74BB5E'],
  ['Infosys', 'Python Foundation Certification', 'Jul 2025', post('7355969387863916544')],
  ['Deloitte / Forage', 'Cyber Job Simulation', 'Jun 2025', post('7343959687286972419')],
  ['LinkedIn Learning', 'C Essential Training', 'Oct 2024',
    'https://www.linkedin.com/learning/certificates/dd0866959620d7c4589fd6292557f75f6400adf8f2ec494d4144aef5cddc5097/'],
  ['AWS Academy', 'Data Center Technician', 'Sep 2024',
    'https://www.credly.com/badges/ab441b07-a6a4-4a9f-b42a-60a35ef2f0cb'],
  ['Google', 'Introduction to Generative AI', '2024',
    'https://www.skills.google/public_profiles/db087c1c-cf97-4e8c-b6e7-8a23d09d84f8/badges/9544345']
]
$('.certificates').innerHTML = certificates.map(([issuer, name, date, url]) => `
  <li>
    <a href="${url}" target="_blank" rel="noopener" aria-label="View ${issuer} — ${name}, ${date}">
      <span><b>${issuer}</b><time>${date}</time></span>
      <span>${name}</span>
      ${icon('external')}
    </a>
  </li>`).join('')
$('#credential-count').textContent = count(certificates.length)

const menu = $('.menu-toggle')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  $('nav').classList.toggle('show', open)
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') === 'false')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('nav').classList.contains('show')) {
    toggleMenu(false)
    menu.focus()
  }
})
const links = Array.from(document.querySelectorAll('nav a'))
function highlightSection() {
  const threshold = $('header').offsetHeight + 110
  const active = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2
    ? links.at(-1) : links.findLast(link => $(link.hash).getBoundingClientRect().top <= threshold)
  links.forEach(link => link === active ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'))
}
window.addEventListener('scroll', highlightSection, {passive:true})
window.addEventListener('resize', highlightSection)
highlightSection()

// Rotate about the top of the strap. A short click flips the card instead.
const pendant = $('.pendant')
const pass = $('.pass')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let grab, moved = false, swing
const rotate = angle => `rotate(${angle}deg)`
pass.onpointerdown = e => {
  if (!e.isPrimary || e.button !== 0) return
  const a = new DOMMatrix(getComputedStyle(pendant).transform)
  const angle = Math.atan2(a.b,a.a) * 180 / Math.PI
  swing?.cancel()
  pendant.style.transform = rotate(angle)
  grab = {x:e.clientX, angle, value:angle}
  moved = false
  pass.setPointerCapture(e.pointerId)
}
pass.onpointermove = e => {
  if (!grab || !e.isPrimary) return
  const dx = e.clientX - grab.x
  if (Math.abs(dx) > 4) moved = true
  if (!moved) return
  grab.value = Math.min(64, Math.max(-28, grab.angle - dx / pendant.offsetHeight * 85))
  pendant.style.transform = rotate(grab.value)
}
pass.onlostpointercapture = () => {
  if (!grab) return
  const offset = grab.value - 8
  pendant.style.transform = ''
  if (moved && !reduced.matches) {
    swing = pendant.animate([1,-.36,.17,-.06,.02,0].map(f => ({
      transform:rotate(8+offset*f), easing:'ease-in-out'
    })), 1100)
  }
  grab = null
}
pass.onclick = e => {
  if (moved && e.detail !== 0) return
  pass.setAttribute('aria-pressed', String(pass.getAttribute('aria-pressed') !== 'true'))
}

$('form').onsubmit = event => {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const subject = 'Portfolio inquiry from ' + data.get('name')
  const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`
  location.href = `mailto:singhlakhvir2507@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  $('form [role=status]').textContent = 'Send the draft in your email app. If it didn’t open, email singhlakhvir2507@gmail.com directly.'
}
