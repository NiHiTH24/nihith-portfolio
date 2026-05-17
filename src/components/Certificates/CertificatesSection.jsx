import {
  motion,
  AnimatePresence,
} from 'framer-motion'

import { useEffect, useState } from 'react'

import occ from '../../assets/images/occ.jpg'

import oci from '../../assets/images/oci.jpg'

import lingua from '../../assets/images/lingua.jpg'

import RevealSection from '../Common/RevealSection'

const certificates = [
  {
    image: occ,
    title: 'Oracle Cloud Certificate',
  },

  {
    image: oci,
    title: 'Oracle Infrastructure',
  },

  {
    image: lingua,
    title: 'Lingua Skills',
  },
]

function CertificatesSection() {
  const [activeIndex, setActiveIndex] =
    useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev ===
        certificates.length - 1
          ? 0
          : prev + 1
      )
    }, 3500)

    return () =>
      clearInterval(interval)
  }, [])

  return (
    <RevealSection>
      <section
        id="certificates"
        className="
          min-h-screen

          flex
          items-center
          justify-center

          px-6 md:px-10
          py-24

          relative
          z-10
        "
      >
        <div
          className="
            w-full
            max-w-7xl

            flex
            flex-col
            items-center
          "
        >
          {/* TITLE */}

          <motion.h1
            initial={{
              opacity: 0,
              y: -50,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 1,
            }}

            className="
              text-4xl md:text-6xl

              font-bold

              mb-20

              text-center

              bg-gradient-to-r
              from-cyan-400
              to-purple-500

              bg-clip-text
              text-transparent
            "
          >
            📜 Certificates
          </motion.h1>

          {/* CAROUSEL */}

          <div
            className="
              relative

              w-full
              max-w-5xl

              h-[300px] md:h-[550px]

              flex
              items-center
              justify-center
            "
          >
            <AnimatePresence mode="wait">
              {certificates.map(
                (
                  certificate,
                  index
                ) => {
                  const position =
                    (index -
                      activeIndex +
                      certificates.length) %
                    certificates.length

                  let styles = ''

                  if (position === 0) {
                    styles = `
                      scale-100
                      z-30
                      opacity-100
                      translate-x-0
                    `
                  }

                  else if (
                    position === 1
                  ) {
                    styles = `
                      scale-75
                      z-20
                      opacity-50

                      translate-x-[180px]
                      md:translate-x-[350px]

                      rotate-12
                    `
                  }

                  else {
                    styles = `
                      scale-75
                      z-10
                      opacity-50

                      -translate-x-[180px]
                      md:-translate-x-[350px]

                      -rotate-12
                    `
                  }

                  return (
                    <motion.div
                      key={index}

                      initial={{
                        opacity: 0,
                        scale: 0.5,
                      }}

                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}

                      transition={{
                        duration: 0.8,
                      }}

                      className={`
                        absolute

                        transition-all
                        duration-700

                        ${styles}
                      `}
                    >
                      <div
                        className="
                          glass-morphism

                          p-3 md:p-5

                          rounded-[30px]
                        "
                      >
                        <img
                          src={
                            certificate.image
                          }

                          alt={
                            certificate.title
                          }

                          className="
                            w-[240px]
                            md:w-[600px]

                            h-[180px]
                            md:h-[400px]

                            object-cover

                            rounded-[24px]
                          "
                        />

                        <h2
                          className="
                            mt-5

                            text-lg md:text-2xl

                            font-bold

                            text-center
                          "
                        >
                          {
                            certificate.title
                          }
                        </h2>
                      </div>
                    </motion.div>
                  )
                }
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </RevealSection>
  )
}

export default CertificatesSection