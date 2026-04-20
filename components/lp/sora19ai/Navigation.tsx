'use client';

import Link from 'next/link';
import { useState } from 'react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { href: '/sora19ai', label: 'Home' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className="sora19ai-nav">
      <div className="sora19ai-nav-container">
        <Link href="/sora19ai" className="sora19ai-nav-logo">
          sora19ai
        </Link>
        
        {/* Desktop Navigation */}
        <div className="sora19ai-nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="sora19ai-nav-link">
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="sora19ai-nav-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="メニューを開く"
        >
          <span className={`sora19ai-hamburger ${isMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sora19ai-nav-mobile">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="sora19ai-nav-mobile-link"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
