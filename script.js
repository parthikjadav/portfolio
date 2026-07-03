// Dynamic Portfolio Rendering
function renderPortfolio() {
  if (typeof PORTFOLIO_DATA === 'undefined') return;

  // 1. Document Head
  document.title = `${PORTFOLIO_DATA.profile.name} — Developer Portfolio`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', `Portfolio of ${PORTFOLIO_DATA.profile.name} - ${PORTFOLIO_DATA.profile.role}`);
  }

  // 2. Navigation / Brand / Contact
  const brand = document.querySelector('.brand');
  if (brand) {
    brand.innerHTML = `${PORTFOLIO_DATA.profile.shortName}<span>.</span>`;
    brand.setAttribute('aria-label', `${PORTFOLIO_DATA.profile.name} home`);
  }
  const navContact = document.querySelector('.nav-contact');
  if (navContact) {
    navContact.setAttribute('href', `mailto:${PORTFOLIO_DATA.profile.email}`);
  }

  // 3. Hero Section
  const heroIntro = document.querySelector('.hero .intro');
  if (heroIntro) heroIntro.innerHTML = PORTFOLIO_DATA.profile.intro;
  const heroTitle = document.querySelector('.hero h1');
  if (heroTitle) heroTitle.innerHTML = PORTFOLIO_DATA.profile.tagline;
  const heroFootP = document.querySelector('.hero-foot p');
  if (heroFootP) {
    heroFootP.innerHTML = `${PORTFOLIO_DATA.profile.interests}<br />${PORTFOLIO_DATA.profile.location}`;
  }

  // 4. About Section
  const aboutHeading = document.querySelector('.about-grid h2');
  if (aboutHeading) aboutHeading.innerHTML = PORTFOLIO_DATA.about.heading;
  const aboutDesc = document.querySelector('.about-grid .body-copy');
  if (aboutDesc) aboutDesc.innerHTML = PORTFOLIO_DATA.about.description;
  const factRow = document.querySelector('.fact-row');
  if (factRow) {
    factRow.innerHTML = PORTFOLIO_DATA.about.facts.map(fact => `
      <span>${fact.label}</span>
      <span>${fact.value}</span>
      <span>${fact.duration}</span>
    `).join('');
  }

  // 5. Selected Work Section
  const workHeadP = document.querySelector('.work .section-head p');
  if (workHeadP) workHeadP.innerHTML = PORTFOLIO_DATA.projects.heading;
  
  const projectElements = document.querySelectorAll('.project');
  projectElements.forEach((el, index) => {
    const data = PORTFOLIO_DATA.projects.list[index];
    if (!data) return;
    
    const numberEl = el.querySelector('.project-number');
    if (numberEl) numberEl.textContent = data.id;
    
    const typeEl = el.querySelector('.project-type');
    if (typeEl) typeEl.textContent = data.type;
    
    const titleEl = el.querySelector('h2');
    if (titleEl) titleEl.innerHTML = data.title;
    
    const subtitleEl = el.querySelector('.codeblitz-title h3');
    if (subtitleEl && data.subtitle) subtitleEl.textContent = data.subtitle;
    
    const descEl = el.querySelector('p');
    if (descEl) descEl.textContent = data.description;
    
    const tagsEl = el.querySelector('.tags');
    if (tagsEl) {
      tagsEl.innerHTML = data.tags.map(tag => `<span>${tag}</span>`).join('');
    }
    
    const linksWrap = el.querySelector('.project-links');
    const linkEl = el.querySelector('.project-links a');
    if (data.githubUrl) {
      if (linksWrap) linksWrap.style.display = '';
      if (linkEl) linkEl.setAttribute('href', data.githubUrl);
    } else {
      if (linksWrap) linksWrap.style.display = 'none';
    }
  });

  // 6. Toolkit Section
  const toolkitHeading = document.querySelector('.stack-top h2');
  if (toolkitHeading) toolkitHeading.innerHTML = PORTFOLIO_DATA.toolkit.heading;
  const toolkitDesc = document.querySelector('.stack-top p');
  if (toolkitDesc) toolkitDesc.innerHTML = PORTFOLIO_DATA.toolkit.description;
  const skillsContainer = document.querySelector('.skills');
  if (skillsContainer) {
    skillsContainer.innerHTML = PORTFOLIO_DATA.toolkit.skills.map(skill => `
      <div>
        <span>${skill.number}</span>
        <h3>${skill.title}</h3>
        <p>${skill.items.join('<br />')}</p>
      </div>
    `).join('');
  }

  // 7. Academics Section
  const academicsHeading = document.querySelector('.academic-layout h2');
  if (academicsHeading) academicsHeading.innerHTML = PORTFOLIO_DATA.academics.heading;
  const educationList = document.querySelector('.education-list');
  if (educationList) {
    educationList.innerHTML = PORTFOLIO_DATA.academics.list.map(edu => `
      <article>
        <span>${edu.period}</span>
        <h3>${edu.degree}</h3>
        <p>${edu.institution}</p>
        <strong>${edu.grade}</strong>
      </article>
    `).join('');
  }

  // 8. Certifications Section
  const certificationsHeading = document.querySelector('.certifications-layout h2');
  if (certificationsHeading) certificationsHeading.innerHTML = PORTFOLIO_DATA.certifications.heading;
  const certificationsGrid = document.querySelector('.certifications-grid');
  if (certificationsGrid) {
    certificationsGrid.innerHTML = PORTFOLIO_DATA.certifications.list.map(cert => `
      <article>
        <span>${cert.number}</span>
        <h3>${cert.title}</h3>
        <p>${cert.description}</p>
      </article>
    `).join('');
  }

  // 9. Signals Section
  const proofGrid = document.querySelector('.proof-grid');
  if (proofGrid) {
    proofGrid.innerHTML = PORTFOLIO_DATA.signals.stats.map(stat => `
      <div><strong>${stat.value}</strong><span>${stat.label}</span></div>
    `).join('');
  }
  const achievementsEl = document.querySelector('.achievements');
  if (achievementsEl) {
    achievementsEl.innerHTML = PORTFOLIO_DATA.signals.achievements;
  }

  // 10. Resume Section
  const resumeHeading = document.querySelector('.resume-grid h2');
  if (resumeHeading) resumeHeading.innerHTML = PORTFOLIO_DATA.resume.heading;
  const resumeDesc = document.querySelector('.resume-grid .body-copy');
  if (resumeDesc) resumeDesc.innerHTML = PORTFOLIO_DATA.resume.description;
  const resumeCard = document.querySelector('.resume-card');
  if (resumeCard) {
    resumeCard.setAttribute('href', PORTFOLIO_DATA.profile.resumeUrl);
  }

  // 11. Contact Section
  const contactHeading = document.querySelector('.contact h2');
  if (contactHeading) contactHeading.innerHTML = PORTFOLIO_DATA.contact.heading;
  const emailLink = document.querySelector('.email-link');
  if (emailLink) {
    emailLink.setAttribute('href', `mailto:${PORTFOLIO_DATA.profile.email}`);
    emailLink.innerHTML = `${PORTFOLIO_DATA.profile.email} <span>↗</span>`;
  }
  const contactLinks = document.querySelector('.contact-links');
  if (contactLinks) {
    contactLinks.innerHTML = PORTFOLIO_DATA.socialLinks.map(link => `
      <a href="${link.url}" target="_blank" rel="noreferrer">${link.label} <span>↗</span></a>
    `).join('');
  }
  const copyrightEl = document.querySelector('.contact-bottom span:first-child');
  if (copyrightEl) {
    copyrightEl.textContent = PORTFOLIO_DATA.profile.copyright;
  }
}

// Initialize rendering
renderPortfolio();

// Custom Cursor Logic
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
let mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;

window.addEventListener('mousemove', (event) => {
  mouseX = event.clientX; mouseY = event.clientY;
  dot.style.left = `${mouseX}px`; dot.style.top = `${mouseY}px`;
});

function animateCursor() {
  ringX += (mouseX - ringX) * .14; ringY += (mouseY - ringY) * .14;
  ring.style.left = `${ringX}px`; ring.style.top = `${ringY}px`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Custom Cursor Hover Event Delegation
document.addEventListener('mouseover', (e) => {
  if (e.target.closest('a, .project, .resume-card')) {
    ring.classList.add('hover');
  } else {
    ring.classList.remove('hover');
  }
});

// Scroll Animations reveal observer
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}), { threshold: .15 });

document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));

