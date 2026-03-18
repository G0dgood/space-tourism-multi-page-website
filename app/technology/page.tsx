"use client";

import Image from "next/image";
import { useState } from "react";
import data from "@/app/data.json";
import { Technology } from "@/lib/types";

export default function TechnologyPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const technology: Technology[] = data.technology;
  const current = technology[activeIndex];

  const getImagePath = (path: string) => path.replace("./assets", "/assets");

  return (
    <main className="flex flex-col items-center pb-12 pt-12 md:pt-24 lg:items-start lg:pl-40 lg:pb-24">
      <h5 className="nav-text mb-8 px-6 md:mb-16 md:self-start md:px-24 md:text-[20px] lg:px-0 lg:text-[28px]">
        <span className="mr-4 font-bold opacity-25">03</span> Space launch 101
      </h5>

      <div className="flex w-full flex-col items-center lg:flex-row-reverse lg:justify-between">
        {/* Top (Mobile/Tablet) / Right (Desktop): Image */}
        <div className="relative h-[170px] w-full md:h-[310px] lg:h-[527px] lg:w-[515px]">
          {/* Mobile/Tablet Landscape */}
          <div className="lg:hidden relative h-full w-full transition-all duration-500 animate-in fade-in slide-in-from-right">
            <Image
              src={getImagePath(current.images.landscape)}
              alt={current.name}
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* Desktop Portrait */}
          <div className="hidden lg:block relative h-full w-full transition-all duration-500 animate-in fade-in slide-in-from-right">
            <Image
              src={getImagePath(current.images.portrait)}
              alt={current.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Bottom (Mobile/Tablet) / Left (Desktop): Content + Tabs */}
        <div className="mt-12 flex flex-col items-center px-6 md:mt-16 lg:mt-0 lg:flex-row lg:items-center lg:gap-20 lg:px-0">
          {/* Number Tabs */}
          <ul className="flex gap-4 lg:flex-col lg:gap-8">
            {technology.map((_, index) => (
              <li key={index}>
                <button
                  onClick={() => setActiveIndex(index)}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/25 font-bellefair text-[16px] transition-all duration-300 md:h-[60px] md:w-[60px] md:text-[24px] lg:h-20 lg:w-20 lg:text-[32px] hover:border-white ${
                    activeIndex === index
                      ? "bg-white text-navy border-white"
                      : "bg-transparent text-white"
                  }`}
                >
                  {index + 1}
                </button>
              </li>
            ))}
          </ul>

          {/* Text Content */}
          <div className="mt-12 flex flex-col items-center text-center lg:mt-0 lg:items-start lg:text-left">
            <span className="nav-text text-[14px] text-blue-light md:text-[16px] mb-4">
              The terminology...
            </span>
            <h2 className="text-[24px] md:text-[40px] lg:text-[56px] mb-4 uppercase">
              {current.name}
            </h2>
            <p className="max-w-[444px] text-blue-light leading-relaxed md:text-[16px] lg:text-[18px]">
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
