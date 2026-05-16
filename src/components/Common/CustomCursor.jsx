import { useEffect, useState } from 'react'

function CustomCursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener('mousemove', moveCursor)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [])

  return (
    <>
      <div
        className="
          fixed
          top-0
          left-0

          w-2
          h-2

          rounded-full

          bg-white

          pointer-events-none

          z-[9999]
        "
        style={{
          transform: `translate(${position.x - 4}px, ${position.y - 4}px)`,
        }}
      />

      <div
        className="
          fixed
          top-0
          left-0

          w-10
          h-10

          rounded-full

          border
          border-white/30

          pointer-events-none

          z-[9998]

          transition-transform
          duration-150
        "
        style={{
          transform: `translate(${position.x - 20}px, ${position.y - 20}px)`,
        }}
      />
    </>
  )
}

export default CustomCursor