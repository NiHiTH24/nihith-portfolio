import { motion } from 'framer-motion'

import taxi from '../../assets/images/taxi.jpg'

function PortfolioSection() {
  const projects = [
    {
      title: '🏏 Gully GO',

      description:
        'A modern sports match hosting application where users can create local cricket, football, and volleyball matches with smooth UI and interactive experience.',

      image:
        'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e',

      github:
        'https://github.com/NiHiTH24/gullygo',
    },

    {
      title: '🚕 Taxi Booking App',

      description:
        'A futuristic taxi booking application featuring modern UI design, booking flow, responsive layouts, and premium user experience.',

      image: taxi,

      github:
        'https://github.com/NiHiTH24/Radham-Taxi-App',
    },

    {
      title: '🤖 GAN Image Generator',

      description:
        'An AI-based synthetic image generation project using GAN architecture with image generation pipelines, model training, and evaluation systems.',

      image:
        'https://images.unsplash.com/photo-1677442136019-21780ecad995',

      github:
        'https://github.com/NiHiTH24',
    },
  ]

  return (
    <section
      id="portfolio"
      className="
        min-h-screen
        px-10
        py-24
        relative
        z-10
      "
    >
      <motion.h1
        initial={{ opacity: 0, y: 80 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{ duration: 1 }}

        className="
          text-6xl
          font-bold
          text-center
          mb-24

          bg-gradient-to-r
          from-cyan-400
          to-purple-500

          bg-clip-text
          text-transparent
        "
      >
        🚀 Portfolio
      </motion.h1>

      <div className="space-y-24">
        {projects.map((project, index) => (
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
            }}

            className={`
              grid
              lg:grid-cols-2
              gap-12
              items-center

              ${
                index % 2 !== 0
                  ? 'lg:grid-flow-col-dense'
                  : ''
              }
            `}
          >
            {/* IMAGE */}

            <motion.div
              whileHover={{
                scale: 1.03,
              }}

              className={`
                ${
                  index % 2 !== 0
                    ? 'lg:col-start-2'
                    : ''
                }
              `}
            >
              <div
                className="
                  glass-morphism
                  p-3
                  rounded-[35px]
                  overflow-hidden
                  shadow-2xl
                "
              >
                <img
                  src={project.image}
                  alt={project.title}

                  className="
                    w-full
                    h-[400px]

                    object-cover

                    rounded-[25px]
                  "
                />
              </div>
            </motion.div>

            {/* TEXT */}

            <motion.div
              initial={{
                opacity: 0,
                x:
                  index % 2 === 0
                    ? 100
                    : -100,
              }}

              whileInView={{
                opacity: 1,
                x: 0,
              }}

              transition={{
                duration: 1,
              }}

              className={`
                ${
                  index % 2 !== 0
                    ? 'lg:col-start-1'
                    : ''
                }
              `}
            >
              <div
                className="
                  glass-morphism
                  p-10
                  rounded-[35px]
                "
              >
                <h2
                  className="
                    text-5xl
                    font-bold
                    mb-6

                    bg-gradient-to-r
                    from-cyan-400
                    to-purple-500

                    bg-clip-text
                    text-transparent
                  "
                >
                  {project.title}
                </h2>

                <p
                  className="
                    text-gray-300
                    text-lg
                    leading-relaxed
                  "
                >
                  {project.description}
                </p>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button
                    className="
                      glass-morphism

                      mt-8

                      px-8
                      py-4

                      rounded-full

                      hover:scale-105

                      transition
                    "
                  >
                    🔗 View Project
                  </button>
                </a>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default PortfolioSection