import {
  motion,
  useScroll,
  useSpring,
} from 'framer-motion'

function ScrollProgress() {
  const { scrollYProgress } =
    useScroll()

  const scaleX = useSpring(
    scrollYProgress,

    {
      stiffness: 120,
      damping: 30,
      restDelta: 0.001,
    }
  )

  return (
    <>
      {/* GLOW */}

      <motion.div
        style={{
          scaleX,
        }}

        className="
          fixed
          top-0
          left-0

          right-0

          h-[6px]

          origin-left

          z-[9999]

          bg-gradient-to-r
          from-cyan-400
          via-blue-500
          to-purple-500

          shadow-[0_0_25px_#22d3ee]
        "
      />

      {/* EXTRA BLUR */}

      <motion.div
        style={{
          scaleX,
        }}

        className="
          fixed
          top-0
          left-0

          right-0

          h-[12px]

          origin-left

          z-[9998]

          bg-cyan-400/40

          blur-xl
        "
      />
    </>
  )
}

export default ScrollProgress