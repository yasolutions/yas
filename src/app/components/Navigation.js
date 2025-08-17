'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Smooth scroll function
  const smoothScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      const headerOffset = 80; // Account for fixed navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    // Close mobile menu after clicking
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Image
              src="/logo.png"
              alt="Your Account Solutions Logo"
              width={120}
              height={40}
              className="mr-3"
            />
            <h1 className="sm:text-3xl text-sm font-bold gold-text">Your Account Solutions</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => smoothScrollTo(item.id)}
                  className="text-gray-600 hover:text-yellow-600 px-3 py-2 text-sm font-medium transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => {
                const message = `Hi! I'm interested in your accounting and payroll services. Could you provide more information about getting started?`;
                const whatsappUrl = `https://wa.me/6583748584?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className="gold-gradient text-white px-6 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-yellow-600 p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => smoothScrollTo(item.id)}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-yellow-600 text-sm font-medium"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                const message = `Hi! I'm interested in your accounting and payroll services. Could you provide more information about getting started?`;
                const whatsappUrl = `https://wa.me/6583748584?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
                setIsMenuOpen(false);
              }}
              className="block mx-3 my-2 gold-gradient text-white px-4 py-2 rounded-lg text-sm font-medium text-center w-auto"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
