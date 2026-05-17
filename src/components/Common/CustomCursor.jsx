import {
  useEffect,
  useState,
} from 'react'

function CustomCursor() {
  const [position, setPosition] =
    useState({
      x: 0,
      y: 0,
    })

  const [isHovering, setIsHovering] =
    useState(false)

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    const handleMouseEnter = () => {
      setIsHovering(true)
    }

    const handleMouseLeave = () => {
      setIsHovering(false)
    }

    const hoverElements =
      document.querySelectorAll(
        'a, button, .glass-morphism'
      )

    hoverElements.forEach((element) => {
      element.addEventListener(
        'mouseenter',
        handleMouseEnter
      )

      element.addEventListener(
        'mouseleave',
        handleMouseLeave
      )
    })

    window.addEventListener(
      'mousemove',
      moveCursor
    )

    return () => {
      window.removeEventListener(
        'mousemove',
        moveCursor
      )

      hoverElements.forEach((element) => {
        element.removeEventListener(
          'mouseenter',
          handleMouseEnter
        )

        element.removeEventListener(
          'mouseleave',
          handleMouseLeave
        )
      })
    }
  }, [])

  return (
    <>
      {/* CENTER DOT */}

      <div
        className={`
          fixed
          top-0
          left-0

          rounded-full

          pointer-events-none

          z-[9999]

          transition-all
          duration-150

          ${
            isHovering
              ? `
                w-4
                h-4

                bg-cyan-300

                shadow-[0_0_20px_#22d3ee]
              `
              : `
                w-2
                h-2

                bg-white
              `
          }
        `}
        style={{
          transform: `translate(${
            position.x -
            (isHovering ? 8 : 4)
          }px, ${
            position.y -
            (isHovering ? 8 : 4)
          }px)`,
        }}
      />

      {/* OUTER RING */}

      <div
        className={`
          fixed
          top-0
          left-0

          rounded-full

          pointer-events-none

          z-[9998]

          transition-all
          duration-300

          backdrop-blur-md

          ${
            isHovering
              ? `
                w-20
                h-20

                border
                border-cyan-300/60

                bg-cyan-400/10

                shadow-[0_0_40px_#22d3ee]
              `
              : `
                w-10
                h-10

                border
                border-white/30
              `
          }
        `}
        style={{
          transform: `translate(${
            position.x -
            (isHovering ? 40 : 20)
          }px, ${
            position.y -
            (isHovering ? 40 : 20)
          }px)`,
        }}
      />

      {/* GLOW TRAIL */}

      <div
        className="
          fixed
          top-0
          left-0

          w-24
          h-24

          rounded-full

          bg-cyan-400/10

          blur-2xl

          pointer-events-none

          z-[9997]

          transition-all
          duration-500
        "
        style={{
          transform: `translate(${
            position.x - 48
          }px, ${
            position.y - 48
          }px)`,
        }}
      />
    </>
  )
}

export default CustomCursor