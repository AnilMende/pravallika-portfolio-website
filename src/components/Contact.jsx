
import { motion } from "framer-motion";
import {
    Mail,
    MapPin,
    ArrowUpRight,
} from "lucide-react";
import { FaLinkedin } from 'react-icons/fa';

const contactDetails = [
    {
        number: "01",
        label: "EMAIL",
        value: "pravallikakonna95@gmail.com",
        href: "mailto:pravallikakonna95@gmail.com",
        icon: Mail,
        external: false,
    },
    {
        number: "02",
        label: "LINKEDIN",
        value: "Connect with me",
        href: "https://www.linkedin.com/in/konna-pravallika-66b337255/",
        icon: FaLinkedin,
        external: true,
    },
    {
        number: "03",
        label: "LOCATION",
        value: "Hyderabad, India",
        href: null,
        icon: MapPin,
        external: false,
    },
];

const Contact = () => {
    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-[#0d0b15] px-6 py-24 md:px-12 lg:px-20"
        >
            <div className="mx-auto max-w-6xl">

                {/* Section Label */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                        Contact Me
                    </p>

                    <div className="mt-4 h-[2px] w-12 rounded-full bg-violet-500" />

                    <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
                        Feel free to reach out for professional opportunities,
                        collaborations, or just to connect.
                    </p>
                </motion.div>

                {/* Contact Details */}
                <div className="border-t border-white/10">
                    {contactDetails.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.number}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                                className="group border-b border-white/10"
                            >
                                <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between md:py-8">

                                    {/* Left Side */}
                                    <div className="flex items-center gap-5 md:gap-8">
                                        <span className="text-xs font-medium tracking-wider text-violet-400/70">
                                            {item.number}
                                        </span>

                                        <div className="flex items-center gap-3">
                                            <Icon
                                                size={19}
                                                strokeWidth={1.6}
                                                className="text-violet-400 transition-transform duration-300 group-hover:scale-110"
                                            />

                                            <span className="text-xs font-semibold tracking-[0.18em] text-gray-400">
                                                {item.label}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Right Side */}
                                    {item.href ? (
                                        <a
                                            href={item.href}
                                            target={item.external ? "_blank" : undefined}
                                            rel={item.external ? "noopener noreferrer" : undefined}
                                            className="flex items-center gap-2 pl-10 text-sm text-gray-200 transition-colors duration-300 hover:text-violet-400 sm:pl-0 md:text-base"
                                        >
                                            <span>{item.value}</span>

                                            <ArrowUpRight
                                                size={16}
                                                className="text-violet-400 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                                            />
                                        </a>
                                    ) : (
                                        <span className="pl-10 text-sm text-gray-200 sm:pl-0 md:text-base">
                                            {item.value}
                                        </span>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default Contact;
