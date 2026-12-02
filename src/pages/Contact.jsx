import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [status, setStatus] = useState("idle"); // idle | sending | success | error

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        try {
            const res = await fetch("https://worthy-learning-production-2b50acce.up.railway.app/api/contact/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", subject: "", message: "" });
            } else {
                console.error(data.message);
                setStatus("error");
            }
        } catch (err) {
            console.error(err);
            setStatus("error");
        }
    };

    return (
        <section
            id="contact"
            className="w-full bg-black px-6 py-20 text-amber-100"
        >
            <div className="mx-auto max-w-5xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-14 text-center"
                >
                    <h2 className="text-4xl font-semibold sm:text-5xl">Get In Touch</h2>
                    <p className="mt-3 text-sm text-gray-400 sm:text-base">
                        Have a project in mind? Send a message and I’ll get back to you soon.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
                    {/* Left Card: Direct Gmail */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col justify-between rounded-2xl border border-gray-700/70 bg-gray-900/80 p-7 backdrop-blur md:col-span-2"
                    >
                        <div>
                            <h3 className="text-xl font-semibold text-white">
                                Let’s build something great
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-gray-400">
                                Available for freelance web development, AI integrations, and
                                full-stack projects.
                            </p>

                            <div className="mt-8 space-y-4">
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gray-500">
                                        Direct Email
                                    </p>
                                    <a
                                        href="mailto:yourname@gmail.com"
                                        className="mt-1 inline-block break-all text-sm font-medium text-amber-200 transition hover:underline"
                                    >
                                        muhahammdsaghir2356@gmail.com
                                    </a>
                                </div>

                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gray-500">
                                        Response Time
                                    </p>
                                    <p className="mt-1 text-sm text-gray-300">
                                        Usually within 24 hours
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 border-t border-gray-800 pt-4 text-xs text-gray-500">
                            Messages sent here go straight to my Gmail inbox.
                        </div>
                    </motion.div>

                    {/* Right Card: Contact Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-5 rounded-2xl border border-gray-700/70 bg-gray-900/80 p-7 shadow-lg backdrop-blur md:col-span-3"
                    >
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-1.5 block text-xs font-medium text-gray-300"
                                >
                                    Your Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Ali Raza"
                                    className="w-full rounded-xl border border-gray-700 bg-black/60 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-amber-300"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-1.5 block text-xs font-medium text-gray-300"
                                >
                                    Your Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="client@example.com"
                                    className="w-full rounded-xl border border-gray-700 bg-black/60 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-amber-300"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="subject"
                                className="mb-1.5 block text-xs font-medium text-gray-300"
                            >
                                Subject
                            </label>
                            <input
                                id="subject"
                                name="subject"
                                type="text"
                                required
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Website / AI Feature Inquiry"
                                className="w-full rounded-xl border border-gray-700 bg-black/60 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-amber-300"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="message"
                                className="mb-1.5 block text-xs font-medium text-gray-300"
                            >
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                required
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell me about your project details..."
                                className="w-full resize-none rounded-xl border border-gray-700 bg-black/60 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-amber-300"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="w-full rounded-xl bg-amber-200 px-6 py-3 text-sm font-semibold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {status === "sending" ? "Sending..." : "Send Message"}
                        </button>

                        {status === "success" && (
                            <p className="text-center text-sm text-emerald-400">
                                Message sent! I’ve received your notification on Gmail.
                            </p>
                        )}

                        {status === "error" && (
                            <p className="text-center text-sm text-rose-400">
                                Something went wrong. Please try again or email me directly.
                            </p>
                        )}
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
