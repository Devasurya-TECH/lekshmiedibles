import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#1A1311] text-white/80 py-16 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-4xl text-primary font-extrabold tracking-[0.2em] mb-8 drop-shadow-sm uppercase">
                            Lekshmi Edibles
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed max-w-sm">
                            Experience the finest bakery and restaurant across Kerala. Freshly baked happiness served daily with premium ingredients and authentic flavors.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="hover:text-primary transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="hover:text-primary transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="hover:text-primary transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="font-serif text-xl tracking-wide text-white">Quick Links</h4>
                        <ul className="space-y-2">
                            {["Home", "About Us", "Menu", "Customer Reviews", "Contact"].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={`/${item === "Home" ? "" : item.toLowerCase().replace(" ", "-")}`}
                                        className="text-white/60 hover:text-primary transition-colors text-sm uppercase tracking-wide"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-4">
                        <h4 className="font-serif text-xl tracking-wide text-white">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-white/70">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                                <span>Head Office, Kottarakkara, Kerala, India</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-primary shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-primary shrink-0" />
                                <span>info@lekshmiedibles.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div className="space-y-4">
                        <h4 className="font-serif text-xl tracking-wide text-white">Working Hours</h4>
                        <ul className="space-y-2 text-sm text-white/70">
                            <li className="flex justify-between border-b border-white/10 pb-2">
                                <span>Monday - Friday</span>
                                <span>8:00 AM - 10:00 PM</span>
                            </li>
                            <li className="flex justify-between border-b border-white/10 pb-2">
                                <span>Saturday</span>
                                <span>8:00 AM - 11:00 PM</span>
                            </li>
                            <li className="flex justify-between pb-2">
                                <span>Sunday</span>
                                <span>9:00 AM - 10:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/10 text-center text-xs text-white/40 tracking-wider uppercase">
                    <p>&copy; {new Date().getFullYear()} Lekshmi Edibles. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
