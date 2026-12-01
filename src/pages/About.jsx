import React from 'react'
import { motion } from 'framer-motion'
import saghir from '../assets/saghir.jpg'
const About = () => {

    const slate = [
        { name: "Experince", value: "1+ years" },
        { name: "Focus", value: "Performance & UX" },
        { name: "spacility", value: "Full Stack" }
    ]



    return (
        <section id='about' className='min-h-screen w-full items-center justify-center relative bg-black text-white overflow-hidden'>
            <div className='abolute inset-0'>
                <div className='absolute -top-32 -left-32
                w-[70vw] sm:w-[z-50vw ] md:w-[40vw]
                h-[70vw] sm:h-[z-50vw ] md:h-[40vw]
                max-w-125 max-h-125 rounded-full opacity-32 sm:opacity-25 
                md:opacity-25 blur-[80px] sm:blur-[100px] md:blur-[120px]
                 bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2]  animate-pulse'>

                </div>
                <div className='absolute bottom-0 right-0
                w-[70vw] sm:w-[z-50vw ] md:w-[40vw]
                h-[70vw] sm:h-[z-50vw ] md:h-[40vw]
                max-w-125 max-h-125 rounded-full opacity-32 sm:opacity-25 
                md:opacity-25 blur-[80px] sm:blur-[100px] md:blur-[120px]
                 bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2]  animate-pulse delay-500'>

                </div>
            </div>




            <div className='relativ z-10 max-w-6xl w-full mx-auto px-6 md:px-6 lg:px-12 py-12 flex flex-col gap-12'>
                <motion.div
                    className='flex flex-col md:flex-row md:items-stretch items-center gap-8'
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.4 }}
                >
                    <motion.div className='relative w-40 h-40 md:w-50 md:h-50 rounded-2xl
                     overflow-hidden shadow-6xl bg-linear-to-br from-[#1cd8d2]/20 to-[#302b63]/20 border border-[#302b63]/25  '>
                        <img src={saghir} alt="profile" />
                    </motion.div>

                    <div className='flex-1 flex flex-col justify-center text-center  md:text-left'>
                        <h2 className='text-4xl sm:text-5xl font-extrabold tracking-tight  bg-clip-text text-white '
                        > Saghir DevOps</h2>
                        <h3 className='mt-2 text-lg sm:text-xl text-white/90 font-samibold'>Full Stack Develper</h3>
                        <p className='mt-4 text-gray-300 leading-relaxed sm:text-lg max-w-2xl md:max-w-3xl'>
                            Hi, I’m Muhammad Saghir a Full-Stack Developer specializing in React, Next.js, Node.js, and MongoDB.
                            I build fast, responsive, and scalable web applications from end to end. On the frontend, I focus on clean UI and smooth user experiences; on the backend, I design reliable REST APIs, authentication systems, and efficient database architectures. I care deeply about web performance,
                            clean code, and turning ideas into production-ready products.</p>
                        <div className='flex mt-6  sm:gap-4 max-w-xl  flex-wrap items-center gap-8'>

                            {slate.map((item, idx) => {
                                return (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2, duration: 0.8 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        key={idx}
                                        className='rounded-xl border-white/10 bg-white/10 px-3 py-4 text-center'
                                    >
                                        <div className='text-sm text-gray-400'>
                                            <div className=' text-gray-400 text-sm'>{item.name}</div>
                                            <div className='text-sm text-white font-semibold'> {item.value}</div>
                                        </div>
                                    </motion.div>

                                );
                            })}

                        </div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start"
                        >
                            <a
                                className="rounded-full bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] px-6 py-3 font-medium text-white shadow-lg transition-all hover:scale-105"
                                href="#Project"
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

                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className='mt-8 font-semibold text-center md:text-left'>
                    <h1>About</h1>
                    <p>Lorem ipsum dolor sit amet consectetur
                        adipisicing elit. Delectus, laboriosam?</p>
                </motion.div>

            </div>







        </section>
    )
}

export default About