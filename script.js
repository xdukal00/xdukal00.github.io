const galleryControls = document.querySelector('#gallery-controls');

document.querySelectorAll('[data-screenshot-gallery]').forEach(gallery => {
  const slides = [...gallery.querySelectorAll('figure')];
  const interfaceElements = galleryControls.content.cloneNode(true);
  const stage = interfaceElements.querySelector('.gallery-stage');
  const controls = stage.querySelector('.gallery-controls');
  const count = interfaceElements.querySelector('.gallery-count');
  const status = interfaceElements.querySelector('.gallery-status');
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      slide.hidden = position !== current;
    });
    count.textContent = `${current + 1} / ${slides.length}`;
    status.textContent = `${slides[current].querySelector('figcaption').textContent}, ${current + 1} of ${slides.length}`;
  }

  controls.querySelector('.gallery-previous').addEventListener('click', () => showSlide(current - 1));
  controls.querySelector('.gallery-next').addEventListener('click', () => showSlide(current + 1));
  controls.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showSlide(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });

  gallery.classList.add('is-carousel');
  showSlide(0);
  stage.prepend(...slides);
  gallery.append(interfaceElements);
});

const chart = document.querySelector('.profile-chart');
const segmentButtons = [...chart.querySelectorAll('button[data-segment]')];
let hoveredSegment = '';
let focusedSegment = '';
let selectedSegment = '';

function highlightSegment() {
  chart.dataset.highlight = hoveredSegment || focusedSegment || selectedSegment;
}

chart.querySelectorAll('[data-segment]').forEach(segment => {
  segment.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hoveredSegment = segment.dataset.segment;
    highlightSegment();
  });
  segment.addEventListener('pointerleave', () => {
    hoveredSegment = '';
    highlightSegment();
  });
});

segmentButtons.forEach(button => {
  const { segment } = button.dataset;
  button.addEventListener('focus', () => {
    focusedSegment = segment;
    hoveredSegment = '';
    highlightSegment();
  });
  button.addEventListener('blur', () => {
    focusedSegment = '';
    highlightSegment();
  });
  button.addEventListener('click', () => {
    selectedSegment = selectedSegment === segment ? '' : segment;
    segmentButtons.forEach(control => {
      control.setAttribute('aria-pressed', String(control.dataset.segment === selectedSegment));
    });
    highlightSegment();
  });
  button.hidden = false;
});
