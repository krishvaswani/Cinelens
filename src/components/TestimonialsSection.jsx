import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Aarav Mehta",
    location: "Mumbai",
    image:
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819668849-9.jpg?alt=media&token=2a53990d-941c-4b37-b897-bfc38a990ce0",
    text:
      "CineLens captured our moments so naturally and beautifully. Every photo feels cinematic and full of emotion. Truly an unforgettable experience."
  },
  {
    name: "Ritika Sharma",
    location: "Delhi",
    image:
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820292455-3I6A2337.jpg?alt=media&token=ee3f9094-2f51-41d3-a68c-1e04ac510358",
    text:
      "The team was extremely professional and made us feel comfortable throughout the shoot. The final images exceeded our expectations."
  },
  {
    name: "Karan Patel",
    location: "Ahmedabad",
    image:
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000024820-1Z2A6681.JPG?alt=media&token=9bfbbd73-f9de-4b9a-882d-01b5728c8790",
    text:
      "CineLens has an incredible eye for detail and storytelling. The photos feel timeless, elegant, and full of life. Highly recommended."
  }
];


const TestimonialsSection = () => {
  const sliderRef = useRef(null);

  const slide = (direction) => {
    if (!sliderRef.current) return;

    const cardWidth =
      sliderRef.current.firstChild.offsetWidth + 32; // card + gap

    sliderRef.current.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth"
    });
  };

  return (
    <section data-aos="fade-up" className="m-[15px]">
      <div className="bg-[#4b3a22] rounded-2xl px-4 md:px-10 py-10 text-white relative overflow-hidden">

        {/* HEADER */}
        <div className="flex items-start justify-between gap-6 mb-10">
          <div>
            <span className="text-sm uppercase tracking-wide opacity-80">
              Testimonials
            </span>

            <h2 className="text-3xl md:text-4xl font-light mt-3 leading-snug max-w-xl">
              Hear From Those Who Trusted&nbsp;
              <br className="hidden md:block" />
              Our Lens
            </h2>
          </div>

          {/* DESKTOP ARROWS */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => slide("left")}
              className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center hover:bg-white hover:text-black transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => slide("right")}
              className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* SLIDER */}
        <div
          ref={sliderRef}
          className="flex gap-4 md:gap-8 overflow-x-auto scroll-smooth scrollbar-hide"
        >
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="min-w-[260px] sm:min-w-[360px] md:min-w-[520px] bg-[#f9f7f4] text-[#4b3a22] rounded-2xl p-3 md:p-8 flex gap-4 md:gap-6 relative"
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-24 md:w-24 md:h-32 object-cover rounded-xl flex-shrink-0"
              />

              {/* CONTENT */}
              <div>
                <h4 className="font-medium text-[10px] md:text-sm">
                  {item.name}{" "}
                  <span className="text-[10px] md:text-sm opacity-60">
                    / {item.location}
                  </span>
                </h4>

                <p className="text-[8px] md:text-sm mt-3 leading-relaxed opacity-80">
                  {item.text}
                </p>
              </div>

              {/* QUOTE */}
              <Quote
                size={26}
                className="absolute top-3 md:top-6 right-3 md:right-6 opacity-30"
              />
            </div>
          ))}
        </div>

        {/* MOBILE ARROWS */}
        <div className="flex md:hidden justify-center gap-4 mt-8">
          <button
            onClick={() => slide("left")}
            className="w-11 h-11 rounded-full border border-white/40 flex items-center justify-center"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => slide("right")}
            className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
