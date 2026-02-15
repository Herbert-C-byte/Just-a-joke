/* --- Script: DOM ready wrapper --- */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Sparkle Generator (skip if user prefers reduced motion) --- */
  function createSparkle() {
    const s = document.createElement("div");
    s.classList.add("sparkle");
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = 4 + Math.random() * 6 + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 10000);
  }
  if (!prefersReduced) setInterval(createSparkle, 300);

  /* --- Joke Lines + interactivity --- */
  const btn = document.getElementById("joke-btn");
  const copyBtn = document.getElementById("copy-btn");
  const joke = document.getElementById("joke");

  const lines = [
    "Smile — it looks ridiculously good on you.",
    "Fun fact: you're officially way cooler than you think.",
    "If happiness had a loading bar, yours is at 99% now.",
    "Warning: this website may cause excessive smiling 😄",
    "You're doing better than you realize. I promise.",
    "Today's forecast: 100% chance of smiles.",
    "You've got that inexplicable glow — keep it up!",
    "Small wins matter. Celebrate the tiny victories.",
    "Here's a secret: you make ordinary days better.",
    "Pro tip: take a deep breath. Now smile."
  ];

  function showJoke(text) {
    joke.textContent = text;
    try { localStorage.setItem('lastJoke', text); } catch (e) {}
    copyBtn.disabled = !text;
  }

  // Load saved last joke
  try {
    const saved = localStorage.getItem('lastJoke');
    if (saved) showJoke(saved);
  } catch (e) {}

  btn.addEventListener("click", () => {
    const r = Math.floor(Math.random() * lines.length);
    showJoke(lines[r]);
    // small visual feedback
    btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 260 });
  });

  // Keyboard shortcut: press 'j' to get a joke
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'j' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      btn.click();
    }
  });

  // Copy-to-clipboard
  copyBtn.addEventListener('click', async () => {
    const text = joke.textContent;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const original = copyBtn.textContent;
      copyBtn.textContent = 'Copied!';
      setTimeout(() => { copyBtn.textContent = original; }, 1400);
    } catch (e) {
      // fallback: select and prompt
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      try { document.execCommand('copy'); } catch (e) {}
      textarea.remove();
    }
  });

});
