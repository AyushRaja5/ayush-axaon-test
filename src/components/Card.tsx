"use client";
import { motion } from "framer-motion";
import Image from "next/image";

interface CardProps {
    image: string;
    title: string;
    description: string;
}

export default function Card({ image, title, description }: CardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.05, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}
            className="
                bg-white dark:bg-slate-800
                rounded-lg overflow-hidden
                shadow-md hover:shadow-lg
                transition-shadow duration-300
                border border-cyan-300
                relative
                max-w-xs
                mx-auto
                flex flex-col
                min-h-[300px]
                "
        >
            <div className="relative w-full h-32 overflow-hidden bg-white dark:bg-slate-700 p-4">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-contain transition-transform duration-500"
                    priority
                />
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
                className="p-4 sm:p-5 pb-12"
            >
                <motion.h3
                    initial={{ y: 10 }}
                    whileInView={{ y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2"
                >
                    {title}
                </motion.h3>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-gray-600 dark:text-gray-300 text-sm leading-normal"
                >
                    {description}
                </motion.p>
            </motion.div>
            
            <div className="absolute pt-4 bottom-4 left-4 text-xs text-gray-400">
                Trusted.
            </div>
        </motion.div>
    );
}

