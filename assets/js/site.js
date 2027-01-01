// Closes the Install menu when you click elsewhere or press Escape. The menu opens without this script.
const menu = document.querySelector('.top details');
addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
});
