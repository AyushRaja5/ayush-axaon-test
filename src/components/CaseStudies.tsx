"use client";

import { motion, easeOut } from "framer-motion";
import Image from "next/image";

export default function CaseStudy() {
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
    };

    return (
        <section className="relative w-full min-h-screen bg-transparent overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] min-h-screen">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="relative w-full h-100 sm:h-[400px] lg:h-[800px] lg:min-h-[800px]"
                >
                    <Image
                        src="/robot-looking.png"
                        alt="Case Study"
                        fill
                        style={{ objectFit: "cover", objectPosition: "0% 0%" }}
                        priority
                    />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col justify-center p-8 sm:p-16 gap-6 lg:gap-8"
                >
                    <motion.h1
                        variants={itemVariants}
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-snug text-gray-900 dark:text-white"
                    >
                        Building scalable systems <br />
                        for <span className="text-[#1A4D73]">real-world growth</span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-gray-700 dark:text-gray-300 text-lg sm:text-xl max-w-lg"
                    >
                        We’ve helped teams reduce technical debt, improve performance, and
                        launch products faster by designing systems that scale from day one.
                    </motion.p>

                    <motion.button
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, boxShadow: "0px 12px 30px rgba(26,77,115,0.35)" }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="w-full sm:w-auto px-6 py-3 bg-[#1A4D73] text-white rounded-lg font-semibold max-w-xs"
                    >
                        Learn More
                    </motion.button>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
                className="absolute bottom-0 left-0 w-full h-[5vh] sm:h-[10vh] lg:h-[20vh] overflow-hidden"
            >
                <Image
                    src="/vector-wave.png"
                    alt="Vector Wave"
                    fill
                    className="object-cover w-full h-full"
                    priority
                />
            </motion.div>
        </section>
    );
}
