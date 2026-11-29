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

  const typeNextCharacter = () => {
    position += 1;
    typewriterOutput.textContent = fullText.slice(0, position);

    if (position >= fullText.length) finishTyping();
  };

  heroTitle.addEventListener('click', finishTyping);
  timer = window.setInterval(typeNextCharacter, 55);
}

setUpHeroTypewriter();
