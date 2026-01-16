import React from "react";

const Vision = () => {
  return (
    <section data-aos="fade-up" className="w-full py-4 md:py-16 sm:py-20">
      <div className="max-w-[1400px] mx-auto relative px-4 sm:px-6">

        {/* IMAGE (LEFT) */}
        <div className="w-full lg:w-[900px]">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767163161219-1Z2A5108.JPG?alt=media&token=627af601-af94-44b5-81a9-391f93386bf5"
            alt="Vision"
            className="w-full h-[260px] sm:h-[360px] lg:h-auto object-cover"
          />
        </div>

        {/* OVERLAY CARD (RIGHT) */}
        <div
          className="
            relative lg:absolute
            right-0
            mt-6 lg:mt-0
            lg:top-1/2 lg:-translate-y-1/2
            bg-[#5D4C33] text-white
            p-6 sm:p-8 lg:p-10
            w-full max-w-full lg:max-w-[630px]
          "
        >
          <p className="relative inline-block text-xs uppercase tracking-wide opacity-80 mb-8 lg:mb-[70px] after:absolute after:left-0 after:-bottom-3 after:w-10 after:h-[1px] after:bg-white">
            Our Vision
          </p>

          <h2 className="text-[28px] sm:text-[34px] lg:text-[42px] font-medium leading-snug mb-4">
            Create stories that last.
          </h2>

          <p className="text-sm sm:text-[16px] text-justify leading-relaxed opacity-90 mb-4">
            Our vision is to redefine photography by blending creativity with cinematic aesthetics.
            We aim to create visuals that feel alive, meaningful, and unforgettable across generations. Through consistent quality and artistic integrity, we aim to build lasting trust with every client we serve.
            Ultimately, we envision CineLens as a brand whose imagery is cherished across moments, milestones, and generations.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Vision;
