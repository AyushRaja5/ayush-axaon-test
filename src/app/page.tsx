"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import BrandCollab from "@/components/BrandCollab";
import Impact from "@/components/Impact";

export default function Home() {
  return (
    <div className="w-full">
      <section id="home" className="flex items-center justify-center relative overflow-hidden pt-0 pb-20">

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute top-10 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-2 lg:gap-8 items-center">
            {/* Left Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col gap-6 order-2 lg:order-1"
            >
              <motion.h1
                className="text-2xl sm:text-3xl lg:text-5xl font-medium leading-snug text-gray-900 dark:text-white"
              >
                Designing{" "}
                <span className="text-[#1A4D73] font-semibold">
                  intelligent
                </span><br />
                software for a{" "}
                <span className="text-[#1A4D73] font-semibold">
                  scalable future
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 mt-6 w-full max-w-md"
              >
                <motion.button
                  whileHover={{
                    scale: 1.03,
                    backgroundColor: "#ffffff",
                    color: "#1A4D73",
                    border: "2px solid #1A4D73",
                  }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="
                    px-6 py-3
                    bg-[#1A4D73]
                    text-white
                    rounded-lg
                    font-medium
                    border-2 border-transparent
                  "
                >
                  Get Started
                </motion.button>


                <motion.button
                  whileHover={{
                    scale: 1.03,
                    backgroundColor: "#1A4D73",
                    color: "#ffffff",
                  }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="
                    px-6 py-3
                    border-2 border-[#1A4D73]
                    text-[#1A4D73]
                    rounded-lg
                    font-medium
                  "
                >
                  Learn More
                </motion.button>
              </motion.div>

            </motion.div>


           
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
               className="relative h-90 sm:h-[300px] lg:h-[500px] w-full order-1 lg:order-2"
            >
              <Image
                src="/robot-pointing.png"
                alt="Pointing Robot"
                fill
                className="object-contain object-center"
                priority
              />

              
              <motion.div
                animate={{
                  y: [0, -15, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  top-32 sm:top-40 md:top-40 lg:top-40
                  right-44 sm:right-40 md:right-40 lg:right-56
                  w-32 sm:w-40 md:w-48 lg:w-56
                  h-32 sm:h-40 md:h-48 lg:h-56
                "
              >

                <Image
                  src="/explosion.png"
                  alt="Explosion Effect"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wave Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative w-full h-100 sm:h-52 lg:h-200 -mt-16 sm:-mt-40 lg:-mt-70 mb-0 z-5"
      >
        <Image
          src="/wave.png"
          alt="Wave divider"
          fill
          className="object-fill w-full h-full opacity-100 dark:opacity-40"
          priority
        />
      </motion.div>

      {/* Impact Section */}
      <section className="py-20 relative z-10 -mt-120 sm:-mt-190 lg:-mt-170 bg-transparent">
        <Impact />
        <BrandCollab />
      </section>
    </div>
  );
}
