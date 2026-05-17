import {
  motion,
  AnimatePresence,
} from 'framer-motion'

import { useState } from 'react'

import { useTheme } from '../../context/ThemeContext'

function ThemeToggle() {
  const {
    darkMode,
    toggleTheme,
  } = useTheme()

  const [transitioning, setTransitioning] =
    useState(false)

  const handleTheme = () => {
    setTransitioning(true)

    setTimeout(() => {
      toggleTheme()
    }, 300)

    setTimeout(() => {
      setTransitioning(false)
    }, 1200)
  }

  return (
    <>
      {/* RADIAL TRANSITION */}

      <AnimatePresence>
        {transitioning && (
          <motion.div
            initial={{
              clipPath:
                'circle(0% at calc(100% - 56px) calc(100% - 56px))',
            }}

            animate={{
              clipPath:
                'circle(150% at calc(100% - 56px) calc(100% - 56px))',
            }}

            exit={{
              opacity: 0,
            }}

            transition={{
              duration: 1,
              ease: [0.83, 0, 0.17, 1],
            }}

            className={`
              fixed
              inset-0

              z-[998]

              backdrop-blur-md

              ${
                darkMode
                  ? 'bg-[#030712]'
                  : 'bg-[#e2e8f0]'
              }
            `}
          />
        )}
      </AnimatePresence>

      {/* BUTTON */}

      <motion.button
        onClick={handleTheme}

        whileHover={{
          scale: 1.08,
        }}

        whileTap={{
          scale: 0.92,
        }}

        className={`
          fixed

          bottom-8
          right-8

          z-[999]

          w-14
          h-14

          rounded-full

          flex
          items-center
          justify-center

          text-2xl

          transition-all
          duration-500

          backdrop-blur-xl

          border

          shadow-2xl

          ${
            darkMode
              ? `
                bg-white/10
                border-white/10
                text-white
              `
              : `
                bg-black/10
                border-black/10
                text-black
              `
          }
        `}
      >
        <motion.div
          key={darkMode ? 'dark' : 'light'}

          initial={{
            rotate: -90,
            opacity: 0,
            scale: 0.7,
          }}

          animate={{
            rotate: 0,
            opacity: 1,
            scale: 1,
          }}

          transition={{
            duration: 0.5,
          }}
        >
          {darkMode ? '🌙' : '☀️'}
        </motion.div>
      </motion.button>
    </>
  )
}

export default ThemeToggle