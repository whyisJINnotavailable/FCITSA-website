function initNavigation(closeProfile) {
  const buttons = document.querySelectorAll('nav button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      closeProfile(false);
      for (const item of buttons) {
        const selected = button === item;
        if (selected) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
        document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
      }
    });
  }
}
