// Smooth active nav highlight on scroll
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

function activateNav(){
  const offset = window.scrollY + 150; // tweak to align
  sections.forEach(sec => {
    if(offset >= sec.offsetTop && offset < sec.offsetTop + sec.offsetHeight){
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`a[href="#${sec.id}"]`);
      if(link) link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', activateNav);
window.addEventListener('load', () => {
  activateNav();
  // visitor counter
  let cnt = Number(localStorage.getItem('visitorCount') || 0);
  cnt++; localStorage.setItem('visitorCount', cnt);
  const v = document.getElementById('visitor');
  if(v) v.textContent = 'Visitors: ' + cnt;
});

// Contact form validation
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();
    const status = document.getElementById('formStatus');
    if(!name || !email || !msg){
      status.textContent = 'Please fill all fields.';
      status.style.color = '#ffdddd';
      return;
    }
    status.textContent = 'Message Sent Successfully!';
    status.style.color = '#bfffbf';
    contactForm.reset();
  });
}

// Dark mode toggle (adds .dark to <body>)
const darkToggle = document.getElementById('darkToggle');
if(darkToggle){
  darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    // small style change for dark: invert header look
    const header = document.querySelector('.header');
    if(document.body.classList.contains('dark')){
      header.style.background = 'rgba(0,0,0,0.45)';
    } else {
      header.style.background = 'rgba(255,255,255,0.04)';
    }
  });
}

// Make nav-box clickable & smooth scroll (ensures single-pixel accurate active)
document.querySelectorAll('.nav-box').forEach(a=>{
  a.addEventListener('click', (e)=>{
    // default anchor scroll works; just ensure classes sync quickly
    navLinks.forEach(l=>l.classList.remove('active'));
    a.classList.add('active');
  });

// ===== PAGE LOAD POP-UP + UPWARD ANIMATION =====
window.addEventListener("load", () => {
    const items = document.querySelectorAll("section, header, .glass-card, .project-card");

    items.forEach((el, index) => {
        el.classList.add("fadeUp");
        setTimeout(() => {
            el.classList.add("visible");
        }, 200 + index * 150); // stagger animation
    });
});
 
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";

    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

});

