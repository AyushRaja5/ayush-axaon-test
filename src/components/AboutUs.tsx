"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Card from "./Card";

export default function AboutUs() {
    const cards = [
        {
            image: "/card1.png",
            title: "Innovative with AI-Driven solutions",
            description: "Advanced product enginerring powered by AI to tackle complex business challenges.",
        },
        {
            image: "/card2.png",
            title: "Integrate seamlessly Across platforms",
            description: "End-to-end development with smooth system integration tailored to your needs.",
        },
        {
            image: "/card3.png",
            title: "Transform Ideas into scalable products",
            description: "From concepts validation to custom built, AI-enhanced software.",
        },
        {
            image: "/card4.png",
            title: "Deliver Measurable Business Outcomes",
            description: "Long-term partnership focused on driving growth and success.",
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
        <section className="relative w-full bg-gradient-to-br dark:from-slate-950 dark:to-slate-900 overflow-hidden">
            <h2 className="text-xl sm:text-3xl font-medium text-center mb-10">
                Enabling Innovation, Integration and <span className="text-[#1A4D73]">Results</span>
            </h2>
            
            <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, amount: 0.3 }}
                className="
                    absolute
                    top-[80px]
                    left-0
                    w-full lg:w-1/4
                    h-[600px]
                    lg:w-[520px]
                    lg:h-[750px]
                "
            >
                <Image
                    src="/robot-asking.png"
                    alt="Robot Asking"
                    fill
                    className="object-contain object-left"
                    priority
                />
            </motion.div>


            <div className="relative z-10">

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="px-4 sm:px-6 lg:px-8 py-10 mr-20 max-w-6xl mx-auto w-full"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                        {cards.slice(0, 3).map((card, index) => (
                            <motion.div key={index} variants={itemVariants}>
                                <Card
                                    image={card.image}
                                    title={card.title}
                                    description={card.description}
                                />
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        variants={itemVariants}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="w-full md:w-1/2 lg:w-[31.3333%]">
                            <Card
                                image={cards[3].image}
                                title={cards[3].title}
                                description={cards[3].description}
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, amount: 0.3 }}
                className="relative w-full flex justify-center items-center"
            >
                <div className="relative w-[100%] h-20 sm:h-28 lg:h-24">
                    <Image
                        src="/traders.png"
                        alt="Traders"
                        fill
                        className="object-cover"
                        priority
                    />

                    <div className="absolute inset-0">
                        <Image
                            src="/traders-cover.png"
                            alt="Traders Cover"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
