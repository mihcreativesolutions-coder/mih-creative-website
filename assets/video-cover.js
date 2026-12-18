// Seeks every video to a short offset into its first frame of real content as
// soon as its metadata loads, so the paused/not-yet-playing frame the browser
// shows natively isn't a black opening frame. No separate poster image is
// used — the video's own rendered frame (which correctly respects
// object-fit) is what's shown.
document.querySelectorAll('video').forEach((video) => {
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
