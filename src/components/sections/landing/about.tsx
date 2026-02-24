import Image from 'next/image';
import React from 'react';

import { Button } from '@/components/ui/button';

export default function About() {
  const features = [
    {
      title: 'For Developers',
      subheading: 'Clarity & Awareness',
      description:
        'Understand what your application is built on by identifying third-party dependencies, outdated libraries, and potential vulnerabilities before they become security risks.',
      icon: '/ui/about/1.svg',
    },
    {
      title: 'For Students',
      subheading: 'Learning & Insight',
      description:
        'Gain practical exposure to real-world web security concepts by analyzing live websites and source code repositories in a structured and visual way.',
      icon: '/ui/about/2.svg',
    },
    {
      title: 'For Small Teams',
      subheading: 'Stability & Security',
      description:
        'Quickly assess the security posture of applications by scanning repositories and websites to support safer development and informed technical decisions.',
      icon: '/ui/about/3.svg',
    },
  ];

  return (
    <div className="my-16 flex min-h-screen w-full flex-col items-center justify-center px-4 md:px-8 lg:px-16">
      <h2 className="my-16 text-center text-xl text-black">About Project</h2>
      <div className="flex w-full flex-col gap-8 py-16 lg:flex-row">
        <h2 className="flex-1 font-nunito text-3xl font-semibold text-text md:text-5xl lg:text-7xl">
          Smart Security for Modern Web Applications
        </h2>
        <p className="flex-1 font-worksans text-text-3 md:text-lg lg:text-xl">
          This project is built with the belief that understanding web
          application security should be simple, accessible, and
          automated—whether you are an individual developer, a student, or part
          of a growing engineering team.
        </p>
      </div>

      <div className="flex w-full flex-col justify-center py-16 font-worksans lg:flex-row">
        {features.map((feature, index) => (
          <div
            className={`flex flex-1 flex-col justify-center gap-4 border-b-2 border-text py-10 text-text md:px-6 lg:gap-8 lg:border-b-0 lg:border-r-2`}
            key={index}>
            <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:justify-center lg:gap-8">
              <Image
                src={feature.icon}
                alt={feature.title}
                className="aspect-square h-10 w-10 object-cover object-center"
                width={50}
                height={50}
              />
              <h3 className="font-nunito text-3xl md:text-5xl">
                {feature.title}
              </h3>
            </div>
            <h4 className="text-xl md:text-3xl">{feature.subheading}</h4>
            <p className="md:text-xl">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="flex min-h-[28rem] w-full flex-col-reverse gap-8 lg:flex-row">
        <div className="claymorph-hero flex flex-1 flex-col justify-evenly gap-6 rounded-3xl bg-secondary p-8 font-worksans text-text-2">
          <h2 className="font-nunito text-4xl font-medium lg:text-6xl">
            A structured security analysis built for developers
          </h2>
          <p>
            This platform follows a systematic approach to web security
            analysis—focusing on dependency visibility, vulnerability detection,
            and configuration awareness. Each scan is designed to provide
            meaningful insights rather than raw data.
          </p>
          <Button className="claymorph-btn w-fit rounded-full bg-primary p-6 font-nunito text-lg">
            Learn More
          </Button>
        </div>
        <div className="claymorph-hero flex-1 rounded-3xl bg-accent p-8">
          <Image
            src="/ui/card.png"
            alt="About Image"
            className="aspect-video h-full w-full rounded-3xl object-cover object-center"
            width={1024}
            height={728}
          />
        </div>
      </div>
    </div>
  );
}
