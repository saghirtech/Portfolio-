
import { motion } from 'framer-motion'

const projects = [
    {
        id: 1,
        title: "LMS Platform",
        category: "Education",
        description:
            "Learning management system with course modules, video lessons, quizzes, and student progress tracking.",
        tech: ["React", "Node.js", "Tailwind CSS"],
        liveUrl: "#",
        repoUrl: "#",
        accent:
            "from-indigo-500/20 to-purple-500/20 text-indigo-300 border-indigo-500/30",
    },
    {
        id: 2,
        title: "E-Commerce Store",
        category: "Retail",
        description:
            "Online shopping storefront featuring product filters, shopping cart, checkout flow, and order status.",
        tech: ["React", "Stripe", "Tailwind CSS"],
        liveUrl: "#",
        repoUrl: "#",
        accent:
            "from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/30",
    },
    {
        id: 3,
        title: "Real Estate Portal",
        category: "Property",
        description:
            "Property listing platform with location and price filters, detail pages, and inquiry forms.",
        tech: ["React", "Express", "Tailwind CSS"],
        liveUrl: "#",
        repoUrl: "#",
        accent:
            "from-amber-500/20 to-orange-500/20 text-amber-300 border-amber-500/30",
    },
];

export default function Projects() {
    return (
        <section

            id="projects"
            className="py-16 px-10 h-screen w-full  sm:px-6 lg:px-8  mx-auto bg-black text-slate-100"
        >
            {/* Section Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex justify-center items-center sm:left-0 flex-col mb-12">
                <p className="text-4xl mt-6 sm:text-5xl font-bold bg-clip-text text-transparent
            bg-linear-to-r from-[#1cd8d2] via-[#00df8f] to-[#1cd8d2] z-10 mb-4">
                    Project
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    Featured Projects
                </h2>
                <p className="mt-3 text-slate-400 text-base">
                    Selected web applications built for education, online retail, and
                    property listings.
                </p>
            </motion.div>

            {/* Responsive Grid */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}

                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <article
                        key={project.id}
                        className="group flex flex-col justify-between rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 p-6 transition duration-200 hover:-translate-y-1"
                    >
                        <div>
                            {/* Category Badge & Number */}
                            <div className="flex items-center justify-between gap-2 mb-5">
                                <span
                                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium bg-linear-to-r ${project.accent}`}
                                >
                                    {project.category}
                                </span>

                            </div>

                            {/* Title & Description */}
                            <h3 className="text-xl font-semibold text-white group-hover:text-indigo-300 transition-colors">
                                {project.title}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                                {project.description}
                            </p>

                            {/* Tech Stack Tags */}
                            <div className="mt-5 flex flex-wrap gap-2">
                                {project.tech.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-md bg-slate-800/90 px-2.5 py-1 text-xs font-medium text-slate-300 border border-slate-700/60"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Footer Links */}
                        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-sm font-medium">
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className=" bg-blue-800 text-white p-2 rounded-2xl hover:text-indigo-300 transition-colors"
                            >
                                Live Demo →
                            </a>
                            <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="  bg-blue-800 text-white p-2 rounded-2xl hover:text-indigo-300 transition-colors"
                            >
                                Source Code
                            </a>
                        </div>
                    </article>
                ))}
            </motion.div>
        </section >
    );
}









