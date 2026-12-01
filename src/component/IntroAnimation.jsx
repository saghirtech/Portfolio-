import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useMemo, useState } from 'react'

const IntroAnimation = (onfinish) => {
    const greeting = useMemo(() => [
        "Well", "Come to", "My", "portfolio"
    ], []);

    const [index, setindex] = React.useState(0);
    const [visible, setvisible] = React.useState(true);

    useEffect(() => {
        if (index < greeting.length - 1) {
            const id = setInterval(() => setindex((i) => i + 1), 180);
            return () => clearInterval(id);
        } else {
            const t = setTimeout(() => setvisible(false), 300);
            return () => clearTimeout(t)
        }
    }, [index, greeting.length])
    return (
        <AnimatePresence onExitComplete={onfinish}>
            {visible && (
                <motion.div

                    className='fixed inset-0 z-9999 text-white
                     overflow-hidden items-center justify-center bg-black'
                    initial={{ y: 0 }}
                    exit={{
                        y: "-100%", transition: {
                            duration: 1.05,
                            ease: [0.22, 1, 0.36,]
                        }
                    }}

                >
                    <motion.h1
                        key={index}
                        className='text-5xl md:text-7xl lg:text-8xl font-bold'
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.12 }}
                    >
                        {greeting[index]}
                    </motion.h1>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default IntroAnimation