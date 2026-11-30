import "./Demo.scss";

const YOUTUBE_ID = "SSO-eB9Up0U";
const YOUTUBE_PARAMS = "autoplay=1&controls=0&mute=1&loop=1&playlist=" + YOUTUBE_ID;

function Demo() {
  return (
    <section className="section section-demo">
      <div className="iframe-container">
        <iframe
          title="Autoex showreel"
          src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?${YOUTUBE_PARAMS}`}
          frameBorder="0"
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
}

export default Demo;
