function Strip({ creator, partner, template, caption }) {
  return (
    <div className={`strip ${template}`}>
      <div className="strip-heading">
        together <span>♥</span>
      </div>
      <div className="strip-grid">
        {creator.map((photo, i) => (
          <div className="photo-row" key={i}>
            <div className="photo-slot">
              {photo ? (
                <img src={photo} alt={`First partner photo ${i + 1}`} />
              ) : (
                <span>you</span>
              )}
            </div>
            <div className="photo-slot">
              {partner?.[i] ? (
                <img src={partner[i]} alt={`Second partner photo ${i + 1}`} />
              ) : (
                <span>them</span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="strip-footer">
        {caption || 'little moments, forever memories'}
        <span>✳</span>
      </div>
    </div>
  )
}

export default Strip
