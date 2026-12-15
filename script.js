// JavaScript feature 1: filter the gallery by project category.
const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.project');
const status = document.querySelector('#filter-status');
filters.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let visible = 0;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    projects.forEach(project => {
      project.hidden = category !== 'all' && project.dataset.category !== category;
      if (!project.hidden) visible++;
    });
    status.textContent = `${visible} project${visible === 1 ? '' : 's'} shown.`;
  });
});
// JavaScript feature 2: open a larger image in an accessible modal.
const dialog = document.querySelector('#lightbox');
const largeImage = document.querySelector('#lightbox-image');
let lastButton;
document.querySelectorAll('.image-button').forEach(button => {
  button.addEventListener('click', () => {
    lastButton = button;
    const project = button.closest('.project');
    const image = button.querySelector('img');
    largeImage.src = image.currentSrc || image.src;
    largeImage.alt = image.alt;
    document.querySelector('#lightbox-title').textContent = project.querySelector('h3').textContent;
    document.querySelector('#lightbox-description').textContent = project.querySelector('.project-info > p:not(.meta)').textContent;
    dialog.showModal();
    document.querySelector('#close-lightbox').focus();
  });
});
document.querySelector('#close-lightbox').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { if (lastButton) lastButton.focus(); });
