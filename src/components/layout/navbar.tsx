'use client';

import Link from 'next/link';
import React, { useEffect } from 'react';

import { Button } from '../ui/button';

export default function NavBar() {
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('#navbar');
      if (window.scrollY > window.innerHeight - 100) {
        navbar?.classList.add('navbar-visible');
        navbar?.classList.remove('navbar-invisible');
      } else {
        navbar?.classList.remove('navbar-visible');
        navbar?.classList.add('navbar-invisible');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      id="navbar"
      className="claymorph-hero navbar-invisible fixed left-0 z-[100] flex h-24 w-full items-center justify-between rounded-b-2xl bg-accent px-4 shadow-sm backdrop-blur-md transition-transform duration-300 md:px-8 lg:px-16"
    >
      <h1 className="text-xl font-bold text-text">ScanIt</h1>
      <div className="flex items-center gap-4">
        <Link href="/" className="font-worksans text-sm text-text md:text-base">
          Features
        </Link>
        <Link href="/about" className="font-worksans text-sm text-text md:text-base">
          How It Works
        </Link>
        <Link href="/contact" className="font-worksans text-sm text-text md:text-base">
          About
        </Link>
        <Button
          variant="default"
          className="claymorph-btn rounded-full bg-secondary font-nunito text-white md:py-6 md:text-lg"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
}
