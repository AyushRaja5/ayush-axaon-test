"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navItems = [
        { name: "Services", href: "#services" },
        { name: "Case Studies", href: "#case-studies" },
        { name: "About Us", href: "#about-us" }
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-md dark:shadow-slate-800"
            suppressHydrationWarning
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    <motion.div
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        className="flex-shrink-0 flex items-center gap-4"
                    >
                        <Link href="/" className="relative h-full flex items-center">
                            <Image
                                src="/logo.png"
                                alt="Logo"
                                width={40}
                                height={40}
                                priority
                                className="w-auto h-10"
                            />
                        </Link>
                    </motion.div>


                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <motion.a
                                key={item.name}
                                href={item.href}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative text-[#1A4D73] dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                                {item.name}
                                <motion.div
                                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all"
                                    whileHover={{ width: "100%" }}
                                />
                            </motion.a>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-1.5 text-sm sm:px-6 sm:py-2 sm:text-base 
                                bg-[#1A4D73] text-white rounded-lg font-medium 
                                hover:shadow-lg hover:bg-[#153e5e] transition-all duration-200"
                        >
                            Start a Project
                        </motion.button>

                    </div>


                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden items-center gap-4">
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleMenu}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800"
                        >
                            <span className="block w-6 h-0.5 bg-black dark:bg-white mb-1.5" />
                            <span className="block w-6 h-0.5 bg-black dark:bg-white mb-1.5" />
                            <span className="block w-6 h-0.5 bg-black dark:bg-white" />
                        </motion.button>
                    </div>
                </div>

                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="md:hidden overflow-hidden"
                >
                    <div className="flex flex-col gap-4 py-4 border-t border-gray-200 dark:border-slate-700">
                        {navItems.map((item) => (
                            <motion.a
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                whileHover={{ x: 10 }}
                                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                            >
                                {item.name}
                            </motion.a>
                        ))}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full px-6 py-2 bg-[#1A4D73] text-white rounded-lg font-medium 
                                hover:shadow-lg hover:bg-[#153e5e] transition-all duration-200"
                        >
                            Start a Project
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </motion.nav>
    );
}
