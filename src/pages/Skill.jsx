import React, { useEffect, useRef } from 'react'
import { FaJs, FaReact, FaHtml5 } from "react-icons/fa6";
import { acceleratedValues, motion, useMotionValue } from 'framer-motion';
import { useState } from 'react';



const Skill = () => {

    const skill = [
        { icon: <FaJs />, name: "javascript" },
        {
            icon: <FaReact />
            , name: "React"
        },
        {
            icon: <FaHtml5 />
            , name: "HTML5"
        },


    ]

    const repeated = [...skill, ...skill, ...skill]

    const [dir, setDir] = useState(-1);
    const [active, setActive] = useState(false);
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const touchY = useRef(null);
    const x = useMotionValue(0);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        const io = new IntersectionObserver(
            ([entry]) => {
                setActive(entry.isIntersecting && entry.intersectionRatio > 0.1);
            },
            { threshold: [0, 0.1, 0.5, 1] }
        );

        io.observe(el);

        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (!active) return;
        const onWheel = (e) => setDir(e.deltaY > 0 ? -1 : -1);
        const ontouchStart = (e) => (touchY.current = e.touches[0].clientY);
        const ontouchmove = (e) => {
            if (touchY.current == null) return;
            const delta = e.touches[0].clientY - touchY.current;
            setDir(delta > 0 ? 1 : -1);
            touchY.current = e.touches[0].clientY;
        };
        window.addEventListener('wheel', onWheel, { passive: true });

        window.addEventListener('touchstart', ontouchStart, { passive: true });
        window.addEventListener('touchmove', ontouchmove, { passive: true });

        return () => {
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('touchstart', ontouchStart);
            window.removeEventListener('touchmove', ontouchmove);
        }

    }, [active]);



    useEffect(() => {
        let id;
        let last = performance.now();
        const speed = 80; // px per second

        const tick = (now) => {
            const dt = (now - last) / 1000;
            last = now;

            const loop = (trackRef.current?.scrollWidth ?? 0) / 2;
            let next = x.get() + speed * dir * dt;

            if (loop > 0) {
                if (dir > 0 && next >= loop) {
                    next %= loop;
                } else if (dir < 0 && next <= -loop) {
                    next = -(Math.abs(next) % loop);
                }
            }

            x.set(next);
            id = requestAnimationFrame(tick);
        };

        id = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(id);
    }, [dir, x, trackRef]);



    return (
        <section id='skill' ref={sectionRef} className='w-full h-1/2 pb-8 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden'>
            <div className='absolute inset-0 pointer-events-none'>

                <div className='absolute top-1/2
                 left-0 w-50 h-40   rounded-full
                 opacity-20 blur-3xl animate-pulse
                  bg-linear-to-r from-[#302b63] via-[#00df8f] to-[#1cd8d2]'  />
                <div className='absolute bottom-1/4 
                 right-0 w-50 h-40 rounded-full
                 opacity-20 blur-3xl delay- animate-pulse
                  bg-linear-to-r from-[#302b63] via-[#00df8f] to-[#1cd8d2]'  />
            </div>

            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-4xl mt-6 sm:text-5xl font-bold bg-clip-text text-transparent
            bg-linear-to-r from-[#1cd8d2] via-[#00df8f] to-[#1cd8d2] z-10">My Skills</motion.h2>

            <motion.p
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}

                className='mt-2 mb-8 text-white/90 text-base sm:lg z-10'>
                Modren Application || Modren Techmology
            </motion.p>


            <div className='relatve flex justify-center items-center w-full overflow-hidden'>
                <motion.div
                    style={{ whiteSpace: 'nowrap', willChange: 'transform' }}
                    ref={trackRef} className='flex gap-10 text-6xl text-[#1cd8d2]'>

                    {
                        repeated.map((s, i) => (
                            <div
                                key={i}
                                className="flex flex-col items-center justify-center min-w-15"
                                aria-label={s.name}
                                title={s.name}
                            >
                                <span className="hover:scale-125 transition-transform duration-300">
                                    {s.icon}
                                </span>
                                <p className='text-sm'>{s.name}</p>
                            </div>
                        ))}
                </motion.div>
            </div>
        </section >
    )
}

export default Skill