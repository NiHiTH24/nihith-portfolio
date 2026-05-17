function ParticlesBackground() {
  return (
    <div
      className="
        fixed
        inset-0

        overflow-hidden

        pointer-events-none

        z-10
      "
    >
      {[...Array(40)].map((_, index) => (
        <div
          key={index}

          className="
            absolute

            w-2
            h-2

            rounded-full

            bg-cyan-300

            opacity-70

            shadow-[0_0_20px_#22d3ee]

            animate-ping
          "

          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,

            animationDuration: `${
              Math.random() * 3 + 2
            }s`,

            animationDelay: `${
              Math.random() * 5
            }s`,
          }}
        />
      ))}
    </div>
  )
}

export default ParticlesBackground