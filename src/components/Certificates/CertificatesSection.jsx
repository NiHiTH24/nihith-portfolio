import { useEffect, useState } from 'react'

import { motion } from 'framer-motion'

import occ from '../../assets/images/occ.jpg'
import oci from '../../assets/images/oci.jpg'
import lingua from '../../assets/images/lingua.jpg'

function CertificatesSection() {
  const certificates = [
    occ,
    oci,
    lingua,
  ]

  const [active, setActive] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) =>
        prev === certificates.length - 1
          ? 0
          : prev + 1
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="certificates"
      className="
        min-h-screen

        flex
        flex-col
        items-center
        justify-center

        px-10
        py-24

        relative
        z-10

        overflow-hidden
      "
    >
      <motion.h1
        initial={{ opacity: 0, y: 80 }}

        whileInView={{
          opacity: 1,
          y: 0,
        }}

        transition={{ duration: 1 }}

        className="
          text-6xl
          font-bold
          mb-24

          bg-gradient-to-r
          from-cyan-400
          to-purple-500

          bg-clip-text
          text-transparent
        "
      >
        Certificates
      </motion.h1>

      <div
        className="
          relative

          w-full
          h-[550px]

          flex
          items-center
          justify-center
        "
      >
        {certificates.map((certificate, index) => {
          const position =
            (index - active + certificates.length) %
            certificates.length

          let x = 0
          let scale = 1
          let opacity = 1
          let rotate = 0
          let zIndex = 30

          if (position === 0) {
            x = 0
            scale = 1
            opacity = 1
            rotate = 0
            zIndex = 30
          }

          else if (position === 1) {
            x = 420
            scale = 0.78
            opacity = 0.45
            rotate = 10
            zIndex = 20
          }

          else {
            x = -420
            scale = 0.78
            opacity = 0.45
            rotate = -10
            zIndex = 20
          }

          return (
            <motion.img
              key={index}

              src={certificate}

              alt="certificate"

              animate={{
                x,
                scale,
                opacity,
                rotate,
              }}

              transition={{
                duration: 1,
                ease: 'easeInOut',
              }}

              whileHover={{
                scale:
                  position === 0
                    ? 1.03
                    : 0.82,
              }}

              className="
                absolute

                w-[720px]
                h-[440px]

                object-cover

                rounded-[32px]

                glass-morphism

                p-2

                shadow-2xl
              "

              style={{
                zIndex,
              }}
            />
          )
        })}
      </div>
    </section>
  )
}

export default CertificatesSection