import { useState, useCallback } from 'react'
import './App.css'

const ANIMATIONS = ['confetti', 'burst', 'glow']

function getRandomAnimation() {
  const index = Math.floor(Math.random() * ANIMATIONS.length)
  return ANIMATIONS[index]
}

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')
  const [activeAnimation, setActiveAnimation] = useState(null)
  const [animationKey, setAnimationKey] = useState(0)

  const handleGreet = useCallback(() => {
    const trimmed = name.trim()
    const finalName = trimmed || 'there'

    setGreeting(`Hello ${finalName}`)

    const nextAnimation = getRandomAnimation()
    setActiveAnimation(nextAnimation)
    setAnimationKey((key) => key + 1)
  }, [name])

  const handleAnimationEnd = useCallback(() => {
    setActiveAnimation(null)
  }, [])

  return (
    <div className="app-root">
      <div className="background-gradient" />

      <div className="app-container">
        <div className="card">
          <h1 className="title">Modern Greeting</h1>

          <label htmlFor="name-input" className="label">
            Enter Your Name
          </label>

          <input
            id="name-input"
            className="text-input"
            type="text"
            placeholder="Type your name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button
            type="button"
            className="greet-button"
            onClick={handleGreet}
          >
            Greet
          </button>

          {greeting && (
            <p className="greeting-text" aria-live="polite">
              {greeting}
            </p>
          )}
        </div>
      </div>

      {activeAnimation && (
        <AnimationLayer
          key={animationKey}
          animation={activeAnimation}
          onComplete={handleAnimationEnd}
        />
      )}
    </div>
  )
}

function AnimationLayer({ animation, onComplete }) {
  return (
    <div className={`animation-layer animation-${animation}`}>
      <div
        className="animation-core"
        onAnimationEnd={onComplete}
        aria-hidden="true"
      />
    </div>
  )
}

export default App
