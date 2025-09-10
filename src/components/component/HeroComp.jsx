import { HiArrowRight, HiMap } from "react-icons/hi";

export const HeroComp = () => {
  return (
    <main className="flex flex-col max-w-7xl mx-auto md:flex-row items-center justify-between gap-10 w-full py-16 px-4 md:px-10 text-white">
      {/* Left side: text content */}
      <div className="flex flex-col max-w-xl space-y-6 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Explore the World, One Country at a Time
        </h1>
        <p className="text-lg text-gray-300">
          Discover fascinating cultures, stunning landscapes, and hidden gems
          from every corner of the globe. Whether you’re planning your next trip
          or just curious, <span className="font-semibold text-white">WorldAtlas</span> brings the world closer to you.
        </p>
        <button className="w-fit px-6 py-2 flex items-center gap-3 text-lg border border-white cursor-pointer hover:scale-105 font-semibold rounded-2xl shadow-md hover:bg-blue-600 transition-all duration-300">
          Explore Now
          <HiArrowRight className="mt-1" />
        </button>
      </div>

      {/* Right side: icon */}
      <div className="mt-10 md:mt-0 flex-shrink-0">
        <HiMap className="text-[12rem] md:text-[18rem] text-blue-500 drop-shadow-lg" />
      </div>
    </main>
  );
};
