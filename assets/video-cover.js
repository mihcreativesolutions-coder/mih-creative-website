// Most videos look fine from their true first frame. A couple of source
// clips open on a black frame, though, so those are marked with
// data-seek-start in the HTML and nudged forward here once their metadata
// loads, so the paused/not-yet-playing frame the browser shows natively
// isn't black. Everything else plays from time 0 untouched.
document.querySelectorAll('video[data-seek-start]').forEach((video) => {
  const seekToContent = () => {
    const duration = video.duration || 0;
    const offset = Math.min(1.5, duration * 0.3 || 1.5);
    if (offset > 0) {
      try {
        video.currentTime = offset;
      } catch (err) {
        // ignore — some browsers disallow seeking before user interaction
      }
    }
  };

  if (video.readyState >= 1) {
    seekToContent();
  } else {
    video.addEventListener('loadedmetadata', seekToContent, { once: true });
  }
});
