"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
    {
        id: 1,
        name: "Anjali Menon",
        rating: 5,
        text: "The signature cakes here are out of this world. We ordered a chocolate hazelnut tart for my daughter's birthday and it was the highlight of the party! Highly recommend the cozy ambiance at the Trivandrum branch as well."
    },
    {
        id: 2,
        name: "Rahul Nair",
        rating: 5,
        text: "Lekshmi Edibles has managed to perfectly blend traditional Kerala flavors with modern baking techniques. Their artisan sourdough is a staple in my home. A true gem!"
    },
    {
        id: 3,
        name: "Priya Varghese",
        rating: 4,
        text: "Beautiful interiors, polite staff, and food that speaks to the soul. I visit their marine drive outlet every weekend. The pastries are always fresh and delicate."
    },
    {
        id: 4,
        name: "Karthik Krishnan",
        rating: 5,
        text: "Not just a bakery, their restaurant mains are equally impressive. The Kerala Beef Roast is authentic and perfectly spiced. Five stars for the consistent quality over the years."
    }
];

export default function Reviews() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextReview = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    };

    const prevReview = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length);
    };

    // Auto-advance
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % reviews.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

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
                        Words of Love
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl max-w-2xl mx-auto font-light text-white/70"
                    >
                        Here is what our cherished customers have to say about their Lekshmi Edibles experience.
                    </motion.p>
                </div>
            </section>

            {/* Review Slider */}
            <section className="py-32 flex-grow flex items-center bg-muted/20 relative overflow-hidden">
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3" />

                <div className="container mx-auto px-6 max-w-5xl relative">
                    <Quote className="absolute -top-12 left-0 md:-left-12 text-primary/10 w-32 h-32 md:w-48 md:h-48 -z-10 bg-blend-overlay" />

                    <div className="relative min-h-[500px] md:min-h-[450px] flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 1.05, y: -20 }}
                                transition={{ duration: 0.8, ease: "anticipate" }}
                                className="bg-card p-12 md:p-24 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-muted/30 relative flex flex-col items-center text-center rounded-none w-full"
                            >
                                <Quote size={80} className="text-primary/5 absolute top-8 left-8 md:top-12 md:left-12" />

                                <div className="mb-10 flex justify-center space-x-1">
                                    {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.3 + i * 0.1 }}
                                        >
                                            <Star size={20} fill="currentColor" className="text-primary" />
                                        </motion.div>
                                    ))}
                                </div>

                                <p className="text-2xl md:text-4xl font-serif text-foreground leading-[1.4] italic mb-12 text-foreground/90 max-w-3xl">
                                    &quot;{reviews[currentIndex].text}&quot;
                                </p>

                                <div className="flex flex-col items-center">
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 }}
                                        className="h-1 w-16 bg-primary mb-6"
                                    />
                                    <h4 className="text-sm md:text-base uppercase tracking-[0.3em] font-bold text-primary mb-2">
                                        {reviews[currentIndex].name}
                                    </h4>
                                    <span className="text-[10px] text-foreground/40 uppercase tracking-[0.4em] font-bold">Verified Customer</span>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation Arrows - Repositioned to sides */}
                        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 md:-mx-12 pointer-events-none z-20">
                            <button
                                onClick={prevReview}
                                className="p-5 rounded-full bg-card border border-muted text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-xl pointer-events-auto group"
                                aria-label="Previous review"
                            >
                                <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={nextReview}
                                className="p-5 rounded-full bg-card border border-muted text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-xl pointer-events-auto group"
                                aria-label="Next review"
                            >
                                <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>

                    {/* Indicators */}
                    <div className="flex justify-center mt-12 gap-4 relative z-10">
                        {reviews.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`h-1 transition-all duration-700 ease-in-out rounded-full ${idx === currentIndex ? 'w-12 bg-primary' : 'w-4 bg-primary/20 hover:bg-primary/40'
                                    }`}
                                aria-label={`Go to review ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
