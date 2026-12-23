initNavigation(initProfile());

// Rename data-placeholder to data-image in index.html once each asset is available.
for (const slot of document.querySelectorAll('[data-image]')) {
  const image = new Image();
  image.alt = '';
  image.onload = () => slot.replaceChildren(image);
  image.src = 'assets/images/' + slot.dataset.image;
}

