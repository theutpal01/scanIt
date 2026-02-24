import React from 'react';

export default function WhiteBadge({ text }: { text: string }) {
  return (
    <div className="claymorph-hero rounded-lg bg-white p-4 font-worksans text-xs font-medium text-text md:text-sm lg:text-base">
      {text}
    </div>
  );
}
