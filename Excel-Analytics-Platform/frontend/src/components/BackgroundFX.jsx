import Particles from 'react-tsparticles'
import { loadFull } from 'tsparticles'

export default function BackgroundFX() {
  const particlesInit = async (engine) => { await loadFull(engine) }
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b1020] via-[#0d1430] to-[#0a0d1d]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(99,102,241,.25),transparent_60%)] animate-tilt"></div>
      <div className="absolute inset-0 bg-[radial-gradient(50%_40%_at_80%_20%,rgba(168,85,247,.25),transparent_60%)] animate-float"></div>
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_10%,rgba(59,130,246,.25),transparent_60%)] animate-float"></div>

      {/* Particles */}
      <Particles
        className="absolute inset-0"
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: false,
          background: { color: 'transparent' },
          fpsLimit: 60,
          particles: {
            number: { value: 60, density: { enable: true, area: 800 } },
            color: { value: '#c4b5fd' },
            links: { enable: true, color: '#6366f1', distance: 140, opacity: .3, width: 1 },
            move: { enable: true, speed: 1, outModes: { default: 'bounce' } },
            size: { value: { min: 1, max: 2 } },
            opacity: { value: 0.35 },
          },
          detectRetina: true
        }}
      />

      {/* Overlays */}
      <div className="grid-overlay"></div>
      <div className="noise"></div>
    </div>
  )
}
