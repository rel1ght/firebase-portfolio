import Particles, { ParticlesProvider } from "@tsparticles/react"
import { loadSlim } from "@tsparticles/slim"
import { loadManualParticlesPlugin } from "@tsparticles/plugin-manual-particles"
import type {
  Engine,
  IParticlesOptions,
  ISourceOptions,
  RecursivePartial,
} from "@tsparticles/engine"

// manualParticles moved out of the coreengine into a plugin in v4;
// without registering it, the manually placed blobs in the options
// below are silently ignored and the layer renders nothing.
interface ManualParticleConfig {
  position?: { x: number; y: number }
  options?: RecursivePartial<IParticlesOptions>
}

// The plugin ships its options as an intersection type rather than
// extending ISourceOptions, so the one field it adds is declared here.
type HeroParticlesOptions = ISourceOptions & {
  manualParticles: ManualParticleConfig[]
}

// Must stay a stable module-level reference: ParticlesProvider throws
// if the init callback identity changes during the app lifecycle.
async function initParticles(engine: Engine): Promise<void> {
  await loadSlim(engine)
  await loadManualParticlesPlugin(engine)
}

export default function ParticlesSection() {
  return (
    <div className="particles-layer pointer-events-none absolute -left-20 m-0 hidden h-full w-[calc(100%+5rem)] p-0 lg:block">
      <ParticlesProvider init={initParticles}>
        <Particles
          id="tsparticles"
          className="absolute top-0 left-0 h-full w-full"
          options={configObj}
        />
      </ParticlesProvider>
    </div>
  )
}

const particleConfig: RecursivePartial<IParticlesOptions> = {
  size: {
    value: { max: 220, min: 20 },
    animation: {
      enable: true,
      speed: 3,
      sync: false,
    },
  },
  move: {
    enable: true,
    speed: 0.25,
    direction: "none",
    random: false,
    straight: false,
    outModes: { default: "bounce" },
  },
}

function sideParticle(x: number, y: number, size = 100): ManualParticleConfig {
  return {
    options: {
      move: {
        enable: true,
        speed: 0.01,
        direction: "none",
        random: false,
        straight: false,
        outModes: { default: "bounce" },
      },
      size: {
        value: { min: 80, max: size + 40 },
        animation: {
          enable: true,
          speed: 5,
          startValue: size,
          sync: false,
        },
      },
    },
    position: { x, y },
  }
}

function randomParticles(amount: number): ManualParticleConfig[] {
  const randomParticlesArray: ManualParticleConfig[] = []
  for (let i = 0; i < amount; i++) {
    randomParticlesArray.push({ options: particleConfig })
  }
  return randomParticlesArray
}

const configObj: HeroParticlesOptions = {
  fullScreen: { enable: false, zIndex: 0 },
  reduceDuplicates: true,
  particles: {
    number: {
      value: 0,
    },
    color: {
      value: "#282a36",
    },
    shape: {
      type: "circle",
    },
    opacity: {
      value: 1,
      random: false,
      animation: {
        enable: false,
        speed: 1,
        minimum: 0.1,
        sync: false,
      },
    },
    size: {
      value: 200,
      random: true,
      animation: {
        enable: true,
        speed: 10,
        minimum: 5,
        sync: false,
      },
    },
    links: {
      enable: false,
      distance: 160,
      color: "#282a36",
      opacity: 1,
      width: 1,
    },
    move: {
      enable: true,
      speed: 0.25,
      direction: "none",
      random: false,
      straight: false,
      outModes: { default: "bounce" },
    },
  },
  zLayers: 10,
  manualParticles: [
    sideParticle(-40, -100, 20),
    sideParticle(-20, -60, 120),
    sideParticle(-5, -5),
    sideParticle(-15, 0),
    sideParticle(-50, 11, 80),
    sideParticle(-70, 35, 100),
    sideParticle(-8, 45, 80),
    sideParticle(-10, 55),
    sideParticle(-10, 70, 60),
    sideParticle(-30, 80, 65),
    sideParticle(-50, 90, 110),
    sideParticle(-45, 100, 150),
    ...randomParticles(70),
  ],
  interactivity: {
    detect_on: "window",
    events: {
      onHover: {
        enable: true,
        mode: "none",
        parallax: { enable: true, force: 10000, smooth: 2 },
      },
      onClick: {
        enable: false,
        mode: "push",
      },
      resize: true,
    },
    modes: {
      grab: {
        distance: 400,
        line_linked: {
          opacity: 1,
        },
      },
      connect: { distance: 200, radius: 200 },

      bounce: {
        distance: 200,
      },
      bubble: {
        distance: 100,
        // size: 30,
        duration: 9,
        opacity: 0.01,
        // speed: 0.0001,
      },
      repulse: {
        distance: 100,
        duration: 1,
      },
      push: {
        particles_nb: 4,
      },
      remove: {
        particles_nb: 2,
      },
    },
  },
  fpsLimit: 60,
  detectRetina: true,
  pauseOnOutsideViewport: true,
}
