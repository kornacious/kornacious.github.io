// Shared outbound destinations. HTML retains working links without JavaScript.
const project = 'https://github.com/kornacious/liberty-city-vr';
const links = {
  source: project,
  setup: `${project}/blob/main/tools/setup/README.md`,
  releaseNotes: `${project}/blob/main/CHANGELOG.md#0916--release-candidate`,
  changelog: `${project}/blob/main/CHANGELOG.md`,
  launcherReleaseNotes: `${project}/blob/main/tools/LAUNCHER_CHANGELOG.md#120`,
  launcherChangelog: `${project}/blob/main/tools/LAUNCHER_CHANGELOG.md`,
  platforms: `${project}/blob/main/docs/PLATFORMS.md`,
  credits: `${project}#credits-and-acknowledgments`,
  unflatvr: 'https://unflatvr.com/game/quest/liberty-city-vr-kornacious/',
};
document.querySelectorAll('[data-link]').forEach((link) => {
  if (links[link.dataset.link]) link.href = links[link.dataset.link];
});

// Each gallery has independent state. Only its current image is requested.
const viewer = document.querySelector('#image-viewer');
const viewerImage = viewer.querySelector('.viewer-image');
const viewerCaption = viewer.querySelector('.viewer-caption');
const viewerCount = viewer.querySelector('.viewer-count');
let activeGallery = null;

function showViewerImage() {
  const { data, index } = activeGallery;
  const shot = data.images[index];
  viewer.querySelector('#viewer-title').textContent = data.title;
  viewerImage.src = shot.src;
  viewerImage.alt = shot.alt;
  viewerCaption.textContent = shot.alt;
  viewerCount.textContent = `${index + 1} / ${data.images.length}`;
  viewer.querySelector('.viewer-original').href = shot.src;
}

function stepGallery(state, direction) {
  state.index = (state.index + direction + state.data.images.length) % state.data.images.length;
  const shot = state.data.images[state.index];
  state.image.src = shot.src;
  state.image.alt = shot.alt;
  state.open.href = shot.src;
  state.caption.textContent = shot.alt;
  state.count.textContent = `${state.index + 1} / ${state.data.images.length}`;
  if (viewer.open && activeGallery === state) showViewerImage();
}

document.querySelectorAll('[data-gallery]').forEach((element) => {
  const data = screenshotGalleries[element.dataset.gallery];
  if (!data?.images.length) return;
  const state = {
    data, index: 0,
    image: element.querySelector('img'),
    open: element.querySelector('.gallery-open'),
    caption: element.querySelector('.gallery-caption'),
    count: element.querySelector('.gallery-count'),
  };
  element.querySelector('.gallery-controls').hidden = false;
  element.querySelectorAll('[data-step]').forEach((button) => {
    button.disabled = data.images.length < 2;
    button.addEventListener('click', () => stepGallery(state, Number(button.dataset.step)));
  });
  element.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    stepGallery(state, event.key === 'ArrowLeft' ? -1 : 1);
  });
  state.open.addEventListener('click', (event) => {
    // Preserve modified-click navigation and the direct-image fallback.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof viewer.showModal !== 'function') return;
    event.preventDefault();
    activeGallery = state;
    showViewerImage();
    viewer.showModal();
  });
  state.image.addEventListener('error', () => {
    state.count.textContent = `${state.index + 1} / ${data.images.length} — Image unavailable`;
  });
});

viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
viewer.querySelectorAll('[data-step]').forEach((button) => {
  button.addEventListener('click', () => stepGallery(activeGallery, Number(button.dataset.step)));
});
viewer.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  stepGallery(activeGallery, event.key === 'ArrowLeft' ? -1 : 1);
});
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => {
  activeGallery = null;
  viewerImage.removeAttribute('src');
});
viewerImage.addEventListener('error', () => {
  viewerCaption.textContent = 'This image could not load. Try another screenshot or open the original.';
});
