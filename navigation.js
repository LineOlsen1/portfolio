document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
  const toggle = dropdown.querySelector('.nav-toggle');
  const submenu = dropdown.querySelector('.nav-submenu');
  let openedWithToggle = false;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    submenu.hidden = !open;
    if (!open) openedWithToggle = false;
  }

  toggle.hidden = false;

  toggle.addEventListener('click', () => {
    openedWithToggle = submenu.hidden;
    setOpen(openedWithToggle);
  });

  dropdown.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') setOpen(true);
  });

  dropdown.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !openedWithToggle &&
        !submenu.contains(document.activeElement)) {
      setOpen(false);
    }
  });

  dropdown.addEventListener('focusout', event => {
    if (!dropdown.contains(event.relatedTarget) && !dropdown.matches(':hover')) setOpen(false);
  });

  document.addEventListener('pointerdown', event => {
    if (!dropdown.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || submenu.hidden) return;
    if (dropdown.contains(document.activeElement)) toggle.focus();
    setOpen(false);
  });
});
