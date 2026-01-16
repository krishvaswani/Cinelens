import React from "react";

const AboutHero = () => {
  return (
    <section data-aos="fade-up" className="relative w-full mt-[14px] md:mt-12 h-auto mb-0 lg:mb-20 overflow-x-hidden overflow-y-visible md:overflow-visible">
      <div className="flex items-center min-h-[325px] w-full lg:w-full">

        {/* Left Image */}
        <div className="w-[20%] lg:w-1/3 flex-shrink-0 opacity-40 lg:opacity-100">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000399917-0I8A0074.JPG?alt=media&token=f84585f1-d7a0-4e14-a457-a9c6934795b1"
            alt="Left"
            className="w-full h-[260px] sm:h-[320px] min-h-0 lg:h-full md:min-h-[480px] object-cover"
          />
        </div>

        {/* Center Image */}
        <div className="w-[60%] lg:w-1/3 flex-shrink-0 relative z-20">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000396740-0I8A9993.JPG?alt=media&token=8c47e03d-7877-45ce-b50e-b3390e61e25e"
            alt="Center"
            className="w-full h-[260px] sm:h-[320px] lg:h-full max-h-[490px] object-cover scale-125 lg:scale-110"
          />
        </div>

        {/* Right Image */}
        <div className="w-[20%] lg:w-1/3 flex-shrink-0 opacity-40 lg:opacity-100">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000403062-0I8A9263.JPG?alt=media&token=3b942425-ab6d-41b2-9a44-d62e3e2002ad"
            alt="Right"
            className="w-full h-[260px] sm:h-[320px] min-h-0 lg:h-full md:min-h-[480px] object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default AboutHero;
