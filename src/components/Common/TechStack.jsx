import { motion } from 'framer-motion'

const techs = [
  '⚛️ React',

  '🎨 Tailwind',

  '📱 Flutter',

  '🔥 Firebase',

  '🐍 Python',

  '☕ Java',

  '🟨 JavaScript',

  '🐙 GitHub',

  '💻 VS Code',

  '🛠️ Git',
]

function TechStack() {
  return (
    <section
      className="
        relative
        z-10

        py-16

        overflow-hidden
      "
    >
      {/* TITLE */}

      <h2
        className="
          text-center

          text-3xl md:text-5xl

          font-bold

          mb-12

          bg-gradient-to-r
          from-cyan-400
          to-purple-500

          bg-clip-text
          text-transparent
        "
      >
        ⚡ Tech Stack
      </h2>

      {/* MARQUEE */}

      <div
        className="
          relative

          overflow-hidden
        "
      >
        <motion.div
          animate={{
            x: [
              '0%',
              '-50%',
            ],
          }}

          transition={{
            duration: 18,

            repeat: Infinity,

            ease: 'linear',
          }}

          className="
            flex

            gap-8

            whitespace-nowrap
          "
        >
          {[...techs, ...techs].map(
            (tech, index) => (
              <div
                key={index}

                className="
                  glass-morphism

                  px-8
                  py-5

                  rounded-full

                  text-lg md:text-2xl

                  font-semibold

                  hover:scale-110

                  transition-all
                  duration-300

                  cursor-default
                "
              >
                {tech}
              </div>
            )
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default TechStack