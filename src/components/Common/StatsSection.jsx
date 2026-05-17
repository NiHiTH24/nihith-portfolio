import { motion } from 'framer-motion'

import { CountUp } from 'use-count-up'

import RevealSection from './RevealSection'

const stats = [
  {
    number: 10,
    suffix: '+',

    title: 'Projects',
    emoji: '🚀',
  },

  {
    number: 3,
    suffix: '',

    title: 'Certifications',
    emoji: '📜',
  },

  {
    number: 8.5,
    suffix: '',

    title: 'CGPA',
    emoji: '🎓',
  },

  {
    number: 2,
    suffix: '+',

    title: 'Apps Built',
    emoji: '📱',
  },
]

function StatsSection() {
  return (
    <RevealSection>
      <section
        className="
          relative
          z-10

          py-24

          px-6 md:px-10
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
          📊 Achievements
        </motion.h1>

        {/* STATS */}

        <div
          className="
            grid

            grid-cols-2
            md:grid-cols-4

            gap-8

            max-w-7xl

            mx-auto
          "
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}

              initial={{
                opacity: 0,
                y: 80,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 1,
                delay:
                  index * 0.15,
              }}

              whileHover={{
                y: -10,
                scale: 1.03,
              }}

              className="
                glass-morphism

                rounded-[30px]

                p-8

                text-center

                relative

                overflow-hidden
              "
            >
              {/* EMOJI */}

              <div
                className="
                  text-5xl

                  mb-6
                "
              >
                {stat.emoji}
              </div>

              {/* NUMBER */}

              <motion.h2
                initial={{
                  scale: 0,
                }}

                whileInView={{
                  scale: 1,
                }}

                transition={{
                  duration: 0.6,
                  delay:
                    index * 0.15,
                }}

                className="
                  text-4xl md:text-5xl

                  font-black

                  mb-3

                  bg-gradient-to-r
                  from-cyan-400
                  to-purple-500

                  bg-clip-text
                  text-transparent
                "
              >
                <CountUp
                  isCounting
                  end={stat.number}
                  duration={2.5}
                />

                {stat.suffix}
              </motion.h2>

              {/* TITLE */}

              <p
                className="
                  text-gray-400

                  text-lg md:text-xl
                "
              >
                {stat.title}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </RevealSection>
  )
}

export default StatsSection