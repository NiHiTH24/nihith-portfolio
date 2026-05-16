import { motion } from 'framer-motion'

import Tilt from 'react-parallax-tilt'

import me from '../../assets/images/me.jpg'

import BubbleButton from '../Common/BubbleButton'

function HeroSection() {
  return (
    <section
      id="home"
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-10
        relative
        z-10
      "
    >
      <div
        className="
          max-w-7xl
          w-full

          grid
          md:grid-cols-2
          gap-16

          items-center
        "
      >
        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}

          className="space-y-8"
        >
          <p
            className="
              text-cyan-400
              text-xl
              tracking-[6px]
              uppercase
            "
          >
            Hello, my name is
          </p>

          <h1
            className="
              text-7xl
              font-bold
              leading-tight

              bg-gradient-to-r
              from-white
              via-cyan-300
              to-purple-400

              bg-clip-text
              text-transparent
            "
          >
            Nihith Chavalam
          </h1>

          <h2
            className="
              text-3xl
              text-gray-300
              font-semibold
            "
          >
            I&apos;m a Software Engineer
          </h2>

          <p
            className="
              text-gray-400
              text-lg
              leading-relaxed
              max-w-2xl
            "
          >
            I&apos;m a student whose expertise is
            creating modern websites, UI/UX
            experiences, graphic design, Flutter
            applications, and many more.
          </p>

          <BubbleButton href="#portfolio">
            🚀 View Portfolio
          </BubbleButton>
        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}

          className="
            flex
            justify-center
          "
        >
          <Tilt
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}

            perspective={1200}

            scale={1.03}

            transitionSpeed={1500}

            gyroscope={true}
          >
            <div
              className="
                glass-morphism

                p-4

                rounded-[40px]
              "
            >
              <img
                src={me}
                alt="Nihith"

                className="
                  w-[350px]
                  h-[500px]

                  object-cover

                  rounded-[30px]
                "
              />
            </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection