/* The photos and example records change only when the visitor chooses. */
(() => {
  'use strict';

  const gallery = document.querySelector('[data-gallery]');
  if (gallery) {
    const photos = [...gallery.querySelectorAll('figure')];
    const controls = gallery.querySelector('.gallery-controls');
    let current = 0;
    controls.addEventListener('click', event => {
      const button = event.target.closest('[data-direction]');
      if (!button) return;
      current = (current + Number(button.dataset.direction) + photos.length) % photos.length;
      photos.forEach((photo, index) => { photo.hidden = index !== current; });
    });
    controls.hidden = false;
  }

  const journey = document.querySelector('[data-journey]');
  if (journey) {
    const choices = [...journey.querySelectorAll('button[aria-controls]')];
    const examples = choices.map(button => document.getElementById(button.getAttribute('aria-controls')));
    if (!examples.every(Boolean)) return;

    function selectRecord(selected) {
      choices.forEach((choice, index) => {
        choice.setAttribute('aria-pressed', String(index === selected));
        examples[index].hidden = index !== selected;
      });
    }

    choices.forEach((button, index) => {
      button.disabled = false;
      button.addEventListener('click', () => selectRecord(index));
    });
    selectRecord(0);
    journey.setAttribute('data-ready', '');
  }
})();
