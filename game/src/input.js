// Keyboard and mouse: letters from tonight's jars go into the cauldron; Enter brews, Backspace
// undoes, Esc clears, ? spends an owl feather. Clicks on jars and buttons do the same.

export function bindInput(stage, handlers) {
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter') handlers.enter();
    else if (e.key === 'Backspace') handlers.back();
    else if (e.key === 'Escape') handlers.clear();
    else if (e.key === '?' || e.key === '/') handlers.hint();
    else if (/^[a-zA-Z]$/.test(e.key)) handlers.letter(e.key.toUpperCase());
    else { handlers.any(); return; }
    e.preventDefault();
  });
  stage.addEventListener('click', (e) => {
    const jar = e.target.closest('[data-letter]');
    if (jar) return handlers.letter(jar.dataset.letter);
    const act = e.target.closest('[data-act]');
    if (act) handlers.action(act.dataset.act);
  });
}
