import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HandleSelector from './components/HandleSelector'
import FrameFinishSelector from './components/FrameFinishSelector'
import PreviewCanvas from './scene/PreviewCanvas'

export default function App() {
  const [activeHandle, setActiveHandle] = useState('handle1')
  const [frameFinish, setFrameFinish] = useState('silver')

  const handleResetPreview = () => {
    setActiveHandle('handle1')
    setFrameFinish('silver')
  }

  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <section className="hero" id="preview">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Custom shower solutions</p>

              <h1>Preview your shower door style before production</h1>

              <p className="hero-text">
                Explore a clean 3D preview with interchangeable handle options
                and premium metallic frame finishes designed for modern bathroom
                spaces.
              </p>

              <div className="hero-actions">
                <button className="primary-btn">Start Preview</button>
                <button className="secondary-btn">View Finishes</button>
              </div>
            </div>

            <div className="hero-preview">
              <div className="preview-placeholder">
                <PreviewCanvas
                  activeHandle={activeHandle}
                  frameFinish={frameFinish}
                />
              </div>

              <div className="preview-toolbar">
                <button
                  type="button"
                  className="reset-btn"
                  onClick={handleResetPreview}
                >
                  Reset preview
                </button>
              </div>

              <HandleSelector
                activeHandle={activeHandle}
                onChange={setActiveHandle}
              />

              <FrameFinishSelector
                frameFinish={frameFinish}
                onChange={setFrameFinish}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}