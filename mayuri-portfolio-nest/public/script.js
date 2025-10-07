// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
if (hamburger) {
  hamburger.addEventListener('click', () => { navLinks.classList.toggle('active'); });
}

// Fade-in sections on scroll
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, {threshold:0.1});
sections.forEach(section => observer.observe(section));

// Animate skill bars
const skills = document.querySelectorAll('.skill-fill');
window.addEventListener('scroll', () => {
  skills.forEach(skill => {
    const top = skill.getBoundingClientRect().top;
    if(top < window.innerHeight - 50){
      skill.style.width = skill.getAttribute('data-width');
    }
  });
});
