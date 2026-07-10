// ===== Mobile menu =====
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== Terminal 3D tilt (skipped on touch / reduced motion) =====
const terminal = document.getElementById('terminal');
const heroRight = document.querySelector('.hero-right');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = window.matchMedia('(hover: none)').matches;

if (terminal && heroRight && !prefersReducedMotion && !isTouch) {
  heroRight.addEventListener('mousemove', (e) => {
    const rect = heroRight.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * 16 - 8;
    const rotateX = -y * 12 + 4;
    terminal.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
  });
  heroRight.addEventListener('mouseleave', () => {
    terminal.style.transform = 'rotateY(-8deg) rotateX(4deg)';
  });
}

// ===== Typewriter effect in terminal =====
const typedLineEl = document.getElementById('typedLine');
const typedOutputEl = document.getElementById('typedOutput');

const commands = [
  {
    line: 'docker compose up -d --build',
    output: [
      { text: '[+] Building 3 services...', cls: 'info' },
      { text: '  travelsys-api   ... done', cls: 'ok' },
      { text: '  travelsys-web   ... done', cls: 'ok' },
      { text: '  mongo           ... done', cls: 'ok' },
      { text: 'gemini itinerary assistant ready on :5000', cls: 'tag' },
    ]
  },
  {
    line: 'kubectl rollout status deploy/travelsys',
    output: [
      { text: 'Waiting for deployment rollout...', cls: 'info' },
      { text: 'deployment "travelsys" successfully rolled out', cls: 'ok' },
    ]
  },
  {
    line: 'python train.py --model cnn_muril',
    output: [
      { text: 'Training on code-mixed mr-en corpus...', cls: 'info' },
      { text: 'epoch 12/12  loss: 0.31  val_acc: 0.8711', cls: 'ok' },
      { text: 'model saved to ./checkpoints/best.pt', cls: 'tag' },
    ]
  },
  {
    line: 'plivo call:start --ivr otp-auth',
    output: [
      { text: 'Dialing... connected.', cls: 'info' },
      { text: 'DTMF received: ****  ✓ verified', cls: 'ok' },
      { text: 'routing to menu level 2', cls: 'tag' },
    ]
  },
];

let cmdIndex = 0;

function typeLine(text, el, speed, done) {
  let i = 0;
  el.textContent = '';
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      done && done();
    }
  }, speed);
}

function printOutput(lines, el, done) {
  let i = 0;
  el.innerHTML = '';
  function next() {
    if (i >= lines.length) { done && done(); return; }
    const p = document.createElement('div');
    p.className = lines[i].cls;
    p.textContent = lines[i].text;
    el.appendChild(p);
    i++;
    setTimeout(next, 220);
  }
  next();
}

function runCommand() {
  const cmd = commands[cmdIndex % commands.length];
  typeLine(cmd.line, typedLineEl, 32, () => {
    setTimeout(() => {
      printOutput(cmd.output, typedOutputEl, () => {
        setTimeout(() => {
          cmdIndex++;
          setTimeout(runCommand, 800);
        }, 2200);
      });
    }, 300);
  });
}

if (typedLineEl && !prefersReducedMotion) {
  runCommand();
} else if (typedLineEl) {
  typedLineEl.textContent = commands[0].line;
  printOutput(commands[0].output, typedOutputEl);
}

// ===== Fade-in on scroll =====
const revealTargets = document.querySelectorAll('.skill-group, .project, .timeline-item, .beyond-item');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});
