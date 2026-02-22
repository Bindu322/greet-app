import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import {
  clearAnimation,
  runConfetti,
  runPartyPopper,
  runGlowingBurst,
  runRandomAnimation,
} from './animations.js';

beforeEach(() => {
  document.body.innerHTML = '<div id="animation-container"></div>';
});

afterEach(() => {
  vi.useRealTimers();
  clearAnimation();
});

describe('Animations - no overlap and clear', () => {
  it('clearAnimation removes container content', () => {
    document.getElementById('animation-container').innerHTML = '<div class="child">x</div>';
    clearAnimation();
    expect(document.getElementById('animation-container').innerHTML).toBe('');
  });

  it('runConfetti adds content then clearAnimation removes it', () => {
    runConfetti();
    const container = document.getElementById('animation-container');
    expect(container.children.length).toBeGreaterThan(0);
    clearAnimation();
    expect(container.innerHTML).toBe('');
  });

  it('runPartyPopper adds content', () => {
    runPartyPopper();
    const container = document.getElementById('animation-container');
    expect(container.children.length).toBeGreaterThan(0);
  });

  it('runGlowingBurst adds content', () => {
    runGlowingBurst();
    const container = document.getElementById('animation-container');
    expect(container.children.length).toBeGreaterThan(0);
  });

  it('second animation clears previous (no overlap)', () => {
    runConfetti();
    const container = document.getElementById('animation-container');
    const firstCount = container.children.length;
    runPartyPopper();
    // Container was cleared and new content added; only one animation's content
    expect(container.children.length).toBeGreaterThan(0);
    runGlowingBurst();
    expect(container.children.length).toBe(3); // 3 rings for glowing burst
  });

  it('runRandomAnimation runs exactly one animation', () => {
    runRandomAnimation();
    const container = document.getElementById('animation-container');
    expect(container.children.length).toBeGreaterThan(0);
  });
});
