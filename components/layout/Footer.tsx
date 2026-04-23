import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-primary text-cream py-16">
      <div className="container-custom px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <Link href="/" className="font-serif font-semibold text-3xl tracking-tight mb-4 inline-block">
            Calibre<span className="text-secondary ml-1">CV</span>
          </Link>
          <p className="text-cream/80 text-lg font-sans max-w-sm mb-8">
            Heritage Modernity in Career Strategy.
          </p>
          <p className="text-sm text-cream/60">
            © {new Date().getFullYear()} Calibre CV. All rights reserved.
          </p>
        </div>
        
        <div>
          <h4 className="font-sans font-semibold tracking-wider text-sm mb-6 text-cream/90 uppercase">Navigation</h4>
          <ul className="flex flex-col gap-4">
            <li><Link href="#about" className="text-cream/70 hover:text-secondary transition-colors">About</Link></li>
            <li><Link href="#services" className="text-cream/70 hover:text-secondary transition-colors">Services</Link></li>
            <li><Link href="#packages" className="text-cream/70 hover:text-secondary transition-colors">Packages</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-sans font-semibold tracking-wider text-sm mb-6 text-cream/90 uppercase">Legal</h4>
          <ul className="flex flex-col gap-4">
            <li><Link href="#" className="text-cream/70 hover:text-secondary transition-colors">Terms of Service</Link></li>
            <li><Link href="#" className="text-cream/70 hover:text-secondary transition-colors">Privacy Policy</Link></li>
            <li><Link href="#contact" className="text-cream/70 hover:text-secondary transition-colors">Contact</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
