const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const buttonArea = document.getElementById('buttonArea');
const success = document.getElementById('success');
const card = document.getElementById('card');
const toast = document.getElementById('toast');
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');

let toastTimer;
let particles = [];
let animationFrame;

function moveNoButton() {
  const area = buttonArea.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();
  const padding = 8;
  // Move the button to a random safe position within the visible viewport.
  const maxX = Math.max(padding, window.innerWidth - btn.width - padding);
  const maxY = Math.max(padding, window.innerHeight - btn.height - padding);
  let x = padding + Math.random() * (maxX - padding);
  let y = padding + Math.random() * (maxY - padding);

  noBtn.style.position = 'fixed';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.zIndex = '6';

  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1300);
}

noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('touchstart', (event) => {
  event.preventDefault();
  moveNoButton();
}, { passive: false });

yesBtn.addEventListener('click', () => {
  card.classList.add('hidden');
  success.classList.remove('hidden');
  noBtn.style.display = 'none';
  startFireworks();
});

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const colors = ['#ff5f91', '#ffd166', '#a78bfa', '#ff8fab', '#7bdff2', '#f7aef8'];
function burst(x, y) {
  const count = 75;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.5 + Math.random() * 4.2;
    particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 65 + Math.random() * 35, maxLife: 100,
      radius: 1.5 + Math.random() * 2.3,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    p.vy += 0.035; p.vx *= 0.992; p.vy *= 0.992; p.life--;
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (particles.length) animationFrame = requestAnimationFrame(animateFireworks);
  else { cancelAnimationFrame(animationFrame); ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
}

function startFireworks() {
  let bursts = 0;
  const interval = setInterval(() => {
    burst(window.innerWidth * (0.15 + Math.random() * 0.7), window.innerHeight * (0.12 + Math.random() * 0.55));
    if (particles.length && !animationFrame) animateFireworks();
    bursts++;
    if (bursts >= 9) clearInterval(interval);
  }, 420);
}
