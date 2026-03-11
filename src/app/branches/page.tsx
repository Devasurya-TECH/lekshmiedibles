"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

const branches = [
    {
        id: 1,
        name: "Kottarakkara Head Office",
        address: "Main Road, Near KSRTC Bus Stand, Kottarakkara, Kerala 691506",
        phone: "+91 98765 43210",
        hours: "8:00 AM - 10:00 PM",
        mapLink: "https://maps.google.com"
    },
    {
        id: 2,
        name: "Trivandrum City Center",
        address: "MG Road, Statue Junction, Thiruvananthapuram, Kerala 695001",
        phone: "+91 98765 43211",
        hours: "8:00 AM - 11:00 PM",
        mapLink: "https://maps.google.com"
    },
    {
        id: 3,
        name: "Kochi Marine Drive",
        address: "Marine Drive Walkway, Ernakulam, Kerala 682031",
        phone: "+91 98765 43212",
        hours: "9:00 AM - 11:30 PM",
        mapLink: "https://maps.google.com"
    },
    {
        id: 4,
        name: "Kollam Beach Road",
        address: "Beach Road, Near Lighthouse, Kollam, Kerala 691001",
        phone: "+91 98765 43213",
        hours: "8:30 AM - 10:30 PM",
        mapLink: "https://maps.google.com"
    }
];

export default function Branches() {
    return (
        <div className="flex flex-col min-h-screen pt-24 bg-background">
            {/* Header */}
            <section className="py-16 md:py-24 bg-[#1A1311] text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-serif mb-6 uppercase tracking-widest text-primary"
                    >
                        Our Locations
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl max-w-2xl mx-auto font-light text-white/70"
                    >
                        Find a Lekshmi Edibles branch near you.
                    </motion.p>
                </div>
            </section>

            {/* Branches Grid */}
            <section className="py-24 relative overflow-hidden">
                {/* Background decorative element */}
                <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 text-primary pointer-events-none" />
                <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 text-primary pointer-events-none" />

                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {branches.map((branch, idx) => (
                            <motion.div
                                key={branch.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{
                                    duration: 0.8,
                                    delay: idx * 0.2,
                                    ease: [0.16, 1, 0.3, 1]
                                }}
                                whileHover={{ y: -10 }}
                                className="bg-card border border-muted p-10 md:p-14 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 relative group overflow-hidden rounded-none"
                            >
                                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-bl-[100px] -z-10 group-hover:bg-primary/10 transition-colors duration-700" />

                                <motion.h3
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 0.4 + idx * 0.2 }}
                                    className="font-serif text-4xl font-bold text-foreground mb-8 group-hover:text-primary transition-colors duration-500"
                                >
                                    {branch.name}
                                </motion.h3>

                                <div className="space-y-6 mb-10">
                                    {[
                                        { icon: MapPin, text: branch.address },
                                        { icon: Phone, text: branch.phone },
                                        { icon: Clock, text: branch.hours }
                                    ].map((item, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.5 + idx * 0.2 + i * 0.1 }}
                                            className="flex items-start gap-5 text-foreground/80 group/info"
                                        >
                                            <item.icon className="text-primary shrink-0 mt-1 transition-transform group-hover/info:scale-110" size={24} />
                                            <p className="font-light leading-relaxed text-base md:text-lg">{item.text}</p>
                                        </motion.div>
                                    ))}
                                </div>

                                <motion.a
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 0.8 + idx * 0.2 }}
                                    href={branch.mapLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 text-primary uppercase tracking-[0.2em] text-xs font-bold hover:text-primary-dark transition-all border-b-2 border-primary/20 hover:border-primary pb-2 group/link"
                                >
                                    Get Directions <ExternalLink size={18} className="group-hover/link:-translate-y-1 group-hover/link:translate-x-1 transition-transform duration-300" />
                                </motion.a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
