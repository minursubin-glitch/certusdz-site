const originals = document.querySelector('#certus-original-player');
if (originals) {
  const choices = [...document.querySelectorAll('.review-playlist-choices button')];
  const title = document.getElementById('certus-original-title');

  function selectClip(choice) {
    if (choice.getAttribute('aria-pressed') === 'true') return;
    for (const button of choices) {
      button.setAttribute('aria-pressed', String(button === choice));
    }
    originals.poster = choice.dataset.clipPoster;
    originals.src = choice.dataset.clipSrc;
    title.textContent = choice.textContent;
  }

  function selectFromHash() {
    const choice = choices.find(button => `#${button.id}` === location.hash);
    if (choice) selectClip(choice);
  }

  for (const choice of choices) {
    choice.addEventListener('click', () => {
      selectClip(choice);
      history.replaceState(null, '', `#${choice.id}`);
    });
  }
  window.addEventListener('hashchange', selectFromHash);
  window.addEventListener('popstate', selectFromHash);
  selectFromHash();
}
