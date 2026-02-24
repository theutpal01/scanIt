import React from 'react';

export default function Header({
  heading,
  title,
  content,
  children,
}: {
  heading: string;
  title: string;
  content: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="my-24 flex flex-col items-center justify-center gap-2 text-center font-nunito text-text">
      <h1 className="mb-16 text-lg text-black lg:text-xl">{heading}</h1>
      <h2 className="text-2xl font-semibold md:text-4xl lg:w-3/5 lg:text-7xl">
        {title}
      </h2>
      <p className="text-base text-gray-500 lg:text-lg">{content}</p>
      {children}
    </div>
  );
}
