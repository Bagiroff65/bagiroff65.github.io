// Undertale-style battle dialogue — multiple messages per action, picked at random.
const battleMessages = {
  fight: [
    '* You challenged your code to a duel. It compiled without errors.',
    '* You attacked the bug. It dodged. Critical miss!',
    '* Your function returned 0. The enemy is confused.',
    '* Syntax error. Your attack backfired.'
  ],
  act: [
    '* You inspected the system. It seems friendly.',
    '* You checked the documentation. It was outdated.',
    '* You ran a linter. 42 warnings found.',
    '* You git-blamed the issue. It was you all along.'
  ],
  item: [
    '* You used an energy drink. Determination increased.',
    '* You drank coffee. Jitters increased.',
    '* You opened Stack Overflow. Tab count: 47.',
    '* You rubber-ducked your code. The duck judged you.'
  ],
  mercy: [
    '* You spared the bug. It quietly left the console.',
    '* You apologized to the compiler. It accepted.',
    '* You commented out the problem. It is still there, but hidden.',
    '* You pushed to main. Everyone panicked.'
  ]
};

// Rotating enemy encounters — one is chosen at random on page load.
const battleEnemies = [
  { name: 'Syntax Error', hp: 20 },
  { name: 'Infinite Loop', hp: 50 },
  { name: 'Merge Conflict', hp: 80 },
  { name: 'Production Bug', hp: 100 }
];

function getRandomMessage(actionKey) {
  const pool = battleMessages[actionKey];
  return pool[Math.floor(Math.random() * pool.length)];
}

function getRandomEnemy() {
  return battleEnemies[Math.floor(Math.random() * battleEnemies.length)];
}

const battleRoot = document.querySelector('[data-battle]');

if (battleRoot) {
  const battleDialogue = battleRoot.querySelector('[data-battle-dialogue]');
  const battleText = battleRoot.querySelector('[data-battle-text]');
  const battleActions = Array.from(battleRoot.querySelectorAll('[data-battle-action]'));
  const battleState = {
    actionIndex: 0,
    isTyping: false,
    message: '',
    position: 0,
    timer: null,
    determination: 100,
    fightCount: 0,
    mercyCount: 0
  };
  const currentEnemy = getRandomEnemy();

  // Inject an enemy indicator into the battle box.
  const enemyIndicator = document.createElement('div');
  enemyIndicator.className = 'battle-enemy';
  enemyIndicator.textContent = `* A wild ${currentEnemy.name} appeared. (HP ${currentEnemy.hp})`;
  enemyIndicator.style.fontFamily = 'var(--pixel)';
  enemyIndicator.style.color = 'var(--red)';
  enemyIndicator.style.fontSize = '.7rem';
  enemyIndicator.style.marginBottom = '10px';
  battleDialogue.parentNode.insertBefore(enemyIndicator, battleDialogue);

  // Determination bar DOM refs.
  const determinationFill = battleRoot.querySelector('.determination-fill');
  const routeIndicator = battleRoot.querySelector('.route-indicator');

  function updateDeterminationUI() {
    if (!determinationFill || !routeIndicator) return;

    const pct = Math.max(0, Math.min(100, battleState.determination));
    determinationFill.style.width = `${pct}%`;
    determinationFill.classList.remove('low', 'critical');

    if (pct <= 30) {
      determinationFill.classList.add('critical');
    } else if (pct <= 60) {
      determinationFill.classList.add('low');
    }

    routeIndicator.textContent = `ROUTE: ${getRoute()}`;
  }

  function getRoute() {
    const { fightCount, mercyCount } = battleState;
    if (fightCount > 0 && mercyCount === 0) return 'GENOCIDE';
    if (mercyCount > fightCount * 2) return 'PACIFIST';
    if (mercyCount > 0) return 'NEUTRAL (MERCY LEANING)';
    return 'NEUTRAL';
  }

  // Shows the red heart beside the current keyboard or pointer choice.
  function setActiveAction(nextIndex) {
    battleState.actionIndex = (nextIndex + battleActions.length) % battleActions.length;
    battleActions.forEach((action, index) => {
      action.classList.toggle('is-selected', index === battleState.actionIndex);
    });
  }

  // Immediately reveals a message when the dialogue box is clicked or Enter is pressed.
  function finishTyping() {
    if (!battleState.isTyping) return;

    window.clearInterval(battleState.timer);
    battleText.textContent = battleState.message;
    battleDialogue.setAttribute('aria-busy', 'false');
    battleState.isTyping = false;
  }

  // Types one character at a time at the requested 30ms pace.
  function typeNextCharacter() {
    battleState.position += 1;
    battleText.textContent = battleState.message.slice(0, battleState.position);

    if (battleState.position >= battleState.message.length) finishTyping();
  }

  // Starts a new dialogue line and cancels any unfinished previous line.
  function startTyping(message) {
    window.clearInterval(battleState.timer);
    battleState.message = message;
    battleState.position = 0;
    battleState.isTyping = true;
    battleDialogue.setAttribute('aria-busy', 'true');
    battleText.textContent = '';
    battleState.timer = window.setInterval(typeNextCharacter, 30);
  }

  // Selecting an action sends a random message from its dialogue pool.
  function selectAction(index) {
    const actionKey = battleActions[index].dataset.battleAction;

    setActiveAction(index);

    // Determination changes by action.
    if (actionKey === 'fight') {
      battleState.determination -= 10;
      battleState.fightCount += 1;
      // 40% chance to shake the battle box (a "miss" feel).
      if (Math.random() < 0.4) {
        battleRoot.classList.add('shake');
        setTimeout(() => battleRoot.classList.remove('shake'), 400);
      }
    } else if (actionKey === 'item') {
      battleState.determination = Math.min(100, battleState.determination + 5);
      battleRoot.classList.add('battle-root-flash');
      setTimeout(() => battleRoot.classList.remove('battle-root-flash'), 300);
    } else if (actionKey === 'mercy') {
      battleState.determination = Math.min(100, battleState.determination + 5);
      battleState.mercyCount += 1;
      battleRoot.classList.add('battle-root-flash');
      setTimeout(() => battleRoot.classList.remove('battle-root-flash'), 300);
    }

    battleState.determination = Math.max(0, Math.min(100, battleState.determination));
    updateDeterminationUI();

    startTyping(getRandomMessage(actionKey));
  }

  // Arrow keys move the heart; Enter or Z confirms the highlighted action.
  function handleBattleKeys(event) {
    if (battleState.isTyping && event.key === 'Enter') {
      event.preventDefault();
      finishTyping();
      return;
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveAction(battleState.actionIndex - 1);
      battleActions[battleState.actionIndex].focus();
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveAction(battleState.actionIndex + 1);
      battleActions[battleState.actionIndex].focus();
    }

    if (event.key === 'Enter' || event.key.toLowerCase() === 'z') {
      event.preventDefault();
      selectAction(battleState.actionIndex);
    }
  }

  battleActions.forEach((action, index) => {
    action.addEventListener('focus', () => setActiveAction(index));
    action.addEventListener('pointerenter', () => setActiveAction(index));
    action.addEventListener('click', () => {
      if (battleState.isTyping) {
        finishTyping();
        return;
      }

      selectAction(index);
    });
  });

  battleDialogue.addEventListener('click', finishTyping);
  battleRoot.addEventListener('keydown', handleBattleKeys);
  startTyping(`* A wild ${currentEnemy.name} appeared.`);
  updateDeterminationUI();
}
