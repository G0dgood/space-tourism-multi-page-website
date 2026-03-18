"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const backgroundMap: Record<string, string> = {
  "/": "home",
  "/destination": "destination",
  "/crew": "crew",
  "/technology": "technology",
};

export default function PageBackground() {
  const pathname = usePathname();
  const [bgClass, setBgClass] = useState("home");

  useEffect(() => {
    // Exact match or starts with for nested routes (though we mainly have top-level)
    const key = Object.keys(backgroundMap).find(
      (path) => pathname === path || (path !== "/" && pathname.startsWith(path))
    );
    setBgClass(backgroundMap[key || "/"]);
  }, [pathname]);

  return (
    <div className="fixed inset-0 -z-10 h-full w-full pointer-events-none">
      <div
        className={`h-full w-full bg-cover bg-center bg-no-repeat transition-all duration-700 bg-${bgClass}-mobile md:bg-${bgClass}-tablet lg:bg-${bgClass}-desktop`}
      />
    </div>
  );
}
