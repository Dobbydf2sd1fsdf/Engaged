document.addEventListener('contextmenu', (event) => {
  if (event.target instanceof Element && event.target.closest('input, textarea, [contenteditable="true"]')) {
    return;
  }
  event.preventDefault();
});

const developerToolKeys = new Set(['i', 'j', 'c']);
document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const viewSource = key === 'u' && (event.ctrlKey || (event.metaKey && event.altKey));
  const developerTools = developerToolKeys.has(key) &&
    ((event.ctrlKey && event.shiftKey) || (event.metaKey && event.altKey));

  if (key === 'f12' || viewSource || developerTools) {
    event.preventDefault();
  }
}, { capture: true });
