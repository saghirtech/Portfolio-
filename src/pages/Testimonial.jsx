import React from "react";
import { motion } from "framer-motion";

const testimonials = [
    {
        name: "Ali Raza",
        role: "Founder, Brain Moto",
        quote:
            "Working with him transformed our web app. He integrated AI features seamlessly and boosted our user engagement right after launch.",

        rating: 5,
    },
    {
        name: "Sara Ahmed",
        role: "Product Manager, Mobi Soft",
        quote:
            "Clean code, fast communication, and sharp UI sense. He delivered every milestone ahead of schedule with zero compromise on quality.",

        rating: 5,
    },
    {
        name: "Usman Tariq",
        role: "CTO, Tech Vista",
        quote:
            "He turned complex product requirements into a smooth, responsive interface. One of the most reliable web developers we have worked with.",

        rating: 5,
    },
    {
        name: "Hina Malik",
        role: "CEO, NextGen Studio",
        quote:
            "From animations to performance optimization, every detail felt polished. Our bounce rate dropped noticeably after the redesign.",

        rating: 5,
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

const Testimonials = () => {
    return (
        <section
            id="testimonials"
            className="w-full bg-black py-20 px-6 text-amber-100"
        >
            <div className="mx-auto max-w-6xl">
                {/* Section Heading */}
                <div className="mb-14 text-center">
                    <h2 className="text-4xl font-semibold sm:text-5xl">Testimonials</h2>
                    <p className="mt-3 text-sm text-gray-400 sm:text-base">
                        What clients and teammates say about working with me
                    </p>
                </div>

                {/* 4-Card Responsive Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 gap-6 md:grid-cols-2"
                >
                    {testimonials.map((item) => (
                        <motion.article
                            key={item.name}
                            variants={cardVariants}
                            whileHover={{ y: -5 }}
                            className="flex flex-col justify-between rounded-2xl border border-gray-700/70 bg-gray-900/80 p-7 shadow-lg backdrop-blur transition-colors hover:border-amber-200/40"
                        >
                            <div>
                                {/* Star Rating */}
                                <div
                                    className="mb-4 flex gap-1 text-amber-300"
                                    aria-label={`${item.rating} out of 5 stars`}
                                >
                                    {Array.from({ length: item.rating }).map((_, idx) => (
                                        <span key={idx}>★</span>
                                    ))}
                                </div>

                                {/* Quote Text */}
                                <p className="text-sm leading-relaxed text-gray-200 sm:text-base">
                                    “{item.quote}”
                                </p>
                            </div>

                            {/* Author Info */}
                            <div className="mt-6 flex items-center gap-4 border-t border-gray-800 pt-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber-200/30 bg-amber-100/10 text-sm font-semibold text-amber-200">
                                    {item.initials}
                                </div>
                                <div>
                                    <h3 className="text-base font-semibold text-white">
                                        {item.name}
                                    </h3>
                                    <p className="text-xs text-gray-400">{item.role}</p>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;