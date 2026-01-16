import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const videos = [
  "https://res.cloudinary.com/dtcqayetz/video/upload/v1768204626/Video-854_t5m6gt.mp4",
  "https://res.cloudinary.com/dtcqayetz/video/upload/v1768204624/Video-745_ovhh3d.mp4",
  "https://res.cloudinary.com/dtcqayetz/video/upload/v1768204624/Video-223_jmhivc.mp4",
  "https://res.cloudinary.com/dtcqayetz/video/upload/v1768204624/Video-282_jzie51.mp4",
  "https://res.cloudinary.com/dtcqayetz/video/upload/v1767681492/Cinelens_hero_mobile_oox3ui.mp4",
];

const VideoSection = () => {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);
  const videoRefs = useRef([]);
  const [isMobile, setIsMobile] = useState(false);

  /* Detect mobile */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* Pause all videos */
  const pauseAll = () => {
    videoRefs.current.forEach((v) => {
      if (v && !v.paused) v.pause();
    });
  };

  /* Desktop hover play */
  const handleMouseEnter = (index) => {
    if (isMobile) return;
    pauseAll();
    videoRefs.current[index]?.play().catch(() => {});
  };

  const handleMouseLeave = (index) => {
    if (isMobile) return;
    videoRefs.current[index]?.pause();
  };

  /* Mobile click play */
  const handleClick = (index) => {
    if (!isMobile) return;
    pauseAll();
    videoRefs.current[index]?.play().catch(() => {});
  };

  /* Mobile: autoplay first video */
  useEffect(() => {
  if (!isMobile) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;

        if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
          pauseAll();
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    {
      threshold: 0.6,
    }
  );

  videoRefs.current.forEach((video) => {
    if (video) observer.observe(video);
  });

  return () => observer.disconnect();
}, [isMobile]);


  const scroll = (dir) => {
    scrollRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section ref={sectionRef} className="w-full px-4 py-16">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="text-center text-3xl md:text-4xl font-semibold mb-10">
          Video Testimonials
        </h2>

        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 bg-white/80 backdrop-blur p-2 rounded-full shadow hover:scale-105 transition"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 bg-white/80 backdrop-blur p-2 rounded-full shadow hover:scale-105 transition"
          >
            <ChevronRight size={24} />
          </button>

          {/* Videos */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide px-10"
          >
            {videos.map((src, i) => (
              <div
                key={i}
                className="min-w-[260px] h-[460px] rounded-2xl overflow-hidden bg-black"
                onMouseEnter={() => handleMouseEnter(i)}
                onMouseLeave={() => handleMouseLeave(i)}
                onClick={() => handleClick(i)}
              >
                <video
                  ref={(el) => (videoRefs.current[i] = el)}
                  src={src}
                  className="h-full w-full object-cover"
                  muted
                  playsInline
                  preload="metadata"
                  controls={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
