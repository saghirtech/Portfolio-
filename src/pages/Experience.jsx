import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const experiences = [
    {
        role: "Web Developer",
        company: "Brain Moto",
        duration: "2023",
        description: "Built apps, integrated AI features, and improved engagement by 10%.",
    },
    {
        role: "Web Developer",
        company: "Mobi Soft",
        duration: "2022 - 2023",
        description: "Built apps, integrated AI features, and improved engagement by 10%.",
    },
    {
        role: "Web Developer",
        company: "Tech Vista",
        duration: "2025 - 2026",
        description: "Built apps, integrated AI features, and improved engagement by 10%.",
    },
];

function ExperienceCard({ item, idx, start, end, scrollYProgress, layout }) {
    const scale = useTransform(scrollYProgress, [start, end], [0.7, 1]);
    const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
    const y = useTransform(scrollYProgress, [start, end], [idx % 2 === 0 ? 30 : -30, 0]);
    const x = useTransform(scrollYProgress, [start, end], [-24, 0]);

    if (layout === "desktop") {
        const isTopCard = idx % 2 === 0;

        return (
            <div className="relative flex flex-1 items-center justify-center min-w-0">
                {/* Timeline Node */}
                <motion.div
                    style={{ scale, opacity }}
                    className="z-10 h-7 w-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.12)]"
                />

                {/* Connector Stem */}
                <motion.div
                    style={{ height: 40, opacity }}
                    className={`absolute h-10 w-0.75 bg-white/40 ${isTopCard ? "bottom-7" : "top-7"
                        }`}
                />

                {/* Experience Card */}
                <motion.article
                    style={{ opacity, y, maxWidth: "90vw" }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className={`absolute w-[320px] rounded-xl border border-gray-700/70 bg-gray-900/85 p-6 shadow-lg backdrop-blur ${isTopCard ? "bottom-16" : "top-16"
                        }`}
                >
                    <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                    <p className="mb-3 text-sm text-gray-400">
                        {item.company} | {item.duration}
                    </p>
                    <p className="wrap-break-words text-sm leading-relaxed text-gray-300">
                        {item.description}
                    </p>
                </motion.article>
            </div>
        );
    }

    return (
        <div className="relative flex items-start">
            {/* Mobile Node */}
            <motion.div
                style={{ scale, opacity }}
                className="absolute -left-7.29 top-4 z-10 h-6 w-6 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.12)]"
            />

            {/* Mobile Card */}
            <motion.article
                style={{ opacity, x }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="w-[82vw] max-w-sm rounded-xl border border-gray-700/70 bg-gray-900/85 p-5 shadow-lg backdrop-blur"
            >
                <h3 className="wrap-break-words text-lg font-semibold text-white">{item.role}</h3>
                <p className="mb-2 wrap-break-words text-xs text-gray-400">
                    {item.company} | {item.duration}
                </p>
                <p className="wrap-break-words text-sm leading-relaxed text-gray-300">
                    {item.description}
                </p>
            </motion.article>
        </div>
    );
}

const Experience = () => {
    const sceneRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const sceneHeightVh = (isMobile ? 120 : 90) * experiences.length;

    const { scrollYProgress } = useScroll({
        target: sceneRef,
        offset: ["start start", "end end"],
    });

    const segments = useMemo(
        () =>
            experiences.map((_, i) => {
                const start = i / experiences.length;
                const end = Math.min(1, start + 0.35);
                return { start, end };
            }),
        []
    );

    const lineProgress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="experience" className="w-full bg-black text-amber-100">
            <div
                ref={sceneRef}
                className="relative"
                style={{ height: `${sceneHeightVh}vh`, minHeight: "120vh" }}
            >
                <div className="sticky top-0 flex h-screen flex-col justify-between py-10">
                    <h2 className="text-3xl md: hidden text-center  font-semibold sm: 1xl">
                        Experience
                    </h2>

                    {/* Desktop Horizontal Timeline */}
                    {!isMobile ? (
                        <div className="relative mx-auto flex w-full max-w-6xl items-center px-8">
                            {/* Base Line */}
                            <div className="h-0.5 w-full bg-white/15" />
                            {/* Animated Progress Line */}
                            <motion.div
                                style={{ width: lineProgress }}
                                className="absolute left-8 h-0.5 max-w-[calc(100%-4rem) bg-yellow-100"
                            />

                            <div className="absolute inset-x-8 flex items-center justify-between">
                                {experiences.map((item, idx) => (
                                    <ExperienceCard
                                        key={`${item.company}-${item.duration}`}
                                        item={item}
                                        idx={idx}
                                        start={segments[idx].start}
                                        end={segments[idx].end}
                                        scrollYProgress={scrollYProgress}
                                        layout="desktop"
                                    />
                                ))}
                            </div>
                        </div>
                    ) : (
                        /* Mobile Vertical Timeline */
                        <div className="relative mx-auto my-auto flex flex-col gap-8 border-l-2 border-white/15 pl-4">
                            {experiences.map((item, idx) => (
                                <ExperienceCard
                                    key={`${item.company}-${item.duration}`}
                                    item={item}
                                    idx={idx}
                                    start={segments[idx].start}
                                    end={segments[idx].end}
                                    scrollYProgress={scrollYProgress}
                                    layout="mobile"
                                />
                            ))}
                        </div>
                    )}

                    <div className="h-4" />
                </div>
            </div>
        </section>
    );
};

export default Experience;
