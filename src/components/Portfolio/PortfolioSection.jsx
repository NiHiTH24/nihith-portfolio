import { motion } from 'framer-motion'

import RevealSection from '../Common/RevealSection'

const projects = [
  {
    title: '🚖 Taxi Booking App',

    description:
      'A modern taxi booking application with booking system, futuristic UI, responsive layouts, animations, and smooth user experience.',

    image:
      'https://images.unsplash.com/photo-1556122071-e404eaedb77f?q=80&w=1400&auto=format&fit=crop',

    github:
      'https://github.com/NiHiTH24',
  },

  {
    title: '🏏 Gully GO Sports App',

    description:
      'A sports hosting and player management application built using Flutter with cricket match hosting, team management, modern UI, animations, and smooth interactions.',

    image:
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1400&auto=format&fit=crop',

    github:
      'https://github.com/NiHiTH24/gullygo',
  },

  {
    title: '🌐 Portfolio Website',

    description:
      'A futuristic developer portfolio featuring glassmorphism, animated cursor, particles, cinematic transitions, loading screens, and dark/light mode.',

    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop',

    github:
      'https://github.com/NiHiTH24',

    live:
      'https://nihith24.netlify.app',
  },
]

function PortfolioSection() {
  return (
    <RevealSection>
      <section
        id="portfolio"
        className="
          min-h-screen

          flex
          items-center
          justify-center

          px-6 md:px-10
          py-24

          relative
          z-10
        "
      >
        <div
          className="
            w-full
            max-w-7xl
          "
        >
          {/* TITLE */}

          <motion.h1
            initial={{
              opacity: 0,
              y: -50,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 1,
            }}

            className="
              text-4xl md:text-6xl

              font-bold

              text-center

              mb-20

              bg-gradient-to-r
              from-cyan-400
              to-purple-500

              bg-clip-text
              text-transparent
            "
          >
            🚀 Portfolio
          </motion.h1>

          {/* PROJECTS */}

          <div className="space-y-24">
            {projects.map(
              (project, index) => (
                <motion.div
                  key={index}

                  initial={{
                    opacity: 0,
                    y: 100,
                  }}

                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}

                  transition={{
                    duration: 1,
                    delay:
                      index * 0.2,
                  }}

                  className={`
                    grid
                    md:grid-cols-2

                    gap-12

                    items-center

                    ${
                      index % 2 !== 0
                        ? 'md:[&>*:first-child]:order-2'
                        : ''
                    }
                  `}
                >
                  {/* IMAGE */}

                  <motion.div
                    whileHover={{
                      scale: 1.03,
                    }}

                    className="
                      relative

                      group

                      glass-morphism

                      p-4

                      rounded-[32px]

                      overflow-hidden
                    "
                  >
                    {/* GLOW */}

                    <div
                      className="
                        absolute
                        inset-0

                        opacity-0
                        group-hover:opacity-100

                        transition-all
                        duration-500

                        bg-gradient-to-r
                        from-cyan-400/20
                        to-purple-500/20

                        blur-2xl
                      "
                    />

                    <img
                      src={project.image}

                      loading="lazy"

                      alt={project.title}

                      className="
                        relative
                        z-10

                        w-full

                        h-[240px]
                        md:h-[420px]

                        object-cover

                        rounded-[26px]

                        transition-all
                        duration-700

                        group-hover:scale-105
                      "
                    />

                    {/* FLOATING LABEL */}

                    <div
                      className="
                        absolute

                        top-6
                        left-6

                        z-20

                        px-5
                        py-2

                        rounded-full

                        bg-black/40

                        backdrop-blur-xl

                        border
                        border-white/10
                      "
                    >
                      <p
                        className="
                          text-sm

                          text-cyan-300

                          font-semibold
                        "
                      >
                        Featured Project
                      </p>
                    </div>
                  </motion.div>

                  {/* CONTENT */}

                  <div
                    className="
                      space-y-6

                      text-center
                      md:text-left
                    "
                  >
                    <motion.h2
                      whileHover={{
                        x: 10,
                      }}

                      className="
                        text-3xl md:text-5xl

                        font-bold
                      "
                    >
                      {project.title}
                    </motion.h2>

                    <p
                      className="
                        text-gray-400

                        text-base md:text-lg

                        leading-relaxed
                      "
                    >
                      {
                        project.description
                      }
                    </p>

                    {/* BUTTONS */}

                    <div
                      className="
                        flex

                        flex-wrap

                        gap-4

                        justify-center
                        md:justify-start
                      "
                    >
                      {/* GITHUB */}

                      <a
                        href={project.github}

                        target="_blank"

                        rel="noopener noreferrer"
                      >
                        <motion.button
                          whileHover={{
                            scale: 1.05,
                            y: -4,
                          }}

                          whileTap={{
                            scale: 0.95,
                          }}

                          className="
                            relative

                            overflow-hidden

                            glass-morphism

                            px-8
                            py-4

                            rounded-full

                            text-lg
                            font-semibold

                            transition-all
                            duration-300
                          "
                        >
                          <div
                            className="
                              absolute
                              inset-0

                              opacity-0
                              hover:opacity-100

                              transition-all
                              duration-500

                              bg-gradient-to-r
                              from-cyan-400/20
                              to-purple-500/20
                            "
                          />

                          <span className="relative z-10">
                            🐙 GitHub
                          </span>
                        </motion.button>
                      </a>

                      {/* LIVE DEMO ONLY FOR PORTFOLIO */}

                      {project.live && (
                        <a
                          href={project.live}

                          target="_blank"

                          rel="noopener noreferrer"
                        >
                          <motion.button
                            whileHover={{
                              scale: 1.05,
                              y: -4,
                            }}

                            whileTap={{
                              scale: 0.95,
                            }}

                            className="
                              relative

                              overflow-hidden

                              glass-morphism

                              px-8
                              py-4

                              rounded-full

                              text-lg
                              font-semibold

                              transition-all
                              duration-300
                            "
                          >
                            <div
                              className="
                                absolute
                                inset-0

                                opacity-0
                                hover:opacity-100

                                transition-all
                                duration-500

                                bg-gradient-to-r
                                from-cyan-400/20
                                to-purple-500/20
                              "
                            />

                            <span className="relative z-10">
                              🚀 Live Demo
                            </span>
                          </motion.button>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>
    </RevealSection>
  )
}

export default PortfolioSection