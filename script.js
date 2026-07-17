const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

window.addEventListener('load', () => setTimeout(() => { const opening = document.getElementById('opening-screen'); if (opening) opening.classList.add('done'); }, 2700));

const header = $('.site-header');
const progress = $('#scroll-progress');
const backToTop = $('#back-to-top');
const navLinks = $$('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  const scroll = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(scroll / max) * 100}%`;
  header.classList.toggle('scrolled', scroll > 24);
  backToTop.classList.toggle('show', scroll > 580);
  let current = 'home';
  $$('main section[id]').forEach(section => { if (scroll >= section.offsetTop - 180) current = section.id; });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
}, { passive: true });

$('.nav-toggle').addEventListener('click', () => {
  const toggle = $('.nav-toggle'); const links = $('.nav-links');
  const opened = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', opened);
});
navLinks.forEach(link => link.addEventListener('click', () => $('.nav-links').classList.remove('open')));
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); reveal.unobserve(entry.target); }
}), { threshold: .12 });
$$('.reveal, .reveal-left, .reveal-right').forEach(el => reveal.observe(el));

const stats = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  $$('[data-count]', entry.target).forEach(el => {
    const target = +el.dataset.count; let count = 0; const step = Math.max(1, Math.ceil(target / 30));
    const timer = setInterval(() => { count += step; if (count >= target) { el.textContent = target; clearInterval(timer); } else el.textContent = count; }, 35);
  });
  stats.unobserve(entry.target);
}), { threshold: .45 });
const statsElement = document.querySelector('.stats, .about-stats'); if (statsElement) stats.observe(statsElement);

const phrases = ['Front-End Web Developer', 'UI Enthusiast', 'Creative Coder'];
const typed = $('#typed-text'); let phrase = 0, character = phrases[0].length, removing = true;
function type() {
  const text = phrases[phrase];
  typed.textContent = text.slice(0, character);
  if (!removing && character < text.length) { character++; setTimeout(type, 75); }
  else if (removing && character > 0) { character--; setTimeout(type, 38); }
  else if (removing) { removing = false; phrase = (phrase + 1) % phrases.length; setTimeout(type, 250); }
  else { removing = true; setTimeout(type, 1600); }
}
setTimeout(type, 1800);

$$('.ripple').forEach(button => button.addEventListener('pointerdown', event => {
  const box = button.getBoundingClientRect();
  button.style.setProperty('--x', `${event.clientX - box.left}px`); button.style.setProperty('--y', `${event.clientY - box.top}px`);
  button.classList.remove('rippling'); requestAnimationFrame(() => button.classList.add('rippling'));
}));

const cursor = $('#cursor-glow');
window.addEventListener('pointermove', event => { cursor.style.left = `${event.clientX}px`; cursor.style.top = `${event.clientY}px`; });

$('#contact-form').addEventListener('submit', event => {
  event.preventDefault(); const note = $('#form-note'); const form = event.currentTarget;
  note.textContent = 'Terima kasih! Pesan Anda siap dikirim. Saya akan segera merespons.'; form.reset();
});

const canvas = $('#particles'); const ctx = canvas.getContext('2d'); let particles = [];
function sizeCanvas() { canvas.width = innerWidth; canvas.height = innerHeight; }
function seedParticles() { particles = Array.from({ length: Math.min(65, Math.floor(innerWidth / 18)) }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.2 + .2, dx: (Math.random() - .5) * .18, dy: (Math.random() - .5) * .18, a: Math.random() * .4 + .12 })); }
function animateParticles() { ctx.clearRect(0, 0, canvas.width, canvas.height); particles.forEach(p => { p.x += p.dx; p.y += p.dy; if (p.x < 0 || p.x > canvas.width) p.dx *= -1; if (p.y < 0 || p.y > canvas.height) p.dy *= -1; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(163, 141, 255, ${p.a})`; ctx.fill(); }); requestAnimationFrame(animateParticles); }
sizeCanvas(); seedParticles(); animateParticles();
window.addEventListener('resize', () => { sizeCanvas(); seedParticles(); });


// Smooth 3D tilt for the interactive profile card
const profileCard = document.querySelector(".profile-card-modern");
if (profileCard && window.matchMedia("(pointer: fine)").matches) {
  let tiltFrame;
  profileCard.addEventListener("pointermove", event => {
    const bounds = profileCard.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    cancelAnimationFrame(tiltFrame);
    tiltFrame = requestAnimationFrame(() => {
      profileCard.style.setProperty("--spot-x", (x + .5) * 100 + "%");
      profileCard.style.setProperty("--spot-y", (y + .5) * 100 + "%");
      profileCard.style.transform = "perspective(900px) translateY(-8px) rotateX(" + (-y * 8) + "deg) rotateY(" + (x * 10) + "deg) scale(1.045)";
    });
  });
  profileCard.addEventListener("pointerleave", () => {
    cancelAnimationFrame(tiltFrame);
    profileCard.style.setProperty("--spot-x", "50%");
    profileCard.style.setProperty("--spot-y", "42%");
    profileCard.style.transform = "perspective(900px) translateY(0) rotateX(0) rotateY(0) scale(1)";
  });
}


// Independent 3D tilt for the larger About photo
const aboutPhotoCard = document.querySelector(".about-photo-frame");
if (aboutPhotoCard && window.matchMedia("(pointer: fine)").matches) {
  let aboutTiltFrame;
  aboutPhotoCard.addEventListener("pointermove", event => {
    const bounds = aboutPhotoCard.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    cancelAnimationFrame(aboutTiltFrame);
    aboutTiltFrame = requestAnimationFrame(() => {
      aboutPhotoCard.style.setProperty("--about-spot-x", (x + .5) * 100 + "%");
      aboutPhotoCard.style.setProperty("--about-spot-y", (y + .5) * 100 + "%");
      aboutPhotoCard.style.setProperty("--about-shadow-x", (-x * 18) + "px");
      aboutPhotoCard.style.setProperty("--about-shadow-y", (y * 14) + "px");
      aboutPhotoCard.style.transform = "perspective(800px) translateY(-6px) rotateX(" + (-y * 11) + "deg) rotateY(" + (x * 13) + "deg) scale(1.035)";
    });
  });
  aboutPhotoCard.addEventListener("pointerleave", () => {
    cancelAnimationFrame(aboutTiltFrame);
    aboutPhotoCard.style.setProperty("--about-spot-x", "50%");
    aboutPhotoCard.style.setProperty("--about-spot-y", "40%");
    aboutPhotoCard.style.setProperty("--about-shadow-x", "0px");
    aboutPhotoCard.style.setProperty("--about-shadow-y", "0px");
    aboutPhotoCard.style.transform = "perspective(800px) translateY(0) rotateX(0) rotateY(0) scale(1)";
  });
}


// Draggable lanyard with a lightweight spring return
const aboutLanyard = document.querySelector(".about-lanyard");
const aboutPhotoSwing = document.querySelector(".about-photo-swing");
if (aboutLanyard && aboutPhotoSwing && window.matchMedia("(pointer: fine)").matches) {
  let swingAngle = 0, swingTarget = 0, swingVelocity = 0, draggingLanyard = false, dragStartX = 0, lastPointerX = 0, startAngle = 0, springFrame;
  const renderLanyard = () => {
    swingVelocity += (swingTarget - swingAngle) * (draggingLanyard ? .18 : .075);
    swingVelocity *= draggingLanyard ? .7 : .86;
    swingAngle += swingVelocity;
    aboutLanyard.style.setProperty("--lanyard-angle", swingAngle + "deg");
    aboutPhotoSwing.style.setProperty("--swing-angle", swingAngle * .5 + "deg");
    aboutPhotoSwing.style.setProperty("--swing-x", swingAngle * .4 + "px");
    if (draggingLanyard || Math.abs(swingAngle) > .03 || Math.abs(swingVelocity) > .03) springFrame = requestAnimationFrame(renderLanyard);
    else { swingAngle = 0; aboutLanyard.style.setProperty("--lanyard-angle", "0deg"); aboutPhotoSwing.style.setProperty("--swing-angle", "0deg"); aboutPhotoSwing.style.setProperty("--swing-x", "0px"); }
  };
  aboutLanyard.addEventListener("pointerdown", event => {
    draggingLanyard = true; dragStartX = event.clientX; lastPointerX = event.clientX; startAngle = swingAngle; aboutLanyard.setPointerCapture(event.pointerId);
    cancelAnimationFrame(springFrame); renderLanyard();
  });
  aboutLanyard.addEventListener("pointermove", event => {
    if (!draggingLanyard) return;
    const pullDelta = event.clientX - lastPointerX; lastPointerX = event.clientX; swingVelocity += pullDelta * .055; swingTarget = Math.max(-30, Math.min(30, startAngle + (event.clientX - dragStartX) * .2));
  });
  const releaseLanyard = () => { if (!draggingLanyard) return; draggingLanyard = false; swingTarget = 0; cancelAnimationFrame(springFrame); renderLanyard(); };
  aboutLanyard.addEventListener("pointerup", releaseLanyard);
  aboutLanyard.addEventListener("pointercancel", releaseLanyard);
  aboutLanyard.addEventListener("lostpointercapture", releaseLanyard);
}


// Cursor-following white spotlight for grayscale project cards
document.querySelectorAll(".project-card-compact, .project-card-image").forEach(card => {
  let projectFrame;
  card.addEventListener("pointerenter", () => card.classList.add("is-lit"));
  card.addEventListener("pointerleave", () => card.classList.remove("is-lit"));
  card.addEventListener("pointermove", event => {
    const bounds = card.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    cancelAnimationFrame(projectFrame);
    projectFrame = requestAnimationFrame(() => {
      card.style.setProperty("--project-x", x + "%");
      card.style.setProperty("--project-y", y + "%");
    });
  });
});
