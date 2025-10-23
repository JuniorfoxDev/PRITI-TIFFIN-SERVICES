import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  Info,
  UtensilsCrossed,
  MessageCircle,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home", icon: <Home size={18} /> },
    { name: "About", href: "#about", icon: <Info size={18} /> },
    { name: "Menu", href: "#menu", icon: <UtensilsCrossed size={18} /> },
    {
      name: "Testimonials",
      href: "#reviews",
      icon: <MessageCircle size={18} />,
    },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 w-full z-50 bg-background-light/90 dark:bg-background-dark/80 backdrop-blur-md border-b border-border-light dark:border-border-dark shadow-sm"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3 md:py-4">
        {/* Logo */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 text-primary font-extrabold text-xl"
        >
          <span className="bg-primary/10 p-2 rounded-lg">🍱</span>
          Priti’s{" "}
          <span className="text-text-light dark:text-text-dark">
            Kitchenette
          </span>
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="flex items-center gap-1 text-text-light dark:text-text-dark hover:text-primary transition font-medium"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              {link.icon} {link.name}
            </motion.a>
          ))}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href={import.meta.env.VITE_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="bg-primary text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg transition font-semibold"
          >
            Order Now
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-text-light dark:text-text-dark"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden bg-card-light dark:bg-card-dark border-t border-border-light dark:border-border-dark overflow-hidden"
          >
            <div className="flex flex-col items-center gap-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 text-text-light dark:text-text-dark hover:text-primary font-medium transition"
                >
                  {link.icon}
                  {link.name}
                </a>
              ))}
              <a
                href={import.meta.env.VITE_WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="bg-primary text-white px-6 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
