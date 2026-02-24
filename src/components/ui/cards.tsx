import Image from 'next/image';
import React from 'react';

import WhiteBadge from './badges';

export default function FeatureCard({
  image,
  title,
  description,
  tags,
  side = 'left',
}: {
  image: string;
  title: string;
  description: string;
  tags: string[];
  side?: 'left' | 'right';
}) {
  return (
    <div
      className={`flex items-center lg:my-16 lg:h-[35rem] ${side === 'left' ? 'lg:justify-start' : 'lg:justify-end'}`}
    >
      <div
        className={`claymorph-hero flex h-full flex-col items-center justify-center gap-4 rounded-3xl bg-background p-8 shadow-background-3 transition-transform duration-100 lg:my-16 lg:w-9/12 ${side === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'} font-worksans text-text`}
      >
        <Image src={image} alt={title} className="lg:w-1/2" width={500} height={500} />
        <div className="flex h-full w-full flex-col items-start justify-evenly gap-4 md:w-1/2 md:px-8 lg:p-8">
          <h1 className="font-nunito text-2xl font-semibold md:text-3xl lg:text-5xl">{title}</h1>
          <p className="md:text-lg">{description}</p>
          <div className="hidden gap-4 md:flex">
            {tags.map((text, index) => (
              <WhiteBadge key={index} text={text} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function GhostCard({
  image,
  number,
  title,
  description,
  side = 'left',
}: {
  image: string;
  number: string;
  title: string;
  description: string;
  side?: 'left' | 'right';
}) {
  return (
    <div
      className={`flex h-full items-center md:my-16 lg:h-[20rem] xl:h-[35rem] ${side === 'left' ? 'justify-start' : 'justify-end'}`}
    >
      <div
        className={`my-16 flex h-full w-full flex-col-reverse items-center justify-center gap-4 rounded-3xl shadow-background-3 transition-transform duration-100 md:p-8 ${side === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'} font-worksans text-text`}
      >
        <div className="flex h-fit w-full items-center justify-evenly gap-4 md:p-8 lg:w-3/5 xl:w-1/2">
          <h2 className="hidden font-worksans text-[12rem] font-semibold text-background md:block xl:text-[15rem]">
            {number}
          </h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <h2 className="block rounded-xl border-4 border-accent px-2 font-worksans text-[3rem] font-semibold leading-none text-background md:hidden">
                {number}
              </h2>
              <h2 className="font-nunito text-xl font-semibold md:text-3xl xl:text-5xl">{title}</h2>
            </div>
            <p className="md:text-lg">{description}</p>
          </div>
        </div>
        <div className="hidden h-fit w-0 items-center justify-evenly gap-4 p-8 lg:flex lg:w-2/5 xl:w-1/2">
          <Image
            src={image}
            alt={title}
            className="h-full w-full rounded-2xl object-cover object-center"
            width={500}
            height={500}
          />
        </div>
      </div>
    </div>
  );
}
