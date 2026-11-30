import "./Demo.scss";

const YOUTUBE_ID = "SSO-eB9Up0U";

// A silent, looping background showreel with nothing to click:
// no player controls, keyboard, fullscreen, annotations or related videos.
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

function Demo() {
  return (
    <section className="section section-demo">
      <div className="iframe-container">
        <iframe
          title="Autoex showreel"
          src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?${YOUTUBE_PARAMS}`}
          loading="lazy"
          allow="autoplay; encrypted-media"
          tabIndex={-1}
        ></iframe>
        {/* Blocks hover and clicks so YouTube never shows its title bar, logo or pause overlay. */}
        <div className="iframe-shield" aria-hidden="true"></div>
      </div>
    </section>
  );
}

export default Demo;
