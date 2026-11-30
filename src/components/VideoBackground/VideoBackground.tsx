import "./VideoBackground.scss";

const YOUTUBE_ID = "SSO-eB9Up0U";

// A silent, looping reel with nothing to click: no player controls,
// keyboard, fullscreen, annotations or related videos.
const YOUTUBE_PARAMS = new URLSearchParams({
  autoplay: "1",
  mute: "1",
  loop: "1",
  playlist: YOUTUBE_ID,
  controls: "0",
  disablekb: "1",
  fs: "0",
  rel: "0",
  iv_load_policy: "3",
  playsinline: "1",
  modestbranding: "1",
}).toString();

interface VideoBackgroundProps {
  /** Load immediately (above the fold) instead of lazily. */
  eager?: boolean;
}

/**
 * Fills its positioned parent with the showreel, cover-style. The iframe is
 * oversized so the video covers the box and YouTube's title bar and logo land
 * outside the visible area; a shield on top swallows hover and clicks so the
 * player never shows its overlays.
 */
const VideoBackground = ({ eager = false }: VideoBackgroundProps) => (
  <div className="video-background" aria-hidden="true">
    <iframe
      title="Autoex showreel"
      src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?${YOUTUBE_PARAMS}`}
      loading={eager ? "eager" : "lazy"}
      allow="autoplay; encrypted-media"
      tabIndex={-1}
    ></iframe>
    <div className="video-shield"></div>
  </div>
);

export default VideoBackground;
