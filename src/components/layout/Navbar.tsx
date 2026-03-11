"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Menu", href: "/menu" },
    { name: "Branches", href: "/branches" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();
    const pathname = usePathname();
    const isHomePage = pathname === "/";

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    });

    // On non-home pages, we want the navbar to either always have a background
    // or use dark text from the start because the top section is usually the light cream.
    const navTextColor = isScrolled || !isHomePage ? "text-foreground" : "text-white";
    const logoColor = isScrolled || !isHomePage ? "text-primary" : "text-white";
    const { scrollYProgress } = useScroll();

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || !isHomePage
                ? "bg-background/95 backdrop-blur-md shadow-sm py-4"
                : "bg-transparent py-6"
                }`}
        >
            {/* Scroll Progress Bar */}
            <motion.div
                className="absolute top-0 left-0 right-0 h-1 bg-primary origin-left z-[60]"
                style={{ scaleX: scrollYProgress }}
            />

            <div className="container mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className={`font-serif text-2xl font-extrabold tracking-widest transition-colors duration-300 ${logoColor} hover:scale-105 transition-transform`}
                >
                    LEKSHMI EDIBLES
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`relative text-xs font-bold tracking-widest uppercase transition-colors hover:text-primary group ${navTextColor}`}
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                {/* Action Button */}
                <div className="hidden md:block">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Link
                            href="/menu"
                            className="px-8 py-2.5 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 rounded-none text-xs font-bold uppercase tracking-widest"
                        >
                            Explore Menu
                        </Link>
                    </motion.div>
                </div>

                {/* Mobile Menu Toggle */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    className={`md:hidden p-2 rounded-full transition-colors ${isScrolled ? "bg-muted/30" : "bg-white/10 backdrop-blur-sm"} ${navTextColor}`}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.button>
            </div>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-0 right-0 bg-card/98 backdrop-blur-xl shadow-2xl overflow-hidden md:hidden border-t border-muted/20"
                    >
                        <div className="flex flex-col py-8 px-6 space-y-6">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-foreground text-xl font-serif tracking-wide hover:text-primary transition-colors flex items-center justify-between group"
                                    >
                                        {link.name}
                                        <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="pt-4"
                            >
                                <Link
                                    href="/menu"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block w-full py-4 bg-primary text-white text-center rounded-none text-xs font-bold uppercase tracking-widest shadow-lg shadow-primary/20"
                                >
                                    Explore Menu
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
