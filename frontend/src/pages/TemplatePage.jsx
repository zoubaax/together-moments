import { useNavigate } from 'react-router-dom'
import { useStripDraft } from '../features/strips/useStripDraft'
export default function TemplatePage() {
  const { draft, setDraft } = useStripDraft()
  const navigate = useNavigate()
  return (
    <section className="workspace">
      <div className="eyebrow">FIRST, PICK YOUR LOOK</div>
      <h1>Your story, your strip.</h1>
      <p>Choose the frame for your shared little moments.</p>
      <div className="template-grid">
        {[
          ['classic', 'Classic strip', 'A timeless photo booth keepsake'],
          ['postcard', 'Love note', 'A warm postcard feel'],
        ].map(([id, name, detail]) => (
          <button
            key={id}
            className={`template-card ${draft.template === id ? 'selected' : ''}`}
            onClick={() => setDraft({ ...draft, template: id })}
          >
            <div className={`mini-strip ${id}`}>
              <div>♥</div>
              <div className="mini-grid">
                {Array.from({ length: 8 }, (_, i) => (
                  <span key={i} />
                ))}
              </div>
              <small>together</small>
            </div>
            <strong>{name}</strong>
            <span>{detail}</span>
          </button>
        ))}
      </div>
      <button className="primary" onClick={() => navigate('/capture')}>
        Continue
      </button>
    </section>
  )
}
