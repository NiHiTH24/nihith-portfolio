import './loader.css'

function Loader() {
  return (
    <div
      className="
        fixed
        inset-0

        z-[9999]

        bg-[#030712]

        flex
        flex-col
        items-center
        justify-center

        overflow-hidden
      "
    >
      {/* BACKGROUND GLOW */}

      <div className="background-glow" />

      {/* JELLY CORE */}

      <div className="jelly-wrapper">
        {/* OUTER PULSE */}

        <div className="pulse-ring pulse1" />

        <div className="pulse-ring pulse2" />

        {/* JELLY BALL */}

        <div className="jelly-ball">
          <div className="inner-shine" />
        </div>
      </div>

      {/* TEXT */}

      <h1 className="loader-text">
        PORTFOLIO
      </h1>
    </div>
  )
}

export default Loader