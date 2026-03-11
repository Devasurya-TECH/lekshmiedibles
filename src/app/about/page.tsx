"use client";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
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
                        Our Story
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl max-w-2xl mx-auto font-light text-white/70"
                    >
                        A legacy of taste, trust, and tradition in Kerala.
                    </motion.p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-24">
                <div className="container mx-auto px-6 max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="prose prose-lg max-w-none text-center"
                    >
                        <p className="text-2xl font-light italic mb-12 text-primary">
                            &quot;What started as a humble bakery has blossomed into Kerala&apos;s most beloved culinary destination.&quot;
                        </p>
                        <div className="text-left space-y-6 text-foreground/80 font-light leading-relaxed">
                            <p>
                                Lekshmi Edibles was born out of a simple passion for baking the finest breads, cakes, and pastries. Over the years, our commitment to quality transformed us from a neighborhood bakery into a premium restaurant chain, celebrated across Kerala for both our sweet delicacies and savory culinary masterpieces.
                            </p>
                            <p>
                                Every day, our master chefs and expert bakers work tirelessly using authentic, locally sourced ingredients to recreate the magic that our customers have come to love. We believe that food is more than sustenance—it is an experience, a celebration, and a memory waiting to be savored.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-muted/30">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Freshness Guaranteed", desc: "Baked fresh daily, zero compromises on quality." },
                            { title: "Authentic Recipes", desc: "Traditional Kerala flavors blended with modern culinary arts." },
                            { title: "Premium Ingredients", desc: "Only the finest local and international ingredients." },
                            { title: "Cozy Ambiance", desc: "A luxurious and welcoming atmosphere for families." }
                        ].map((value, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{
                                    duration: 0.7,
                                    delay: idx * 0.15,
                                    ease: [0.16, 1, 0.3, 1]
                                }}
                                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                                className="bg-card p-10 rounded-none shadow-sm hover:shadow-2xl transition-all duration-500 border border-muted/30 group text-center"
                            >
                                <motion.div
                                    initial={{ scale: 0.8 }}
                                    whileInView={{ scale: 1 }}
                                    transition={{ delay: 0.3 + idx * 0.15 }}
                                    className="mx-auto flex justify-center mb-8"
                                >
                                    <div className="p-4 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors">
                                        <CheckCircle2 className="text-primary" size={40} />
                                    </div>
                                </motion.div>
                                <h3 className="font-serif text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{value.title}</h3>
                                <p className="text-foreground/70 text-sm font-light leading-relaxed">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Image Gallery */}
            <section className="py-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop" className="w-full h-80 object-cover grayscale hover:grayscale-0 transition-all duration-500" alt="Bakery" />
                    <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop" className="w-full h-80 object-cover grayscale hover:grayscale-0 transition-all duration-500" alt="Cakes" />
                    <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600&auto=format&fit=crop" className="w-full h-80 object-cover grayscale hover:grayscale-0 transition-all duration-500 hidden lg:block" alt="Restaurant" />
                </div>
            </section>
        </div>
    );
}
