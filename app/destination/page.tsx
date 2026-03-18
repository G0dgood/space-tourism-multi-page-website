"use client";

import Image from "next/image";
import { useState } from "react";
import data from "@/app/data.json";
import { Destination } from "@/lib/types";

export default function DestinationPage() {
  const [activeTab, setActiveTab] = useState(0);
  const destinations: Destination[] = data.destinations;
  const current = destinations[activeTab];

  // Map image paths from data.json to public folder
  const getImagePath = (path: string) => path.replace("./assets", "/assets");

  return (
    <main className="flex flex-col items-center px-6 pb-12 pt-12 md:px-24 md:pt-24 lg:items-start lg:px-40 lg:pb-24">
      <h5 className="nav-text mb-8 md:mb-16 md:self-start md:text-[20px] lg:text-[28px]">
        <span className="mr-4 font-bold opacity-25">01</span> Pick your destination
      </h5>

      <div className="flex w-full flex-col items-center lg:flex-row lg:justify-between lg:gap-32">
        {/* Left: Image */}
        <div className="flex flex-1 items-center justify-center py-8 lg:py-0">
          <div className="relative h-44 w-44 md:h-[300px] md:w-[300px] lg:h-[445px] lg:w-[445px] transition-all duration-500 animate-in fade-in zoom-in spin-in rotate-180">
            <Image
              src={getImagePath(current.images.webp)}
              alt={current.name}
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          {/* Tabs */}
          <ul className="flex h-8 gap-8">
            {destinations.map((dest, index) => (
              <li key={dest.name}>
                <button
                  onClick={() => setActiveTab(index)}
                  className={`nav-text h-full border-b-4 transition-all duration-300 hover:border-white/50 pb-2 ${
                    activeTab === index ? "border-white text-white" : "border-transparent text-blue-light"
                  }`}
                >
                  {dest.name}
                </button>
              </li>
            ))}
          </ul>

          <h2 className="mt-8 text-[56px] md:text-[80px] lg:text-[100px]">
            {current.name}
          </h2>

          <p className="max-w-[444px] text-blue-light leading-relaxed md:text-[16px] lg:text-[18px]">
            {current.description}
          </p>

          <div className="my-8 h-[1px] w-full bg-[#383B4B] lg:my-12" />

          {/* Stats */}
          <div className="flex w-full flex-col gap-8 md:flex-row md:justify-center lg:justify-start lg:gap-20">
            <div className="flex flex-col gap-3">
              <span className="nav-text text-[14px] text-blue-light">Avg. distance</span>
              <span className="font-bellefair text-[28px] uppercase">{current.distance}</span>
            </div>
            <div className="flex flex-col gap-3">
              <span className="nav-text text-[14px] text-blue-light">Est. travel time</span>
              <span className="font-bellefair text-[28px] uppercase">{current.travel}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
