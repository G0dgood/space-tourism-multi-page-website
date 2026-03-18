import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-136px)] flex-col items-center justify-between px-6 pb-12 pt-12 md:px-40 md:pb-24 lg:flex-row lg:items-end lg:pb-32 lg:pt-32">
      <div className="flex max-w-[450px] flex-col items-center gap-4 text-center lg:items-start lg:text-left">
        <h5 className="nav-text text-blue-light md:text-[20px] lg:text-[28px]">
          So, you want to travel to
        </h5>
        <h1 className="text-[80px] leading-[100px] md:text-[150px] md:leading-[150px]">
          Space
        </h1>
        <p className="text-blue-light leading-relaxed md:text-[16px] lg:text-[18px]">
          Let’s face it; if you want to go to space, you might as well genuinely go to 
          outer space and not hover kind of on the edge of it. Well sit back, and relax 
          because we’ll give you a truly out of this world experience!
        </p>
      </div>

      <div className="flex items-center justify-center pt-20 lg:pt-0">
        <Link
          href="/destination"
          className="group relative flex h-40 w-40 items-center justify-center rounded-full bg-white text-navy transition-all duration-300 md:h-60 md:w-60 lg:h-68 lg:w-68"
        >
          <span className="relative z-10 font-bellefair text-[20px] uppercase tracking-[1.25px] md:text-[32px]">
            Explore
          </span>
          <div className="absolute inset-0 h-full w-full rounded-full bg-white/10 transition-all duration-500 ease-out group-hover:scale-[1.5]" />
        </Link>
      </div>
    </main>
  );
}
