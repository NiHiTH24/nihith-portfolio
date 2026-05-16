import { motion } from 'framer-motion'

function BubbleButton({
  children,
  href,
}) {
  return (
    <a href={href}>
      <motion.button
        whileHover={{
          scale: 1.05,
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

          text-white

          group
        "
      >
        <motion.div
          className="
            absolute

            inset-0

            bg-white/10

            opacity-0

            group-hover:opacity-100

            transition

            rounded-full
          "

          initial={{
            scale: 0,
          }}

          whileHover={{
            scale: 1.5,
          }}

          transition={{
            duration: 0.5,
          }}
        />

        <span className="relative z-10">
          {children}
        </span>
      </motion.button>
    </a>
  )
}

export default BubbleButton