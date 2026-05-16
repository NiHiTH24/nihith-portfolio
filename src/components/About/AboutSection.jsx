import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function AboutSection() {
  const currentYear = new Date().getFullYear()

  const age = currentYear - 2006

  const skills = [
    {
      name: '🐍 Python',
      value: 80,
    },
    {
      name: '⚡ JavaScript',
      value: 66,
    },
    {
      name: '☕ Java',
      value: 96,
    },
    {
      name: '🌐 HTML',
      value: 76,
    },
  ]

  const [animatedValues, setAnimatedValues] =
    useState(
      skills.map(() => 0)
    )

  useEffect(() => {
    const intervals = skills.map((skill, index) => {
      return setInterval(() => {
        setAnimatedValues((prev) => {
          const updated = [...prev]

          if (updated[index] < skill.value) {
            updated[index] += 1
          }

          return updated
        })
      }, 20)
    })

    return () =>
      intervals.forEach((interval) =>
        clearInterval(interval)
      )
  }, [])

  return (
    <section
      id="about"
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
          mb-20

          bg-gradient-to-r
          from-cyan-400
          to-purple-500

          bg-clip-text
          text-transparent
        "
      >
        👨‍💻 About Me
      </motion.h1>

      <div
        className="
          grid
          lg:grid-cols-2
          gap-12
        "
      >
        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -100 }}

          whileInView={{
            opacity: 1,
            x: 0,
          }}

          transition={{ duration: 1 }}

          className="
            glass-morphism
            p-10
          "
        >
          <h2
            className="
              text-4xl
              font-bold
              mb-6
            "
          >
            🚀 I&apos;m Chavalam Nihith a software engineer
          </h2>

          <p
            className="
              text-gray-300
              leading-relaxed
              text-lg
              mb-10
            "
          >
            To obtain a challenging role in an
            esteemed organization that offers
            opportunities to enhance my skills in
            computer science and software engineering.

            I aim to develop proficiency in the
            technical skills required for a software
            engineer through hands-on experience and
            continuous learning.
          </p>

          <div
            className="
              grid
              md:grid-cols-2
              gap-6
            "
          >
            <div className="space-y-4">
              <p>
                🎂{' '}
                <span className="text-cyan-400">
                  Birthday :
                </span>{' '}
                19 Jan 2006
              </p>

              <p>
                🧠{' '}
                <span className="text-cyan-400">
                  Age :
                </span>{' '}
                {age}
              </p>

              <p>
                🌍{' '}
                <span className="text-cyan-400">
                  Website :
                </span>{' '}
                nihith24.netlify.app
              </p>

              <p>
                📧{' '}
                <span className="text-cyan-400">
                  Email :
                </span>{' '}
                nihith6989@gmail.com
              </p>
            </div>

            <div className="space-y-4">
              <p>
                🎓{' '}
                <span className="text-cyan-400">
                  Degree :
                </span>{' '}
                BTech-CSE
              </p>

              <p>
                📱{' '}
                <span className="text-cyan-400">
                  Phone :
                </span>{' '}
                +91 8328566989
              </p>

              <p>
                📍{' '}
                <span className="text-cyan-400">
                  City :
                </span>{' '}
                Vijayawada
              </p>

              <p>
                💼{' '}
                <span className="text-cyan-400">
                  Freelance :
                </span>{' '}
                Available
              </p>
            </div>
          </div>

          <button
            className="
              glass-morphism

              mt-10

              px-8
              py-4

              rounded-full
            "
          >
            💻 Hire Me
          </button>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 100 }}

          whileInView={{
            opacity: 1,
            x: 0,
          }}

          transition={{ duration: 1 }}

          className="
            glass-morphism
            p-10
          "
        >
          <h2
            className="
              text-4xl
              font-bold
              mb-10
            "
          >
            ⚡ Skills
          </h2>

          <div className="space-y-8">
            {skills.map((skill, index) => (
              <div key={index}>
                <div
                  className="
                    flex
                    justify-between
                    mb-3
                  "
                >
                  <span>{skill.name}</span>

                  <span>
                    {animatedValues[index]}%
                  </span>
                </div>

                <div
                  className="
                    w-full
                    h-3
                    bg-white/10
                    rounded-full
                    overflow-hidden
                  "
                >
                  <motion.div
                    initial={{ width: 0 }}

                    whileInView={{
                      width: `${skill.value}%`,
                    }}

                    transition={{
                      duration: 1.5,
                    }}

                    className="
                      h-full

                      bg-gradient-to-r
                      from-cyan-400
                      to-purple-500

                      rounded-full
                    "
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection