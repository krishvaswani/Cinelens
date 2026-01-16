import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ArrowButton from "../snippets/ArrowButton.jsx";

const slides = [
  {
    id: 1,
    title: "Wedding Shoot",
    sub: "Explore more ›",
    image:
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000002668-0F9A9976.JPG?alt=media&token=7f585755-1d92-455c-b13b-9213a6d94f03",
    link: "/portfolio/weddings",
  },
  {
    id: 2,
    title: "Engagement Shoot",
    sub: "Explore more ›",
    image:
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000035648-1Z2A5040.JPG?alt=media&token=4932008e-0a89-419f-b813-f7be1d33d1cc",
    link: "/portfolio/engagement",
  },
  {
    id: 3,
    title: "Pre-Wedding Shoot",
    sub: "Explore more ›",
    image:
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000021744-0F9A8959%20copy.jpg?alt=media&token=3d953111-fdda-4b1c-9b25-c5ecf2896f7f",
    link: "/portfolio/pre-wedding",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const nextSlide = (current + 1) % slides.length;
  const orderedSlides = [
  ...slides.slice(current),
  ...slides.slice(0, current),
];

  /* 🔹 Auto slide */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section data-aos="fade-up" className="w-full h-screen p-[10px]">
      <div
        className="w-full h-full rounded-3xl relative overflow-hidden bg-cover bg-center transition-all duration-700"
        // style={{ backgroundImage: `url(${slides[current].image})` }}
      >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            {/* Mobile first */}
            <source
              src="https://res.cloudinary.com/dtcqayetz/video/upload/v1767681492/Cinelens_hero_mobile_oox3ui.mp4"
              type="video/mp4"
              media="(max-width: 768px)"
            />

            {/* Desktop */}
            <source
              src="https://res.cloudinary.com/dtcqayetz/video/upload/v1767681497/Cinelens_Hero_Video_1_u5panw.mp4"
              type="video/mp4"
              media="(min-width: 769px)"
            />
          </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* TEXT */}
        <div className="absolute top-20 left-6 right-6 lg:top-36 lg:left-16 max-w-3xl text-[#234850]">
          {/* <h1 className="text-[24px] lg:text-5xl font-bold leading-snug drop-shadow-lg">
            Framing life’s beautiful moments with every lens and shutter click.
          </h1> */}
        </div>

        {/* DESKTOP BOTTOM LEFT */}
        <div className="absolute bottom-10 left-10 hidden lg:flex">
          <ArrowButton
            text="Book Appointment"
            to="/appointment"
            bgColor="rgba(68,54,34,0.35)"
            textColor="#fff"
            borders="0.1px solid #f4f4f4"
            iconBg="#fff"
            iconColor="#000"
            iconSize={20}
          />
        </div>

        {/* DESKTOP RIGHT SLIDER */}
        <div className="absolute right-10 bottom-10 hidden lg:flex flex-col items-center gap-5">

          {/* Timeline */}
          <div className="flex items-center gap-2">
            <span className="text-white/80 text-sm">
              {String(current + 1).padStart(2, "0")}
            </span>

            <div className="w-56 h-[3px] bg-white/30 rounded-full overflow-hidden">
              <div
                key={current}
                className="h-full bg-white transition-all duration-[5000ms]"
                style={{ width: "100%" }}
              />
            </div>

            <span className="text-white/80 text-sm">
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          
            {/* Card Flow */}
<div className="relative w-[520px] h-[110px] overflow-hidden">
  <div className="flex gap-4 overflow-x-auto scrollbar-hide pr-10">

    {orderedSlides.map((slide, index) => {
      const isCurrent = index === 0;

      return (
        <Link
          key={slide.id}
          to={slide.link}
          className={`flex-shrink-0 flex items-center gap-3 p-3 py-6 rounded-xl
            backdrop-blur-md border transition-all
            ${isCurrent
              ? "w-[400px] bg-white/25 border-white/30"
              : "w-[320px] bg-white/10 border-white/10 opacity-70 hover:opacity-100"
            }`}
        >
          <img
            src={slide.image}
            className={`object-cover rounded-lg
              ${isCurrent ? "w-20" : "w-16"} h-full`}
            alt={slide.title}
          />

          <div className="text-white">
            <h3 className={`${isCurrent ? "text-lg" : "text-sm"} font-semibold`}>
              {slide.title}
            </h3>

            {isCurrent && (
              <p className="text-sm opacity-80 mt-1">
                {slide.sub}
              </p>
            )}
          </div>
        </Link>
      );
    })}

  </div>
</div>

        </div>

        {/* MOBILE BOTTOM STACK */}
        <div className="absolute bottom-6 left-4 right-4 flex flex-col gap-4 lg:hidden">

          <ArrowButton
            text="Book Appointment"
            to="/appointment"
            bgColor="rgba(68,54,34,0.35)"
            textColor="#fff"
            borders="0.1px solid #f4f4f4"
            iconBg="#fff"
            iconColor="#000"
            iconSize={18}
          />
   
          {/* Horizontal Row */}
  <div className="flex gap-4 overflow-x-auto scrollbar-hide pr-6">

  {orderedSlides.map((slide, index) => {
    const isCurrent = index === 0;

    return (
      <Link
        key={slide.id}
        to={slide.link}
        className={`flex-shrink-0 flex items-center gap-3 p-3 rounded-xl
          backdrop-blur-md border transition-all
          ${isCurrent
            ? "w-[290px] bg-white/25 border-white/30"
            : "w-[240px] bg-white/10 border-white/10 opacity-70"
          }`}
      >
        <img
          src={slide.image}
          className="w-16 h-full object-cover rounded-lg"
          alt={slide.title}
        />

        <div className="text-white">
          <h3 className="text-sm font-semibold">
            {slide.title}
          </h3>

          {isCurrent && (
            <p className="text-xs opacity-80 mt-1">
              {slide.sub}
            </p>
          )}
        </div>
      </Link>
    );
  })}

</div>

  {/* Timeline */}
          <div className="flex items-center justify-center gap-2">
            <span className="text-white/80 text-sm">
              {String(current + 1).padStart(2, "0")}
            </span>

            <div className="w-56 h-[3px] bg-white/30 rounded-full overflow-hidden">
              <div
                key={current}
                className="h-full bg-white transition-all duration-[5000ms]"
                style={{ width: "100%" }}
              />
            </div>

            <span className="text-white/80 text-sm">
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
