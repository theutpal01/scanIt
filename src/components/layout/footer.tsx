import Link from 'next/link';
import React from 'react';

import { Button } from '../ui/button';

export default function Footer() {
  return (
    <div className="flex h-[35rem] w-full flex-col justify-between rounded-t-3xl bg-background-3 p-8">
      <div className="flex flex-col items-center justify-between md:flex-row">
        <h2 className="flex-1 font-worksans text-xl text-text-2 md:text-2xl">
          ScanIt
        </h2>
        <div className="flex flex-1 items-center gap-4">
          <Link
            href="/"
            className="font-worksans text-sm text-text-2 md:text-base">
            Features
          </Link>
          <Link
            href="/about"
            className="font-worksans text-sm text-text-2 md:text-base">
            How It Works
          </Link>
          <Link
            href="/contact"
            className="font-worksans text-sm text-text-2 md:text-base">
            About
          </Link>
          <Button
            variant="default"
            className="claymorph-btn rounded-full bg-background-2 font-nunito text-text md:py-6 md:text-lg">
            Get Started
          </Button>
        </div>
      </div>
      <div className="flex flex-col items-center justify-between md:flex-row">
        <div className="flex-1">
          <p className="font-worksans text-sm text-text-2 md:text-base">
            Security insights you can trust
          </p>
          <p className="font-worksans text-sm text-text-2 md:text-base">
            Automated website and source code security analysis for modern web
            applications.
          </p>
        </div>
        <p className="flex-1 font-worksans text-sm text-text-2 md:text-base">
          © 2024 ScanIt. All rights reserved.
        </p>
      </div>
    </div>
  );
}
