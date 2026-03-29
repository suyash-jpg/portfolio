
const cur = document.getElementById('cur');
const trail = document.getElementById('cur-trail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cur.style.left = mouseX + 'px';
  cur.style.top  = mouseY + 'px';
});

(function animateTrail() {
  trailX += (mouseX - trailX) * 0.18;
  trailY += (mouseY - trailY) * 0.18;
  trail.style.left = trailX + 'px';
  trail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
})();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('on');
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

setTimeout(() => {
  document.querySelectorAll('#hero .reveal').forEach((el) => el.classList.add('on'));
}, 60);

function handleCardGlow(event, card) {
  const rect = card.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width * 100).toFixed(1);
  const y = ((event.clientY - rect.top) / rect.height * 100).toFixed(1);
  card.style.setProperty('--mx', x + '%');
  card.style.setProperty('--my', y + '%');
}

function buildActivityBars() {
  const container = document.getElementById('actBars');
  if (!container) return;

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const heights = [65, 90, 45, 100, 78, 35, 55];

  days.forEach((day, i) => {
    const bar = document.createElement('div');
    bar.className = 'abar';
    bar.style.height = heights[i] + '%';
    bar.title = `${day}: ${heights[i]}% activity`;
    container.appendChild(bar);
  });
}

buildActivityBars();

const orbs = document.querySelectorAll('.orb');

document.addEventListener('mousemove', (e) => {
  const cx = (e.clientX / window.innerWidth)  - 0.5;
  const cy = (e.clientY / window.innerHeight) - 0.5;

  const depths = [18, 14, 10, 7];
  orbs.forEach((orb, i) => {
    const d = depths[i] || 10;
    orb.style.transform = `translate(${cx * d}px, ${cy * d}px)`;
  });
});

const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === '#' + current;
    link.style.background = isActive ? 'rgba(255,255,255,0.10)' : '';
    link.style.color       = isActive ? 'var(--text)'            : '';
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();



const skillBarsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
      
        entry.target.querySelectorAll('.lf').forEach((bar, i) => {
          const targetWidth = bar.style.width;
          bar.style.width = '0%';
          setTimeout(() => {
            bar.style.width = targetWidth;
          }, 100 + i * 80);
        });
        skillBarsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

const skillSection = document.querySelector('#about');
if (skillSection) skillBarsObserver.observe(skillSection);


const sendBtn = document.getElementById('sendBtn');

if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const name    = document.querySelector('.fg input[placeholder="Your name"]').value;
    const email   = document.querySelector('.fg input[placeholder="you@company.com"]').value;
    const subject = document.querySelector('.fg input[placeholder="What\'s this about?"]').value;
    const message = document.querySelector('.fg textarea').value;

    if (!name || !email || !message) {
      sendBtn.textContent = 'Please fill in all fields!';
      sendBtn.style.background = 'linear-gradient(135deg, #ef4444, #f87171)';
      setTimeout(() => {
        sendBtn.textContent = 'Send message ';
        sendBtn.style.background = '';
      }, 2500);
      return;
    }

    sendBtn.textContent = 'Sending...';
    sendBtn.disabled = true;

    emailjs.send("service_mb07zf8", "template_ibe3zxc", {
      from_name: name,
      from_email: email,
      subject: subject,
      message: message
    })
    .then(() => {
      sendBtn.textContent = 'Sent!';
      sendBtn.style.background = 'linear-gradient(135deg, #34d399, #059669)';

      document.querySelectorAll('.fg input, .fg textarea').forEach(el => el.value = '');

      setTimeout(() => {
        sendBtn.textContent = 'Send message ';
        sendBtn.style.background = '';
        sendBtn.disabled = false;
      }, 4000);
    })
    .catch((error) => {
      console.error(error);
      sendBtn.textContent = 'Failed ';
      sendBtn.style.background = 'linear-gradient(135deg, #ef4444, #f87171)';
      sendBtn.disabled = false;
    });
  });
}


document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});



document.querySelectorAll('.pc').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
    const y = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);
    const tiltX =  y * 4;
    const tiltY = -x * 4;
    card.style.transform = `translateY(-6px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all .35s cubic-bezier(.23,1,.32,1)';
  });
});