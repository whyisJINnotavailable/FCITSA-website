const member = {
  name: 'Alex Tan',
  student: 'DEMO2026001',
  number: 'FCITSA-0001',
  position: 'Member',
  joined: '01 January 2026',
  validity: '31 December 2027',
  status: 'Active'
};

function initProfile() {
  const labels = {
    name: 'Full Name', student: 'Student ID', number: 'Membership Number',
    position: 'Position', joined: 'Joined Date', validity: 'Valid Until', status: 'Membership Status'
  };
  const avatar = document.querySelector('#avatar');
  const overlay = document.querySelector('#overlay');
  const card = document.querySelector('#card');
  const description = document.querySelector('#card-description');
  const main = document.querySelector('main');

  for (const field of card.querySelectorAll('[data-field]')) {
    field.textContent = member[field.dataset.field];
  }
  for (const [key, label] of Object.entries(labels)) {
    const term = document.createElement('dt');
    term.textContent = label;
    const value = document.createElement('dd');
    value.textContent = member[key];
    if (key === 'status') value.dataset.status = member.status;
    document.querySelector('.details dl').append(term, value);
    if (key !== 'name' && key !== 'joined') {
      const field = document.createElement('span');
      const caption = document.createElement('small');
      caption.textContent = label;
      field.append(caption, member[key]);
      if (key === 'status') field.dataset.status = member.status;
      card.querySelector('.credentials').append(field);
    }
  }

  function flip(back) {
    card.setAttribute('aria-pressed', String(back));
    description.textContent = back
      ? 'Back. Demo QR placeholder. Scan to verify membership. Student ID ' + member.student + '. Joined ' + member.joined
      : 'Front. FCITSA Membership Card. ' + member.name + '. ' + member.status;
  }
  flip(false);
  card.onclick = () => flip(card.getAttribute('aria-pressed') !== 'true');

  function close(restore = true) {
    if (overlay.hidden) return;
    overlay.hidden = true;
    main.inert = false;
    avatar.setAttribute('aria-expanded', 'false');
    if (restore) avatar.focus({preventScroll: true});
  }
  avatar.onclick = () => {
    if (!overlay.hidden) return close();
    overlay.hidden = false;
    main.inert = true;
    avatar.setAttribute('aria-expanded', 'true');
    card.focus({preventScroll: true});
  };
  document.addEventListener('click', event => {
    if (!event.target.closest('#profile, #avatar, nav button')) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
  return close;
}

