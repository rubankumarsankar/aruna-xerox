"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const links = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header>
        <div className="container nav-container">
          <Link href="/" className="logo" style={{ textDecoration: 'none', color: '#fff', fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/images/logo.png" alt="Aruna Xerox Logo" style={{ width: '40px', height: '40px' }} />
            Aruna Xerox
          </Link>
          <button className="menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
            <motion.span 
              animate={{ 
                translateY: isOpen ? 7 : 0, 
                rotate: isOpen ? 45 : 0 
              }} 
            />
            <motion.span 
              animate={{ 
                opacity: isOpen ? 0 : 1 
              }} 
            />
            <motion.span 
              animate={{ 
                translateY: isOpen ? -7 : 0, 
                rotate: isOpen ? -45 : 0 
              }} 
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="overlay-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ pointerEvents: 'all' }}
          >
            <ul className="overlay-links">
              {links.map((link, i) => (
                <li key={link.name}>
                  <Link href={link.href} className={pathname === link.href ? 'active' : ''}>
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "100%" }}
                      transition={{ 
                        duration: 0.6, 
                        ease: [0.16, 1, 0.3, 1],
                        delay: 0.1 + (i * 0.1) 
                      }}
                    >
                      {link.name}
                    </motion.div>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
