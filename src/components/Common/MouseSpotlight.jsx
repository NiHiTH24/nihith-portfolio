import {
  useEffect,
  useState,
} from 'react'

function MouseSpotlight() {
  const [position, setPosition] =
    useState({
      x: 0,
      y: 0,
    })

  useEffect(() => {
    const updateMouse = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener(
      'mousemove',
      updateMouse
    )

    return () => {
      window.removeEventListener(
        'mousemove',
        updateMouse
      )
    }
  }, [])

  return (
    <div
      className="
        fixed
        inset-0

        pointer-events-none

        z-[1]

        transition-all
        duration-200
      "
      style={{
        background: `
          radial-gradient(
            600px at ${position.x}px ${position.y}px,
            rgba(34,211,238,0.10),
            transparent 70%
          )
        `,
      }}
    />
  )
}

export default MouseSpotlight