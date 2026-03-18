"use client";

import Image from "next/image";
import { useState } from "react";
import data from "@/app/data.json";
import { CrewMember } from "@/lib/types";

export default function CrewPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const crew: CrewMember[] = data.crew;
  const current = crew[activeIndex];

  const getImagePath = (path: string) => path.replace("./assets", "/assets");

  return (
    <main className="flex flex-col items-center px-6 pb-0 pt-12 md:px-24 md:pt-24 lg:items-start lg:px-40 lg:pb-0">
      <h5 className="nav-text mb-8 md:mb-16 md:self-start md:text-[20px] lg:text-[28px]">
        <span className="mr-4 font-bold opacity-25">02</span> Meet your crew
      </h5>

      <div className="flex w-full flex-col-reverse items-center justify-between lg:flex-row lg:items-end">
        {/* Left: Content */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:pb-24 lg:text-left">
          {/* Mobile Order: Content -> Dots -> Image (sometimes) */}
          <div className="flex flex-col-reverse items-center lg:flex-col lg:items-start">
            {/* Dots (Desktop: above content or below?) -> Usually below on desktop */}
            
            <div className="flex flex-col items-center lg:items-start">
              <h4 className="opacity-50 text-[16px] md:text-[24px] lg:text-[32px] mb-2 uppercase">
                {current.role}
              </h4>
              <h3 className="text-[24px] md:text-[40px] lg:text-[56px] mb-6 uppercase">
                {current.name}
              </h3>
              <p className="max-w-[444px] text-blue-light leading-relaxed md:text-[16px] lg:text-[18px] mb-12">
                {current.bio}
              </p>
            </div>

            {/* Dots */}
            <ul className="flex gap-4 mb-8 lg:mb-0 lg:mt-12">
              {crew.map((_, index) => (
                <li key={index}>
                  <button
                    onClick={() => setActiveIndex(index)}
                    className={`h-3 w-3 rounded-full transition-all duration-300 hover:bg-white/50 ${
                      activeIndex === index ? "bg-white" : "bg-white/17"
                    }`}
                    aria-label={`Go to crew member ${index + 1}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Image */}
        <div className="flex flex-1 items-end justify-center border-b border-[#383B4B] md:border-none w-full lg:w-auto h-[223px] md:h-auto overflow-hidden">
          <div className="relative h-full w-[177px] md:h-[532px] md:w-[456px] lg:h-[712px] lg:w-[568px] transition-all duration-500 animate-in fade-in slide-in-from-right">
            <Image
              src={getImagePath(current.images.webp)}
              alt={current.name}
              fill
              className="object-contain object-bottom"
              priority
            />
          </div>
        </div>
      </div>
    </main>
  );
}
