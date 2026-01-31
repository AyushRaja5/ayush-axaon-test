"use client";

import { motion } from "framer-motion";

const Impact = () => {
    const circleBgColor = 'bg-[#1A4D73]';
    const textColor = 'text-[#2D2D2D]';

    const steps = [
        {
            number: 1,
            title: 'Discover',
            description: 'Understanding your business, users and technical challenges',
        },
        {
            number: 2,
            title: 'Design',
            description: 'Creating scalable, user focused systems with clarity and purpose',
        },
        {
            number: 3,
            title: 'Build',
            description: 'Engineering secure, reliable software using modern technologies',
        },
        {
            number: 4,
            title: 'Scale',
            description: 'Continuous improvement, optimization and partnership',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="bg-transparent p-8 md:p-12 overflow-hidden"
        >

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }}
                className="mb-10 text-3xl font-light text-gray-800"
            >
                From idea to <span className="font-semibold text-blue-600">impact</span>
            </motion.div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="flex flex-col md:flex-row justify-between gap-8"
            >
                {steps.map((step, index) => (
                    <motion.div
                        key={step.number}
                        variants={itemVariants}
                        className="bg-transparent flex flex-col w-full"
                    >

                        {/* Steps*/}
                        <div className="flex items-center mb-4">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className={`flex items-center justify-center h-10 w-10 rounded-full ${circleBgColor} text-white font-bold text-lg shadow-md`}
                            >
                                {step.number}
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                                viewport={{ once: true, amount: 0.3 }}
                                className="ml-4 text-xl font-semibold text-gray-800"
                            >
                                {step.title}
                            </motion.h2>
                        </div>

                        {/* Description and Vertical Line */}
                        <div className={`pl-5 relative ${textColor} leading-relaxed ml-5`}>
                            <motion.div
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                                viewport={{ once: true, amount: 0.3 }}
                                className="absolute top-0 bottom-0 left-0 w-px bg-black lg:h-[75px] sm:h-[50px] origin-top"
                            />
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                                viewport={{ once: true, amount: 0.3 }}
                                className="ml-4"
                            >
                                {step.description}
                            </motion.p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
};

export default Impact;
