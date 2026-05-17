import { useEffect, useState } from 'react'

import {
  motion,
  AnimatePresence,
} from 'framer-motion'

import {
  FiMenu,
  FiX,
} from 'react-icons/fi'

const navItems = [
  {
    id: 'home',
    label: '🏠 Home',
  },

  {
    id: 'about',
    label: '👨‍💻 About',
  },

  {
    id: 'certificates',
    label: '📜 Certificates',
  },

  {
    id: 'portfolio',
    label: '🚀 Portfolio',
  },

  {
    id: 'contact',
    label: '📩 Contact',
  },
]

function Navbar() {
  const [activeSection, setActiveSection] =
    useState('home')

  const [menuOpen, setMenuOpen] =
    useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(
        (item) =>
          document.getElementById(item.id)
      )

      sections.forEach((section) => {
        if (!section) return

        const rect =
          section.getBoundingClientRect()

        if (
          rect.top <= 200 &&
          rect.bottom >= 200
        ) {
          setActiveSection(section.id)
        }
      })
    }

    window.addEventListener(
      'scroll',
      handleScroll
    )

    return () =>
      window.removeEventListener(
        'scroll',
        handleScroll
      )
  }, [])

  return (
    <>
      {/* DESKTOP NAVBAR */}

      <motion.nav
        initial={{
          y: -100,
          opacity: 0,
        }}

        animate={{
          y: 0,
          opacity: 1,
        }}

        transition={{
          duration: 1,
        }}

        className="
          hidden md:flex

          fixed
          top-6
          left-1/2

          -translate-x-1/2

          z-50

          glass-morphism

          px-8
          py-4

          rounded-full

          gap-6
        "
      >
        {navItems.map((item) => (
          <a
            key={item.id}

            href={`#${item.id}`}

            className="
              relative

              px-4
              py-2

              font-medium

              transition-all
              duration-300
            "
          >
            {/* ACTIVE BUBBLE */}

            {activeSection === item.id && (
              <motion.div
                layoutId="bubble"

                transition={{
                  type: 'spring',
                  bounce: 0.3,
                  duration: 0.6,
                }}

                className="
                  absolute
                  inset-0

                  rounded-full

                  bg-cyan-400/20

                  border
                  border-cyan-300/20
                "
              />
            )}

            <span className="relative z-10">
              {item.label}
            </span>
          </a>
        ))}
      </motion.nav>

      {/* MOBILE TOPBAR */}

      <div
        className="
          md:hidden

          fixed
          top-5
          left-1/2

          -translate-x-1/2

          z-50

          glass-morphism

          w-[92%]

          px-6
          py-4

          rounded-full

          flex
          items-center
          justify-between
        "
      >
        {/* LOGO */}

        <h1
          className="
            text-lg
            font-bold

            bg-gradient-to-r
            from-cyan-400
            to-purple-500

            bg-clip-text
            text-transparent
          "
        >
          NIHITH
        </h1>

        {/* MENU BUTTON */}

        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }

          className="
            text-2xl
          "
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              x: '100%',
            }}

            animate={{
              x: 0,
            }}

            exit={{
              x: '100%',
            }}

            transition={{
              duration: 0.5,
            }}

            className="
              md:hidden

              fixed
              top-0
              right-0

              w-[280px]
              h-screen

              z-40

              glass-morphism

              backdrop-blur-2xl

              flex
              flex-col

              items-center
              justify-center

              gap-8
            "
          >
            {navItems.map((item) => (
              <a
                key={item.id}

                href={`#${item.id}`}

                onClick={() =>
                  setMenuOpen(false)
                }

                className="
                  text-2xl

                  font-semibold

                  transition-all
                  duration-300

                  hover:text-cyan-400
                "
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar