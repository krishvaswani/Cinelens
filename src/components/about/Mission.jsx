import React from "react";

const Mission = () => {
  return (
    <section data-aos="fade-up" className="w-full py-4 md:py-16 sm:py-20">
      <div className="max-w-[1400px] mx-auto relative px-4 sm:px-6">

        {/* IMAGE */}
        <div className="ml-auto w-full lg:w-[900px]">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000035648-1Z2A5040.JPG?alt=media&token=4932008e-0a89-419f-b813-f7be1d33d1cc"
            alt="Mission"
            className="w-full h-[260px] sm:h-[360px] lg:h-auto object-cover"
          />
        </div>

        {/* OVERLAY CARD */}
        <div
          className="
            relative lg:absolute
            left-0
            mt-6 lg:mt-0
            lg:top-1/2 lg:-translate-y-1/2
            bg-[#5D4C33] text-white
            p-6 sm:p-8 lg:p-10
            w-full max-w-full lg:max-w-[630px]
          "
        >
          <p className="relative inline-block text-xs uppercase tracking-wide opacity-80 mb-8 lg:mb-[70px] after:absolute after:left-0 after:-bottom-3 after:w-10 after:h-[1px] after:bg-white">
            Our Mission
          </p>

          <h2 className="text-[28px] sm:text-[34px] lg:text-[42px] font-medium leading-snug mb-4">
            Capture moments with meaning.
          </h2>

          <p className="text-sm sm:text-[16px] text-justify leading-relaxed opacity-90 mb-4">
            At CineLens, our mission is to tell authentic stories through every frame.
            We focus on emotion, detail, and artistry to turn moments into memories that last forever. By blending creativity with a cinematic approach, we transform everyday celebrations into meaningful visual narratives.
Our work is driven by the belief that photographs should not just be seen, but deeply felt.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Mission;
