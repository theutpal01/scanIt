'use client';
import dynamic from 'next/dynamic';
import React from 'react';

import { Button } from '../../ui/button';

const Scene = dynamic(() => import('../scene'), { ssr: false });

export default function HeroSection() {
  return (
    <div className="flex h-screen w-full bg-primary">
      <div className="claymorph-hero flex h-full w-screen flex-col items-center justify-center gap-8 bg-background px-4 md:h-[95%] md:rounded-b-4xl md:px-8 lg:flex-row-reverse lg:gap-16 lg:px-16">
        <div className="h-full w-full flex-1">
          <Scene />
        </div>
        <div className="flex flex-1 flex-col items-start justify-center gap-3 font-worksans">
          <h1 className="font-nunito text-4xl font-semibold text-text lg:text-7xl">
            Modern Web Security, Simplified
          </h1>
          <p className="text-text-3 lg:text-lg">
            A unified platform to analyze website dependencies, GitHub repositories, and application
            security risks.
          </p>
          <Button className="claymorph-btn mt-2 rounded-full bg-background-3 p-6 text-lg text-text-2 shadow-md shadow-background-3 transition-transform duration-100">
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
}
