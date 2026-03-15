import { handleOptions } from '../data/handleOptions'

export default function HandleSelector({ activeHandle, onChange }) {
  return (
    <div className="selector-block" id="finishes">
      <div className="selector-header">
        <p className="selector-kicker">Handle styles</p>
        <h3>Select a handle</h3>
      </div>

      <div className="option-grid">
        {handleOptions.map((option) => {
          const isActive = activeHandle === option.id

          return (
            <button
              key={option.id}
              type="button"
              className={`option-card handle-image-card ${isActive ? 'is-active' : ''}`}
              onClick={() => onChange(option.id)}
            >
              <img
                src={option.image}
                alt={option.label}
                className="handle-preview-image"
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}