const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navigation.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
}

document.querySelectorAll('[data-current-year]').forEach((year) => {
  year.textContent = new Date().getFullYear();
});

// SOUL mode color toggle — persists in localStorage.
const soulThemes = {
  red:   { '--black': '#000000', '--white': '#ffffff', '--yellow': '#ffff00', '--red': '#ff0000' },
  blue:  { '--black': '#0a0a2e', '--white': '#a0c4ff', '--yellow': '#ffd700', '--red': '#ff4d4d' },
  yellow:{ '--black': '#1a1a00', '--white': '#fff9c4', '--yellow': '#ffee58', '--red': '#ff6f00' },
  cyan:  { '--black': '#001f1f', '--white': '#64ffda', '--yellow': '#b2ff59', '--red': '#ff6b6b' }
};

function applySoulTheme(themeName) {
  const theme = soulThemes[themeName] || soulThemes.red;
  const root = document.documentElement;
  Object.entries(theme).forEach(([prop, value]) => {
    root.style.setProperty(prop, value);
  });
  localStorage.setItem('soulTheme', themeName);
}

function initSoulTheme() {
  const saved = localStorage.getItem('soulTheme') || 'red';
  applySoulTheme(saved);
  const selector = document.querySelector('.soul-selector');
  if (selector) selector.value = saved;
}

function initSoulSelector() {
  const selector = document.querySelector('.soul-selector');
  if (!selector) return;
  selector.addEventListener('change', (event) => {
    applySoulTheme(event.target.value);
  });
}

function initKonamiCode() {
  const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let index = 0;

  window.addEventListener('keydown', (event) => {
    if (event.key === konami[index]) {
      index += 1;
      if (index === konami.length) {
        index = 0;
        const dialogue = document.querySelector('[data-battle-text]');
        if (dialogue) {
          dialogue.textContent = '* You feel determined.';
          dialogue.style.color = '#ffff00';
        } else {
          alert('* You feel determined.');
        }
      }
    } else {
      index = 0;
    }
  });
}

function setUpHeroTypewriter() {
  const heroTitle = document.querySelector('#hero-title');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!heroTitle || reducedMotion.matches) return;

  const fullText = heroTitle.innerText
    .replace(/\r/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .trim();

  if (!fullText) return;

  const typewriterOutput = document.createElement('span');
  typewriterOutput.className = 'typewriter-output';
  typewriterOutput.setAttribute('aria-hidden', 'true');

  heroTitle.append(typewriterOutput);
  heroTitle.classList.add('typewriter-active');
  heroTitle.title = 'Click to show the full text.';

  let position = 0;
  let timer;
  let isFinished = false;

  const finishTyping = () => {
    if (isFinished) return;

    isFinished = true;
    window.clearInterval(timer);
    typewriterOutput.remove();
    heroTitle.classList.remove('typewriter-active');
    heroTitle.removeAttribute('title');
    heroTitle.removeEventListener('click', finishTyping);
  };

  // 8-bit beep for each typed character (safe — silently skipped if audio is blocked).
  let audioCtx;
  const beep = () => {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.value = 600 + position * 20;
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } catch (e) {
      // Audio blocked or unavailable — silently skip.
    }
  };

  const typeNextCharacter = () => {
    position += 1;
    beep();
    typewriterOutput.textContent = fullText.slice(0, position);

    if (position >= fullText.length) finishTyping();
  };

  heroTitle.addEventListener('click', finishTyping);
  timer = window.setInterval(typeNextCharacter, 55);
}

setUpHeroTypewriter();
initSoulTheme();
initSoulSelector();
initKonamiCode();
