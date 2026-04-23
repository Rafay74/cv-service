import React from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';

export function Header() {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Packages', href: '#packages' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQs', href: '#faqs' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-outline bg-cream/90 backdrop-blur-md">
      <div className="container-custom px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-serif font-semibold text-2xl text-primary tracking-tight">
          Calibre<span className="text-secondary ml-1">CV</span>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-semibold tracking-wide text-text-main hover:text-secondary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        
        <div className="flex items-center gap-4">
          <Link href="#contact" className="hidden sm:block">
            <Button variant="primary">Free Resume Review</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
