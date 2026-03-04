'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/data';
import { FiMenu, FiX, FiPhone, FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = (id: number) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveDropdown(id);
  };

  const closeDropdownWithDelay = (delay = 180) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setActiveDropdown(null), delay);
  };

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg py-2'
          : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/images/logo.jpg"
              alt="HT Education"
              width={50}
              height={50}
              className="w-12 h-12"
            />
            <div className="hidden md:block">
              <div className="font-heading text-xl font-bold text-ht-red">
                HT Education
              </div>
              <div className="text-xs text-gray-600">Tiếng Anh Thực Chiến</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <div
                key={link.id}
                className="relative"
                onMouseEnter={() => link.submenu && openDropdown(link.id)}
                onMouseLeave={() => link.submenu && closeDropdownWithDelay()}
              >
                <Link
                  href={link.href}
                  className="text-gray-700 hover:text-ht-red font-medium 
                            transition-colors duration-200 flex items-center gap-1"
                >
                  {link.label}
                  {link.submenu && <FiChevronDown size={16} />}
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {link.submenu && activeDropdown === link.id && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 mt-2 w-48 bg-white 
                                rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                      // Quan trọng: hover vào dropdown thì giữ menu mở
                      onMouseEnter={() => openDropdown(link.id)}
                      onMouseLeave={() => closeDropdownWithDelay()}
                    >
                      {link.submenu.map((item, idx) => (
                        <Link
                          key={idx}
                          href={item.href}
                          className="block px-4 py-2 text-gray-700 
                                    hover:bg-ht-red/5 hover:text-ht-red 
                                    transition-colors duration-200"
                          onClick={() => setActiveDropdown(null)}
                          onMouseEnter={() => openDropdown(link.id)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>


          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${SITE_CONFIG.phone[0].replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-ht-red font-semibold"
            >
              <FiPhone />
              {SITE_CONFIG.phone[0]}
            </a>
            <Link href="/contact" className="btn-primary">
              Đăng ký tư vấn
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <div key={link.id}>
                  <Link
                    href={link.href}
                    className="block py-2 text-gray-700 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.submenu && (
                    <div className="ml-4 space-y-2 mt-2">
                      {link.submenu.map((item, idx) => (
                        <Link
                          key={idx}
                          href={item.href}
                          className="block py-1 text-sm text-gray-600"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                className="block btn-primary text-center mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Đăng ký tư vấn
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
