import { motion } from 'framer-motion'

import BubbleButton from '../Common/BubbleButton'

function ContactSection() {
  return (
    <section
      id="contact"
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-10
        py-24
        relative
        z-10
      "
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}

        whileInView={{
          opacity: 1,
          y: 0,
        }}

        transition={{ duration: 1 }}

        className="
          glass-morphism

          p-16

          w-full
          max-w-4xl
        "
      >
        <h1
          className="
            text-6xl
            font-bold
            text-center
            mb-12

            bg-gradient-to-r
            from-cyan-400
            to-purple-500

            bg-clip-text
            text-transparent
          "
        >
          📩 Contact
        </h1>

        {/* INPUTS */}

        <div className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"

            className="
              w-full
              p-4
              rounded-2xl

              bg-white/5

              border
              border-white/10

              outline-none
            "
          />

          <input
            type="email"
            placeholder="Your Email"

            className="
              w-full
              p-4
              rounded-2xl

              bg-white/5

              border
              border-white/10

              outline-none
            "
          />

          <textarea
            rows="5"
            placeholder="Your Message"

            className="
              w-full
              p-4
              rounded-2xl

              bg-white/5

              border
              border-white/10

              outline-none
            "
          />

          <BubbleButton href="#">
            📨 Send Message
          </BubbleButton>
        </div>

        {/* SOCIALS */}

        <div
          className="
            flex
            justify-center
            gap-8

            mt-14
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
                scale: 1.1,
              }}

              whileTap={{
                scale: 0.95,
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
              "
            >
              💼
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
                scale: 1.1,
              }}

              whileTap={{
                scale: 0.95,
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
              "
            >
              🐙
            </motion.div>
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default ContactSection