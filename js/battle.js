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

function getRandomMessage(actionKey) {
  const pool = battleMessages[actionKey];
  return pool[Math.floor(Math.random() * pool.length)];
}

const battleRoot = document.querySelector('[data-battle]');

if (battleRoot) {
  const battleDialogue = battleRoot.querySelector('[data-battle-dialogue]');
  const battleText = battleRoot.querySelector('[data-battle-text]');
  const battleActions = Array.from(battleRoot.querySelectorAll('[data-battle-action]'));
  const battleState = { actionIndex: 0, isTyping: false, message: '', position: 0, timer: null };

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
    setActiveAction(index);
    startTyping(getRandomMessage(battleActions[index].dataset.battleAction));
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
  startTyping(battleText.textContent);
}
