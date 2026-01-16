import React, { useEffect, useRef, useState } from "react";
import ArrowButton from "../snippets/ArrowButton.jsx";

const StatCard = ({ count, label }) => {
  return (
    <div className="bg-[#4b3a26] text-white rounded-xl py-5 md:py-6 text-center">
      <h3 className="text-2xl md:text-3xl font-bold">
        {count}+
      </h3>
      <p className="text-xs md:text-sm mt-2 opacity-80">{label}</p>
    </div>
  );
};



const AboutUsSection = () => {
  const statsRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const [stats, setStats] = useState({
    experience: 0,
    clients: 0,
    projects: 0,
  });

  const target = {
    experience: 17,
    clients: 421,
    projects: 517,
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateStats();
        }
      },
      { threshold: 0.4 }
    );

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateStats = () => {
    const duration = 1500;
    const startTime = performance.now();

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);

      setStats({
        experience: Math.floor(progress * target.experience),
        clients: Math.floor(progress * target.clients),
        projects: Math.floor(progress * target.projects),
      });

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  };

  return (
    <section data-aos="fade-up" className="w-full  py-4 md:py-14">
      <div className="mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>
          <p className="text-xs md:text-sm text-gray-800 mb-2 tracking-wide relative">
            About Us
            <span className="absolute left-0 -bottom-1 w-10 h-[1.5px] bg-gray-500"></span>
          </p>

          <div className="flex gap-4 md:gap-6 justify-start items-start">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819630028-0F9A2432.JPG?alt=media&token=6ae45c60-827d-40f7-873d-4de20a8b41dd"
              className="w-1/2 mt-12 md:mt-20 rounded-2xl object-contain"
            />
            <img
              src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819637025-1.JPG?alt=media&token=744a2581-2689-482d-8bbc-55d978a97abd"
              className="w-1/2 rounded-2xl object-contain"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <h2 className="text-2xl md:text-5xl font-semibold mb-4 md:mb-10 leading-tight">
  Through the Lens Exploring My <br className="hidden md:block" />
  World Of{" "}
 <span className="relative inline-block">
  <span className="relative z-10">Photography</span>

  {/* Softer curved, wider underline */}
  <svg
    viewBox="0 0 260 50"   // 👈 width increased
    className="hidden md:block absolute left-[-46px] -bottom-8 w-[130%] h-12 pointer-events-none"
    fill="none"
  >
    <path
      d="M5 30 Q130 18 255 30"   // 👈 curve flattened
      stroke="#000"
      strokeWidth="3"
      strokeLinecap="round"
      className="underline-loop"
    />
    <path
      d="M5 38 Q130 26 255 38"   // 👈 second line flatter
      stroke="#000"
      strokeWidth="3"
      strokeLinecap="round"
      className="underline-loop delay-150"
    />
  </svg>
</span>

</h2>


          <p className="text-sm md:text-base text-gray-700 mb-8">
            Photography, for me, is more than capturing images — it’s about preserving emotions, fleeting moments, and stories that deserve to be remembered. Through every frame, I strive to translate real feelings into timeless visuals, blending creativity with technical precision to create photographs that truly resonate.
          </p>

          {/* STATS */}
          <div
            ref={statsRef}
            className="grid grid-cols-3 gap-3 md:gap-4 mb-10 md:mb-12"
          >
            <StatCard count={stats.experience} label="Years Experience" />
            <StatCard count={stats.clients} label="Happy Clients" />
            <StatCard count={stats.projects} label="Projects Completed" />
          </div>

          <ArrowButton
            text="Learn More"
            to="/about"
            bgColor="#443622"
            textColor="#fff"
            hoverBgColor="#3a2f20"
            iconBg="#fff"
            iconColor="#000"
            iconSize={18}
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
