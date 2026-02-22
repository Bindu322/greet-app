import { runRandomAnimation } from './animations.js';

const nameInput = document.getElementById('name-input');
const greetBtn = document.getElementById('greet-btn');
const greetingOutput = document.getElementById('greeting-output');

function showGreeting() {
  const name = (nameInput?.value ?? '').trim();
  const displayName = name || 'there';
  if (greetingOutput) {
    greetingOutput.textContent = `Hello, ${displayName}!`;
  }
  runRandomAnimation();
}

if (greetBtn) {
  greetBtn.addEventListener('click', showGreeting);
}

if (nameInput) {
  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      showGreeting();
    }
  });
}
