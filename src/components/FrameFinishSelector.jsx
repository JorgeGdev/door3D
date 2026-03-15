import { frameFinishOptions } from '../data/frameFinishOptions'

export default function FrameFinishSelector({ frameFinish, onChange }) {
  return (
    <div className="selector-block finish-selector-block">
      <div className="selector-header">
        <p className="selector-kicker">Frame finishes</p>
        <h3>Select a finish</h3>
      </div>

      <div className="finish-grid">
        {frameFinishOptions.map((finish) => {
          const isActive = frameFinish === finish.id

          return (
            <button
              key={finish.id}
              type="button"
              className={`finish-card ${isActive ? 'is-active' : ''}`}
              onClick={() => onChange(finish.id)}
            >
              <span
                className="finish-swatch"
                style={{ backgroundColor: finish.color }}
              />
              <span className="finish-label">{finish.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}