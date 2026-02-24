import Image from 'next/image';
import React from 'react';

import { GhostCard } from '../../ui/cards';
import Header from '../../ui/headers';

export default function HowItWorks() {
  return (
    <>
      <div className="flex w-full flex-col items-center justify-center bg-primary px-4 md:px-8 lg:px-16">
        <Header
          heading="How It Works"
          title="How Our Security Analysis Works"
          content="A simple, automated process to analyze application security in minutes."
        ></Header>

        <div>
          <GhostCard
            side="left"
            image="/ui/works/one.png"
            number="1"
            title="Provide a Website or Repository"
            description="Enter a public website URL or connect your GitHub account to select a repository for analysis."
          />
          <GhostCard
            side="right"
            image="/ui/works/two.png"
            number="2"
            title="Automated Security Analysis"
            description="Our system scans dependencies, checks for known vulnerabilities, and analyzes security configurations in real time."
          />
          <GhostCard
            side="left"
            image="/ui/works/three.png"
            number="3"
            title="View Detailed Security Report"
            description="Receive a structured report highlighting risks, vulnerable components, and actionable insights."
          />
        </div>
      </div>
      <div className="relative h-[75vh] w-full">
        <div className="absolute left-0 top-0 h-full w-full bg-green-700/25"></div>
        <Image
          src="/ui/hiw.jpg"
          alt="How It Works"
          className="aspect-video h-[75vh] w-full object-cover object-center"
          width={1024}
          height={728}
        />
      </div>
    </>
  );
}
