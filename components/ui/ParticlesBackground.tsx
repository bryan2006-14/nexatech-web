"use client";

import { useEffect, useMemo, useState } from "react";
import Particles from "@tsparticles/react";
import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

export function ParticlesBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const initializeParticles = async () => {
      try {
        await loadSlim(tsParticles);

        if (mounted) {
          setReady(true);
        }
      } catch (error) {
        console.error("Error al iniciar tsParticles:", error);
      }
    };

    void initializeParticles();

    return () => {
      mounted = false;
    };
  }, []);

  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: {
        enable: false,
      },

      background: {
        color: {
          value: "transparent",
        },
      },

      fpsLimit: 60,

      detectRetina: true,

      particles: {
        number: {
          value: 35,
          density: {
            enable: true,
          },
        },

        color: {
          value: ["#3b82f6", "#22d3ee", "#34d399"],
        },

        links: {
          enable: true,
          color: "#3b82f6",
          distance: 140,
          opacity: 0.12,
          width: 1,
        },

        move: {
          enable: true,
          speed: 0.35,
          direction: "none",
          random: true,
          straight: false,
          outModes: {
            default: "out",
          },
        },

        opacity: {
          value: {
            min: 0.08,
            max: 0.28,
          },
        },

        shape: {
          type: "circle",
        },

        size: {
          value: {
            min: 1,
            max: 3,
          },
        },
      },

      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "grab",
          },
        },

        modes: {
          grab: {
            distance: 130,
            links: {
              opacity: 0.25,
            },
          },
        },
      },
    }),
    []
  );

  if (!ready) {
    return null;
  }

  return (
    <Particles
      id="nexatech-particles"
      options={options}
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}