"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=2000&auto=format&fit=crop"
            alt="Luxury Bakery Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65" /> {/* Slightly darker overlay */}
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-primary text-xs md:text-sm tracking-[0.5em] mb-4 uppercase font-bold"
          >
            Crafted in Kerala
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-8xl lg:text-9xl font-serif text-white mb-8 leading-[1.1] tracking-tight"
          >
            Freshly Baked <br />
            <span className="text-primary italic font-light drop-shadow-2xl">Happiness</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-base md:text-lg lg:text-xl text-white/80 font-light mb-12 max-w-2xl font-sans leading-relaxed"
          >
            Experience the finest gourmet bakery and authentic restaurant traditions across Kerala. Heritage flavors meet modern luxury.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/menu"
                className="bg-primary text-foreground hover:bg-primary-dark px-10 py-4 rounded-full uppercase tracking-[0.2em] text-[10px] md:text-xs font-bold transition-all duration-300 shadow-2xl shadow-primary/20"
              >
                Explore Menu
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/branches"
                className="bg-white/5 border border-white/20 text-white hover:bg-white/10 px-10 py-4 rounded-full uppercase tracking-[0.2em] text-[10px] md:text-xs font-bold transition-all duration-300 backdrop-blur-md"
              >
                Find Branches
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section Preview */}
      <section className="py-32 bg-background overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-4">Our Story</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-6 leading-tight">
                A Tradition of Authentic Flavors
              </h3>
              <p className="text-foreground/70 mb-6 leading-relaxed text-lg font-light">
                Lekshmi Edibles has grown to become a trusted Kerala bakery and restaurant brand. We pride ourselves on creating freshly baked products and authentic dishes using only the highest quality ingredients.
              </p>
              <p className="text-foreground/70 mb-8 leading-relaxed text-lg font-light">
                From our comfortable dining experience to our signature cakes, every moment spent with us is designed to be memorable.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium group uppercase tracking-widest text-sm border-b border-primary pb-1 transition-colors">
                Discover Our Heritage
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="lg:w-1/2 relative h-[500px] md:h-[600px] w-full"
            >
              <img
                src="https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=1000&auto=format&fit=crop"
                alt="Chef preparing fresh bakery items"
                className="w-full h-full object-cover rounded-tr-[100px] rounded-bl-[100px] shadow-2xl"
              />
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-8 -left-4 md:-left-12 bg-card p-6 shadow-xl rounded-tr-3xl border border-muted/30"
              >
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                </div>
                <p className="font-serif text-xl text-foreground font-bold">Trusted by Thousands</p>
                <p className="text-sm text-foreground/60 uppercase tracking-widest mt-1">Across Kerala</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-32 bg-[#1A1311] text-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-4"
            >
              Our Masterpieces
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-serif text-white mb-6"
            >
              Featured Delicacies
            </motion.h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Signature Cakes", desc: "Crafted for celebrations", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop" },
              { name: "Artisan Breads", desc: "Freshly baked every morning", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop" },
              { name: "Premium Pastries", desc: "Delicate and flavorful", img: "https://images.unsplash.com/photo-1621236378699-8597faf6a176?q=80&w=800&auto=format&fit=crop" },
              { name: "Restaurant Specials", desc: "Authentic Kerala cuisine", img: "https://images.unsplash.com/photo-1621510456681-233013de3290?q=80&w=800&auto=format&fit=crop" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="group relative cursor-pointer overflow-hidden rounded-sm"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <h4 className="font-serif text-2xl text-white mb-2 group-hover:text-primary transition-colors">{item.name}</h4>
                  <p className="text-white/70 font-light text-sm tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Experience */}
      <section className="py-32 bg-background overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-4">The Lekshmi Standard</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-6 leading-tight">
                A Signature Dining Experience
              </h3>
              <p className="text-foreground/70 mb-8 leading-relaxed text-lg font-light">
                More than just a bakery, Lekshmi Edibles offers a cozy and family-friendly dining restaurant experience. We combine our mastery of baked goods with authentic culinary traditions to give you a taste of true luxury.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Fresh daily baking with zero compromises",
                  "Premium, locally sourced ingredients",
                  "Cozy and elegant dining atmosphere",
                  "Family-friendly spaces across all branches"
                ].map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-foreground/80 font-medium tracking-wide"
                  >
                    <span className="flex-shrink-0 w-2 h-2 rounded-full bg-primary" />
                    {feature}
                  </motion.li>
                ))}
              </ul>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href="/branches" className="inline-flex items-center justify-center bg-foreground text-background px-10 py-5 rounded-none hover:bg-primary hover:text-white transition-all duration-500 uppercase tracking-widest text-sm shadow-xl font-bold">
                  Visit Our Outlets
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:w-1/2 grid grid-cols-2 gap-4 relative"
            >
              <motion.img
                whileHover={{ scale: 1.05, zIndex: 10 }}
                src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop"
                alt="Cozy restaurant interior"
                className="w-full h-56 md:h-72 object-cover rounded-tl-[80px] shadow-2xl transition-transform duration-500"
              />
              <motion.img
                whileHover={{ scale: 1.05, zIndex: 10 }}
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop"
                alt="Fine dining table setup"
                className="w-full h-72 md:h-96 object-cover mt-12 rounded-br-[80px] shadow-2xl transition-transform duration-500"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
