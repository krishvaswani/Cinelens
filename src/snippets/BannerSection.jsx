import React from "react";

const BannerSection = ({ image }) => {
  return (
    <section data-aos="fade-up" className="w-full px-4 sm:px-6">
      <div
        className="
          mx-auto max-w-[1400px]
          h-[540px] lg:h-[84vh]
          rounded-xl sm:rounded-2xl
          overflow-hidden
          bg-center bg-cover
        "
        style={{
          backgroundImage: `url(${image})`,
        }}
      />
    </section>
  );
};

export default BannerSection;
