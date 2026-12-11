// Original game-style dialogue, kept separate from the portfolio content.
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

const battleRoot = document.querySelector('[data-battle]');

if (battleRoot) {
  const battleDialogue = battleRoot.querySelector('[data-battle-dialogue]');
  const battleText = battleRoot.querySelector('[data-battle-text]');
  const battleActions = Array.from(battleRoot.querySelectorAll('[data-battle-action]'));
  const battleState = { actionIndex: 0, isTyping: false, message: '', position: 0, timer: null };

  // Moves the red heart to the current keyboard or pointer choice.
  function setActiveAction(nextIndex) {
    battleState.actionIndex = (nextIndex + battleActions.length) % battleActions.length;
    battleActions.forEach((action, index) => {
      action.classList.toggle('is-selected', index === battleState.actionIndex);
    });
  }

  // Picks a different line each time an action is selected.
  function getRandomMessage(actionKey) {
    const messages = battleMessages[actionKey];
    return messages[Math.floor(Math.random() * messages.length)];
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

  // Selects an action and shows one of its game-style messages.
  function selectAction(index) {
    setActiveAction(index);
    const actionKey = battleActions[index].dataset.battleAction;
    startTyping(getRandomMessage(actionKey));
  }

  // Handles keyboard navigation and action selection.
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

  battleDialogue.addEventListener('click', finishTyping);
  battleRoot.addEventListener('keydown', handleBattleKeys);
  startTyping(battleText.textContent);
}
