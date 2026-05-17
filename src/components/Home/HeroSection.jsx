import { motion } from 'framer-motion'

import Tilt from 'react-parallax-tilt'

import { TypeAnimation } from 'react-type-animation'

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

        px-6 md:px-10

        pt-32 md:pt-0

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

          gap-14 md:gap-16

          items-center
        "
      >
        {/* LEFT SIDE */}

        <motion.div
          initial={{
            opacity: 0,
            x: -100,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          transition={{
            duration: 1,
          }}

          className="
            space-y-8

            text-center
            md:text-left

            order-2 md:order-1
          "
        >
          <p
            className="
              text-cyan-400

              text-sm md:text-xl

              tracking-[5px]

              uppercase
            "
          >
            Hello, my name is
          </p>

          <h1
            className="
              text-5xl md:text-7xl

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

          {/* TYPING */}

          <div
            className="
              text-xl md:text-3xl

              font-semibold

              text-gray-300

              h-[50px]
            "
          >
            <TypeAnimation
              sequence={[
                'Software Engineer',
                2000,

                'Flutter Developer',
                2000,

                'Frontend Developer',
                2000,

                'UI/UX Designer',
                2000,
              ]}

              wrapper="span"

              speed={40}

              repeat={Infinity}
            />
          </div>

          <p
            className="
              text-gray-400

              text-base md:text-lg

              leading-relaxed

              max-w-2xl

              mx-auto md:mx-0
            "
          >
            I&apos;m a student whose
            expertise is creating modern
            websites, UI/UX experiences,
            graphic design, Flutter
            applications, and many more.
          </p>

          <div
            className="
              flex

              justify-center
              md:justify-start
            "
          >
            <BubbleButton href="#portfolio">
              🚀 View Portfolio
            </BubbleButton>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{
            opacity: 0,
            x: 100,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          transition={{
            duration: 1,
          }}

          className="
            flex
            justify-center

            order-1 md:order-2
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

                p-3 md:p-4

                rounded-[30px] md:rounded-[40px]
              "
            >
              <img
                src={me}
                alt="Nihith"

                className="
                  w-[260px] md:w-[350px]

                  h-[360px] md:h-[500px]

                  object-cover

                  rounded-[24px] md:rounded-[30px]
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