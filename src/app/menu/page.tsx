"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const categories = ["All", "Bakery", "Pastries", "Restaurant", "Desserts"];

const menuItems = [
    { id: 1, name: "Artisan Sourdough", category: "Bakery", price: "₹250", desc: "Naturally leavened bread, baked fresh daily.", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop" },
    { id: 2, name: "Butter Croissant", category: "Bakery", price: "₹180", desc: "Flaky, buttery, and baked to golden perfection.", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop" },
    { id: 3, name: "Red Velvet Truffle", category: "Pastries", price: "₹220", desc: "Classic red velvet with cream cheese frosting.", img: "https://images.unsplash.com/photo-1621236378699-8597faf6a176?q=80&w=600&auto=format&fit=crop" },
    { id: 4, name: "Kerala Beef Roast", category: "Restaurant", price: "₹450", desc: "Spicy and tender, cooked with authentic spices.", img: "https://images.unsplash.com/photo-1621510456681-233013de3290?q=80&w=600&auto=format&fit=crop" },
    { id: 5, name: "Malabar Biryani", category: "Restaurant", price: "₹380", desc: "Aromatic basmati rice with succulent chicken.", img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=600&auto=format&fit=crop" },
    { id: 6, name: "Chocolate Hazelnut Tart", category: "Desserts", price: "₹320", desc: "Rich chocolate ganache over a crumbly hazelnut base.", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop" },
    { id: 7, name: "Tiramisu Classic", category: "Desserts", price: "₹350", desc: "Espresso-soaked ladyfingers with mascarpone cream.", img: "https://images.unsplash.com/photo-1571115177098-24de4d5e1b1a?q=80&w=600&auto=format&fit=crop" },
    { id: 8, name: "Black Forest Gateau", category: "Pastries", price: "₹200", desc: "Layers of chocolate sponge, cherries, and whipped cream.", img: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?q=80&w=600&auto=format&fit=crop" },
];

export default function Menu() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredMenu = activeCategory === "All"
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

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
                        Our Menu
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl max-w-2xl mx-auto font-light text-white/70"
                    >
                        Taste the mood. Sharing plates, fresh bakes, and thoughtful dishes.
                    </motion.p>
                </div>
            </section>

            {/* Menu Grid */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        {categories.map((category, i) => (
                            <motion.button
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.05 }}
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-8 py-3 rounded-none text-xs font-bold uppercase tracking-widest transition-all duration-300 ${activeCategory === category
                                    ? "bg-primary text-white shadow-xl shadow-primary/20 border-primary border"
                                    : "bg-transparent text-foreground border border-muted-foreground/30 hover:border-primary hover:text-primary"
                                    }`}
                            >
                                {category}
                            </motion.button>
                        ))}
                    </div>

                    {/* Grid */}
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredMenu.map((item, idx) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: idx * 0.05,
                                        ease: [0.21, 1.11, 0.81, 0.99]
                                    }}
                                    key={item.id}
                                    whileHover={{ y: -8 }}
                                    className="group cursor-pointer flex flex-col h-full bg-card border border-muted/50 rounded-none overflow-hidden hover:shadow-2xl transition-all duration-500"
                                >
                                    <div className="aspect-[4/3] overflow-hidden relative">
                                        <img
                                            src={item.img}
                                            alt={item.name}
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
                                    </div>
                                    <div className="p-10 flex flex-col flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="font-serif text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">{item.name}</h3>
                                            <span className="font-sans font-bold text-lg text-primary">{item.price}</span>
                                        </div>
                                        <p className="text-foreground/70 font-light text-sm leading-relaxed flex-grow">{item.desc}</p>
                                        <div className="mt-8 pt-6 border-t border-muted/30 flex items-center justify-between">
                                            <span className="uppercase text-[10px] font-bold tracking-[0.2em] text-muted-foreground">
                                                {item.category}
                                            </span>
                                            <span className="text-primary text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                                                Add to Order
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
