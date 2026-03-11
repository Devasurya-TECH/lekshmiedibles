"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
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
                        Get in Touch
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl max-w-2xl mx-auto font-light text-white/70"
                    >
                        We would love to hear from you. Reach out for any inquiries or reservations.
                    </motion.p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-24">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Details & Map */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="space-y-12"
                        >
                            <div>
                                <h3 className="text-3xl font-serif text-foreground mb-8">Contact Information</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4 text-foreground/80 group p-4 border border-transparent hover:border-muted hover:bg-muted/30 transition-colors rounded-sm">
                                        <MapPin className="text-primary shrink-0 mt-1" size={24} />
                                        <div>
                                            <h4 className="font-bold text-foreground mb-1 uppercase tracking-wider text-sm">Head Office</h4>
                                            <p className="font-light leading-relaxed">Main Road, Near KSRTC Bus Stand<br />Kottarakkara, Kerala 691506<br />India</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 text-foreground/80 group p-4 border border-transparent hover:border-muted hover:bg-muted/30 transition-colors rounded-sm">
                                        <Phone className="text-primary shrink-0 mt-1" size={24} />
                                        <div>
                                            <h4 className="font-bold text-foreground mb-1 uppercase tracking-wider text-sm">Phone</h4>
                                            <p className="font-light leading-relaxed">+91 98765 43210<br />+91 474 245 6789</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 text-foreground/80 group p-4 border border-transparent hover:border-muted hover:bg-muted/30 transition-colors rounded-sm">
                                        <Mail className="text-primary shrink-0 mt-1" size={24} />
                                        <div>
                                            <h4 className="font-bold text-foreground mb-1 uppercase tracking-wider text-sm">Email</h4>
                                            <p className="font-light leading-relaxed">info@lekshmiedibles.com<br />support@lekshmiedibles.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Map Embed Formatted */}
                            <div className="w-full h-80 bg-muted rounded-sm border border-muted-foreground/20 overflow-hidden relative group shadow-inner">
                                <div className="absolute inset-0 bg-[#E5E3DF] flex items-center justify-center -z-10">
                                    <p className="text-muted-foreground font-medium uppercase tracking-widest text-sm">Interactive Map View</p>
                                </div>
                                {/* Simulate map view with Google Maps iframe */}
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3941.6269225763266!2d76.7720235147854!3d8.971936393556948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05fd3036020fd5%3A0x8aa868d407851aa!2sKottarakkara%2C%20Kerala!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="w-full h-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                                ></iframe>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-card p-10 md:p-14 shadow-xl border border-muted/50 rounded-sm relative"
                        >
                            <h3 className="text-3xl font-serif text-foreground mb-8">Send a Message</h3>

                            <form className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-2 uppercase tracking-wide">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full bg-background border border-muted-foreground/30 px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-foreground"
                                        placeholder="Your Full Name"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2 uppercase tracking-wide">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full bg-background border border-muted-foreground/30 px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-foreground"
                                        placeholder="your@email.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-2 uppercase tracking-wide">Message</label>
                                    <textarea
                                        id="message"
                                        rows={6}
                                        className="w-full bg-background border border-muted-foreground/30 px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-foreground resize-none"
                                        placeholder="How can we help you?"
                                    ></textarea>
                                </div>

                                <button
                                    type="button"
                                    className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-4 px-6 uppercase tracking-widest text-sm transition-colors flex items-center justify-center gap-2 group mt-4 shadow-md"
                                >
                                    Send Message <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </motion.div>

                    </div>
                </div>
            </section>
        </div>
    );
}
