import React, { useEffect, useRef, useState } from "react";

const StatCard = ({ value, label, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const duration = 1200;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <div className="bg-[#4b3a26] text-white rounded-xl py-6 text-center">
      <h3 className="text-xl md:text-3xl font-bold">{count}+</h3>
      <p className="text-[12px] md:text-sm mt-2 opacity-80">{label}</p>
    </div>
  );
};

const AboutCinelens = () => {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section data-aos="fade-up" ref={sectionRef} className="w-full py-4 md:py-16 sm:py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">

        {/* TOP LABEL */}
        <p className="relative inline-block text-sm text-gray-700 mb-4 after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-[1px] after:bg-gray-700">
          About CineLens
        </p>

        {/* HEADING */}
        <h1 className="text-[24px] sm:text-[42px] lg:text-[52px] leading-tight font-normal text-black max-w-5xl">
          Every frame I capture is a story waiting to be told—moments of
          emotion, beauty, and truth preserved with intention and artistry.
        </h1>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 md:gap-12 mt-12 items-start">

          {/* STATS */}
          <div className="grid grid-cols-3 gap-4 mb-6 lg:mb-12">
            <StatCard value={17} label="Years Experience" start={startCount} />
            <StatCard value={421} label="Happy Clients" start={startCount} />
            <StatCard value={517} label="Projects Completed" start={startCount} />
          </div>

          {/* TEXT */}
          <div className="text-sm sm:text-base text-gray-600 leading-relaxed">
            <p>
              CineLens is a photography brand driven by emotion, detail, and cinematic storytelling.
              We believe every moment deserves to be preserved with authenticity and artistry.
              From personal celebrations to professional shoots, we focus on real expressions and timeless visuals.
              Our goal is to turn fleeting moments into memories you’ll cherish forever.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutCinelens;
