import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function Navbar() {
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

  const [active, setActive] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition =
        window.scrollY + window.innerHeight / 2

      navItems.forEach((item) => {
        const section = document.getElementById(
          item.id
        )

        if (!section) return

        const offsetTop = section.offsetTop
        const offsetHeight = section.offsetHeight

        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + offsetHeight
        ) {
          setActive(item.id)
        }
      })
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      )
    }
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}

      className="
        fixed
        top-5
        left-1/2
        -translate-x-1/2
        z-50
      "
    >
      <div
        className="
          glass-morphism

          flex
          items-center
          gap-2

          px-4
          py-3

          relative
        "
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}

            className="
              relative

              px-5
              py-2

              text-white

              text-sm
              font-medium

              transition

              z-10

              flex
              items-center
              gap-2
            "
          >
            {active === item.id && (
              <motion.div
                layoutId="bubble"

                className="
                  absolute
                  inset-0

                  bg-white/10

                  rounded-full

                  border
                  border-white/10

                  backdrop-blur-xl

                  z-[-1]
                "

                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 25,
                }}
              />
            )}

            {item.label}
          </a>
        ))}
      </div>
    </motion.nav>
  )
}

export default Navbar