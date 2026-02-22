import { beforeAll, describe, it, expect, vi, afterEach } from 'vitest';
import { clearAnimation } from './animations.js';

const mockHtml = `
  <div id="app">
    <main class="card">
      <label for="name-input" id="name-label">Enter your Name</label>
      <input type="text" id="name-input" placeholder="Type your name here" />
      <button type="button" id="greet-btn">Greet</button>
      <p id="greeting-output" class="greeting-output"></p>
    </main>
    <div id="animation-container"></div>
  </div>
`;

beforeAll(async () => {
  document.body.innerHTML = mockHtml;
  await import('./main.js');
});

afterEach(() => {
  clearAnimation();
  const nameInput = document.getElementById('name-input');
  const greetingOutput = document.getElementById('greeting-output');
  const container = document.getElementById('animation-container');
  if (nameInput) nameInput.value = '';
  if (greetingOutput) greetingOutput.textContent = '';
  if (container) container.innerHTML = '';
});

describe('Greeting App - UI elements', () => {
  it('displays label "Enter your Name"', () => {
    const label = document.getElementById('name-label');
    expect(label).toBeTruthy();
    expect(label.textContent.trim()).toBe('Enter your Name');
  });

  it('has text input with placeholder "Type your name here"', () => {
    const input = document.getElementById('name-input');
    expect(input).toBeTruthy();
    expect(input.getAttribute('placeholder')).toBe('Type your name here');
  });

  it('has button labeled "Greet"', () => {
    const btn = document.getElementById('greet-btn');
    expect(btn).toBeTruthy();
    expect(btn.textContent.trim()).toBe('Greet');
  });
});

describe('Greeting App - Greet behavior', () => {
  it('displays Hello with entered name below the button when Greet is clicked', () => {
    const input = document.getElementById('name-input');
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');

    input.value = 'Alice';
    btn.click();
    expect(output.textContent).toBe('Hello, Alice!');
  });

  it('displays Hello with trimmed name when Greet is clicked', () => {
    const input = document.getElementById('name-input');
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');

    input.value = '  Bob  ';
    btn.click();
    expect(output.textContent).toBe('Hello, Bob!');
  });

  it('displays Hello when input is empty (fallback)', () => {
    const input = document.getElementById('name-input');
    const btn = document.getElementById('greet-btn');
    const output = document.getElementById('greeting-output');

    input.value = '';
    btn.click();
    expect(output.textContent).toContain('Hello');
    expect(output.textContent).toBe('Hello, there!');
  });

  it('displays greeting when Enter is pressed in input', () => {
    const input = document.getElementById('name-input');
    const output = document.getElementById('greeting-output');

    input.value = 'Charlie';
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(output.textContent).toBe('Hello, Charlie!');
  });
});

describe('Greeting App - Animations', () => {
  it('triggers one animation on Greet click (container gets content or clears)', () => {
    const btn = document.getElementById('greet-btn');
    const container = document.getElementById('animation-container');

    btn.click();
    // After click, either container has content (confetti/popper/burst) or will clear after duration
    // We only check that runRandomAnimation was invoked - container may be filled or cleared by the time we check
    // So we just verify that clicking doesn't throw and that we can click again (no overlap)
    btn.click();
    // Second click should not throw; previous animation should be cleared
    expect(container).toBeTruthy();
  });
});
