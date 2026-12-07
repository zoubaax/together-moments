import { useNavigate } from 'react-router-dom'
export default function HomePage() {
  const navigate = useNavigate()
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">A PHOTO BOOTH FOR TWO, FROM ANYWHERE</div>
          <h1>
            Make a memory <em>together.</em>
          </h1>
          <p>
            Take your photos, send a link to your person, and let them complete
            your strip whenever they’re ready.
          </p>
          <button
            className="primary large"
            onClick={() => navigate('/templates')}
          >
            Make a photo strip
          </button>
          <div className="hero-small">Just the two of you</div>
        </div>
        <div className="hero-art">
          <div className="art-heart">♥</div>
          <div className="art-strip">
            <div className="art-title">together ♥</div>
            <div className="art-frames">
              <div>you</div>
              <div>them</div>
              <div>you</div>
              <div>them</div>
              <div>you</div>
              <div>them</div>
            </div>
            <div className="art-caption">our little moments</div>
          </div>
          <span className="art-script">made with love</span>
        </div>
      </section>
      <section className="steps">
        <div>
          <b>01</b>
          <h3>Take your photos</h3>
          <p>Choose a look and capture four little moments.</p>
        </div>
        <div>
          <b>02</b>
          <h3>Send your link</h3>
          <p>Your person can join from wherever they are.</p>
        </div>
        <div>
          <b>03</b>
          <h3>See yourselves together</h3>
          <p>They match your poses and complete the strip.</p>
        </div>
      </section>
    </>
  )
}
