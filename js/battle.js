// Portfolio dialogue content, kept together so it is easy to update later.
const battlePanels = {
  fight: [
    '* Project 1: Logic Gates',
    '* Project 2: Hour of Code',
    '* Project 3: Robotics',
    '* I will add video links and photos for each project later.'
  ],
  act: [
    '* I am Vali Baghirov, an ADA CE (Computer Engineering) first-year student.',
    '* I am interested in gaming and coding.',
    '* I am also interested in physics, human biology, and psychology.',
    '* I grew up in Zaqatala and attended Lyceum School.'
  ],
  item: [
    '* GAMING  [####] HIGH LEVEL',
    '* CODING  [##--] LOW TO MID LEVEL',
    '* CHESS   [###-] MID LEVEL'
  ],
  mercy: ['* More content will be added later.']
};

const battleRoot = document.querySelector('[data-battle]');

if (battleRoot) {
  const battleDialogue = battleRoot.querySelector('[data-battle-dialogue]');
  const battleText = battleRoot.querySelector('[data-battle-text]');
  const battleActions = Array.from(battleRoot.querySelectorAll('[data-battle-action]'));
  const battleState = {
    actionIndex: 0,
    panelKey: null,
    lineIndex: 0,
    isTyping: false,
    message: '',
    position: 0,
    timer: null
  };

  // Moves the red heart to the current keyboard or pointer choice.
  function setActiveAction(nextIndex) {
    battleState.actionIndex = (nextIndex + battleActions.length) % battleActions.length;
    battleActions.forEach((action, index) => {
      action.classList.toggle('is-selected', index === battleState.actionIndex);
    });
  }

  // Shows an unfinished line immediately.
  function finishTyping() {
    if (!battleState.isTyping) return;

    window.clearInterval(battleState.timer);
    battleText.textContent = battleState.message;
    battleDialogue.setAttribute('aria-busy', 'false');
    battleState.isTyping = false;
  }

  // Types a dialogue line at 30 milliseconds per character.
  function typeNextCharacter() {
    battleState.position += 1;
    battleText.textContent = battleState.message.slice(0, battleState.position);

    if (battleState.position >= battleState.message.length) finishTyping();
  }

  // Starts a new line and stops any previous typing timer.
  function startTyping(message) {
    window.clearInterval(battleState.timer);
    battleState.message = message;
    battleState.position = 0;
    battleState.isTyping = true;
    battleDialogue.setAttribute('aria-busy', 'true');
    battleText.textContent = '';
    battleState.timer = window.setInterval(typeNextCharacter, 30);
  }

  // Chooses an action and begins its first dialogue line.
  function selectAction(index) {
    const panelKey = battleActions[index].dataset.battleAction;

    setActiveAction(index);
    battleState.panelKey = panelKey;
    battleState.lineIndex = 0;
    startTyping(battlePanels[panelKey][battleState.lineIndex]);
  }

  // Advances to the next line for the current action, when one exists.
  function advanceDialogue() {
    if (!battleState.panelKey) return false;

    const lines = battlePanels[battleState.panelKey];
    if (battleState.lineIndex >= lines.length - 1) return false;

    battleState.lineIndex += 1;
    startTyping(lines[battleState.lineIndex]);
    return true;
  }

  // Handles keyboard navigation, selection, and dialogue progression.
  function handleBattleKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveAction(battleState.actionIndex - 1);
      battleActions[battleState.actionIndex].focus();
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveAction(battleState.actionIndex + 1);
      battleActions[battleState.actionIndex].focus();
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();

      if (battleState.isTyping) {
        finishTyping();
        return;
      }

      const activeKey = battleActions[battleState.actionIndex].dataset.battleAction;
      if (activeKey === battleState.panelKey && advanceDialogue()) return;

      selectAction(battleState.actionIndex);
      return;
    }

    if (event.key.toLowerCase() === 'z') {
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

  battleDialogue.addEventListener('click', () => {
    if (battleState.isTyping) {
      finishTyping();
      return;
    }

    advanceDialogue();
  });

  battleRoot.addEventListener('keydown', handleBattleKeys);
  startTyping(battleText.textContent);
}
