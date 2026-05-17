import { motion } from 'framer-motion'

import RevealSection from '../Common/RevealSection'

function AboutSection() {
  const birthYear = 2006

  const currentYear =
    new Date().getFullYear()

  const age =
    currentYear - birthYear

  const skills = [
    {
      name: 'Python',
      value: 80,
    },

    {
      name: 'JavaScript',
      value: 66,
    },

    {
      name: 'Java',
      value: 96,
    },

    {
      name: 'HTML',
      value: 76,
    },
  ]

  return (
    <RevealSection>
      <section
        id="about"
        className="
          min-h-screen

          flex
          items-center
          justify-center

          px-6 md:px-10
          py-20

          relative
          z-10
        "
      >
        <div
          className="
            glass-morphism

            p-8 md:p-14

            rounded-[40px]

            w-full
            max-w-7xl
          "
        >
          {/* TITLE */}

          <motion.h1
            initial={{
              opacity: 0,
              y: -40,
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

              mb-14

              text-center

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
              md:grid-cols-2

              gap-16
            "
          >
            {/* LEFT */}

            <div className="space-y-6">
              <h2
                className="
                  text-2xl md:text-4xl

                  font-bold
                "
              >
                I&apos;m Chavalam Nihith
              </h2>

              <p
                className="
                  text-gray-400

                  leading-relaxed

                  text-base md:text-lg
                "
              >
                To obtain a challenging
                role in an esteemed
                organization that offers
                opportunities to enhance
                my skills in computer
                science and software
                engineering.
              </p>

              <div
                className="
                  grid
                  sm:grid-cols-2

                  gap-4
                "
              >
                <div>
                  🎂 Birthday:
                  <span className="text-cyan-400">
                    {' '}
                    19 Jan 2006
                  </span>
                </div>

                <div>
                  🎯 Age:
                  <span className="text-cyan-400">
                    {' '}
                    {age}
                  </span>
                </div>

                <div>
                  🌐 Website:
                  <span className="text-cyan-400">
                    {' '}
                    nihith24.netlify.app
                  </span>
                </div>

                <div>
                  📧 Email:
                  <span className="text-cyan-400">
                    {' '}
                    nihith6989@gmail.com
                  </span>
                </div>

                <div>
                  🎓 Degree:
                  <span className="text-cyan-400">
                    {' '}
                    BTech-CSE
                  </span>
                </div>

                <div>
                  📱 Phone:
                  <span className="text-cyan-400">
                    {' '}
                    +91 8328566989
                  </span>
                </div>

                <div>
                  📍 City:
                  <span className="text-cyan-400">
                    {' '}
                    Vijayawada
                  </span>
                </div>

                <div>
                  💼 Freelance:
                  <span className="text-cyan-400">
                    {' '}
                    Available
                  </span>
                </div>
              </div>

              {/* SKILLS */}

              <div className="space-y-6 pt-6">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div
                      className="
                        flex
                        justify-between

                        mb-2
                      "
                    >
                      <span>
                        {skill.name}
                      </span>

                      <span>
                        {skill.value}%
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
                        initial={{
                          width: 0,
                        }}

                        whileInView={{
                          width: `${skill.value}%`,
                        }}

                        transition={{
                          duration: 1.5,
                        }}

                        className="
                          h-full

                          rounded-full

                          bg-gradient-to-r
                          from-cyan-400
                          to-purple-500
                        "
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}

            <div className="space-y-10">
              {/* EDUCATION */}

              {[
                {
                  year: '2009 - 2021',

                  title:
                    '🏫 High School',

                  text:
                    'Graduated from Vijayarani English Medium High School with 10 CGPA.',
                },

                {
                  year: '2021 - 2023',

                  title:
                    '📚 Intermediate',

                  text:
                    'Completed Intermediate at Narayana Junior College with 965/1000.',
                },

                {
                  year:
                    '2023 - Present',

                  title:
                    '💻 BTech in CSE',

                  text:
                    'Currently studying at KL University in 3rd Year with 8.5 CGPA.',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}

                  initial={{
                    opacity: 0,
                    x: 80,
                  }}

                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}

                  transition={{
                    duration: 1,
                    delay:
                      index * 0.2,
                  }}

                  className="
                    glass-morphism

                    p-6

                    rounded-3xl
                  "
                >
                  <p
                    className="
                      text-cyan-400

                      mb-2
                    "
                  >
                    {item.year}
                  </p>

                  <h3
                    className="
                      text-2xl

                      font-bold

                      mb-3
                    "
                  >
                    {item.title}
                  </h3>

                  <p className="text-gray-400">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </RevealSection>
  )
}

export default AboutSection