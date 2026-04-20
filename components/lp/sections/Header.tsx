'use client';

import React, { useState } from 'react';
import Link from '../ui/Link';
import Image from 'next/image';
import Button from '../ui/Button';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || '/';
  const APPLY_FORM_URL = 'https://forms.gle/n2zor6VJRQgMtrdx6';
  const HEADER_OFFSET_PX = 88; // fixed header height offset for anchor scroll

  const navItems = [
    { href: '#about', label: 'コミュニティについて', ariaLabel: 'コミュニティについてのセクションに移動' },
    { href: '#features', label: '活動内容', ariaLabel: '活動内容のセクションに移動' },
    { href: '#company', label: '企業・協賛・教育機関の方', ariaLabel: '企業・協賛・教育機関の方向けセクションに移動' },
  ] as const;

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const scrollToAnchor = (hash: string) => {
    if (typeof window === 'undefined') return;
    const el = document.querySelector(hash) as HTMLElement | null;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET_PX;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const handleLinkClick =
    (href: string, closeMobileMenu: boolean) =>
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (href.startsWith('#')) {
        e.preventDefault();
        scrollToAnchor(href);
      }
      if (closeMobileMenu) setMobileMenuOpen(false);
    };

  const handleApplyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(APPLY_FORM_URL, '_blank', 'noopener,noreferrer');
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed w-full bg-white shadow-sm z-50">
      <div className="container mx-auto px-4 sm:px-6 py-2 sm:py-3 flex justify-between items-center relative">
        <div className="flex items-center">
          <Link
            href={siteUrl}
            ariaLabel="gakuse.ai（LPトップ）へ移動"
            className="inline-flex items-center"
            title="gakuse.ai"
          >
            <Image
              src="/gakuse-ai-logo-new.jpeg"
              alt="gakuse.ai ロゴ"
              width={160}
              height={90}
              sizes="(max-width: 640px) 200px, 260px"
              className="object-contain h-12 sm:h-14 md:h-16 w-auto"
              priority
            />
            <span className="sr-only">gakuse.ai</span>
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link-enhanced"
              ariaLabel={item.ariaLabel}
              onClick={handleLinkClick(item.href, false)}
            >
              {item.label}
            </Link>
          ))}
          <Button
            onClick={handleApplyClick}
            variant="primary"
            size="sm"
            className="!bg-gradient-to-r !from-indigo-600 !to-purple-600 hover:!from-indigo-700 hover:!to-purple-700 !text-white !shadow-md px-5"
            ariaLabel="参加申し込みフォームを開く"
          >
            参加する
          </Button>
        </nav>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            onClick={toggleMobileMenu}
            size="sm"
            className="text-gray-700 focus:outline-none btn-touch w-11 h-11 min-w-[44px] min-h-[44px] !p-0 rounded-full flex items-center justify-center border border-indigo-100 hover:border-indigo-300 hover:text-indigo-600 shadow-sm bg-white"
            ariaLabel={mobileMenuOpen ? 'モバイルメニューを閉じる' : 'モバイルメニューを開く'}
          >
            {mobileMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 rounded-b-lg overflow-hidden">
            <nav className="flex flex-col py-3 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-gray-800 hover:bg-indigo-50"
                  ariaLabel={item.ariaLabel}
                  onClick={handleLinkClick(item.href, true)}
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                className="text-left px-4 py-2 text-indigo-700 font-semibold hover:bg-indigo-50"
                aria-label="参加申し込みフォームを開く"
                onClick={handleApplyClick}
              >
                参加する
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;