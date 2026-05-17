import { motion } from 'framer-motion'

import {
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa'

import RevealSection from '../Common/RevealSection'

function ContactSection() {
  return (
    <RevealSection>
      <section
        id="contact"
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
            glass-morphism

            p-8 md:p-16

            w-full
            max-w-5xl

            rounded-[40px]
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

              mb-16

              bg-gradient-to-r
              from-cyan-400
              to-purple-500

              bg-clip-text
              text-transparent
            "
          >
            📩 Contact
          </motion.h1>

          {/* INPUTS */}

          <div className="space-y-6">
            <motion.input
              whileFocus={{
                scale: 1.02,
              }}

              type="text"

              placeholder="Your Name"

              className="
                w-full

                p-5

                rounded-2xl

                bg-white/5

                border
                border-white/10

                outline-none

                backdrop-blur-lg
              "
            />

            <motion.input
              whileFocus={{
                scale: 1.02,
              }}

              type="email"

              placeholder="Your Email"

              className="
                w-full

                p-5

                rounded-2xl

                bg-white/5

                border
                border-white/10

                outline-none

                backdrop-blur-lg
              "
            />

            <motion.textarea
              whileFocus={{
                scale: 1.02,
              }}

              rows="6"

              placeholder="Your Message"

              className="
                w-full

                p-5

                rounded-2xl

                bg-white/5

                border
                border-white/10

                outline-none

                backdrop-blur-lg
              "
            />

            {/* BUTTON */}

            <motion.button
              whileHover={{
                scale: 1.05,
              }}

              whileTap={{
                scale: 0.95,
              }}

              className="
                glass-morphism

                px-10
                py-4

                rounded-full

                text-lg
                font-semibold

                hover:bg-cyan-400/20

                transition-all
                duration-300
              "
            >
              📨 Send Message
            </motion.button>
          </div>

          {/* SOCIALS */}

          <div
            className="
              flex

              justify-center

              gap-8

              mt-16
            "
          >
            {/* LINKEDIN */}

            <a
              href="https://www.linkedin.com/in/nihith-chavalam-44a93128b/"

              target="_blank"

              rel="noopener noreferrer"
            >
              <motion.div
                whileHover={{
                  scale: 1.12,
                  rotate: 8,
                }}

                whileTap={{
                  scale: 0.9,
                }}

                className="
                  glass-morphism

                  w-20
                  h-20

                  rounded-full

                  flex
                  items-center
                  justify-center

                  text-4xl

                  text-[#0A66C2]
                "
              >
                <FaLinkedin />
              </motion.div>
            </a>

            {/* GITHUB */}

            <a
              href="https://github.com/NiHiTH24"

              target="_blank"

              rel="noopener noreferrer"
            >
              <motion.div
                whileHover={{
                  scale: 1.12,
                  rotate: -8,
                }}

                whileTap={{
                  scale: 0.9,
                }}

                className="
                  glass-morphism

                  w-20
                  h-20

                  rounded-full

                  flex
                  items-center
                  justify-center

                  text-4xl

                  text-white
                "
              >
                <FaGithub />
              </motion.div>
            </a>
          </div>
        </div>
      </section>
    </RevealSection>
  )
}

export default ContactSection