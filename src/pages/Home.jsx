import React, { useState, useEffect, useMemo } from "react";
import ParticaleBackground from "../component/ParticaleBackground";
import { motion } from "framer-motion";

import saghir from "../assets/saghir.jpg"

const Home = () => {
    const roles = useMemo(() => ["Full Stack Developer", "MERN Stack Developer"], []);

    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = roles[index];

        const timeOut = setTimeout(() => {
            if (!deleting && subIndex < current.length) {
                setSubIndex((v) => v + 1);
            } else if (!deleting && subIndex === current.length) {
                setTimeout(() => setDeleting(true), 1200);
            } else if (deleting && subIndex > 0) {
                setSubIndex((v) => v - 1);
            } else if (subIndex === 0) {
                setDeleting(false);
                setIndex((p) => (p + 1) % roles.length);
            }
        }, deleting ? 40 : 150);

        return () => clearTimeout(timeOut);
    }, [subIndex, deleting, index, roles]);

    return (
        <section
            id="home"
            className="relative min-h-screen w-full flex flex-col justify-center items-center px-4 sm:px-8 py-12 bg-black overflow-hidden"
        >
            {/* Particles Layer */}
            <ParticaleBackground />

            {/* Ambient Glow Blobs */}
            <div className="pointer-events-none absolute inset-0 z-1 overflow-hidden">
                <div
                    className="absolute -top-32 -left-32 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-125 max-h-125 rounded-full opacity-25 blur-[80px] sm:blur-[100px] md:blur-[120px] bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse"
                />
                <div
                    className="absolute bottom-0 right-0 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-125 max-h-125 rounded-full opacity-25 blur-[80px] sm:blur-[100px] md:blur-[120px] bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse delay-500"
                />
            </div>

            {/* Hero Content */}
            <div className="relative z-10 mx-auto grid h-full w-full max-w-7xl grid-cols-1 px-4 lg:grid-cols-2">
                <div className="relative flex h-full flex-col justify-center text-center lg:text-left">
                    <div className="mx-auto w-full max-w-3xl text-left text-white sm:ml-6 lg:ml-10 lg:pr-24">
                        <motion.div
                            className="mb-3 min-h-[1.6em] text-xl font-semibold tracking-wide sm:text-2xl lg:text-4xl"
                            transition={{ duration: 0.6 }}
                            animate={{ opacity: 1, y: 0 }}
                            initial={{ opacity: 0, y: 12 }}
                        >
                            <span>{roles[index]?.substring(0, subIndex)}</span>
                            <span
                                style={{ height: "1em" }}
                                className="ml-1 inline-block w-0.5 animate-pulse bg-white align-middle"
                            />
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] bg-clip-text text-3xl font-bold text-transparent drop-shadow-lg sm:text-4xl md:text-5xl lg:text-6xl"
                        >
                            Hello, I&apos;m <br />
                            <span className="text-5xl font-bold text-white sm:text-6xl md:text-7xl lg:whitespace-nowrap lg:text-8xl">
                                Saghir
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="mt-6 max-w-2xl text-sm text-gray-300 sm:text-base md:text-xl lg:mx-0"
                        >
                            Building Modern Web Apps & Reliable Deployments.
                            Focused on clean code, performance, and practical digital solutions.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start"
                        >
                            <a
                                className="rounded-full bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] px-6 py-3 font-medium text-white shadow-lg transition-all hover:scale-105"
                                href="#projects"
                            >
                                View My Work
                            </a>
                            <a
                                className="rounded-full bg-white px-6 py-3 font-medium text-black shadow-lg transition-all hover:bg-gray-200"
                                href="/resume.pdf"
                                download
                            >
                                My Resume
                            </a>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    className="relative hidden lg:block"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 1.2 }}
                >
                    {/* Optional hero image here */}
                    <img className="justify-center items-center mt-14 border border-amber-900  w-70 h-70 overflow-hidden rounded-full bg-black" src={saghir} alt="saghir pic" />
                </motion.div>
            </div>
        </section>
    );
};

export default Home;