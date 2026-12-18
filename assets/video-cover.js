// Hides each video's .video-cover-img sibling once that video actually starts
// playing. Native poster images render stretched (ignoring object-fit) in
// some browsers, so a correctly-cropped <img> overlay is used instead.
document.querySelectorAll('video').forEach((video) => {
  const cover = video.nextElementSibling;
  if (!cover || !cover.classList.contains('video-cover-img')) return;

  const hide = () => cover.classList.add('is-hidden');

  if (!video.paused && video.readyState > 2) {
    hide();
  } else {
    video.addEventListener('playing', hide, { once: true });
  }
});
