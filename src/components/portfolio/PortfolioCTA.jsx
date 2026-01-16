import React from "react";
import ArrowButton from "../../snippets/ArrowButton.jsx";

const PortfolioCTA = () => {
  return (
    <section data-aos="fade-up" className="w-full px-4 md:px-6 py-6 md:py-20">
      <div className="mx-auto max-w-[1400px] border border-[#353532]">
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* RIGHT IMAGE (top on mobile) */}
          <div className="h-[260px] sm:h-[340px] md:h-[420px] lg:h-full lg:order-2">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000035648-1Z2A5040.JPG?alt=media&token=4932008e-0a89-419f-b813-f7be1d33d1cc"
              alt="Studio Team"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* LEFT CONTENT */}
          <div className="p-6 sm:p-10 md:p-14 lg:p-16 flex flex-col justify-center lg:order-1">
            <p className="text-[11px] sm:text-xs uppercase tracking-widest text-gray-600 mb-4 md:mb-6">
              Start Your Project
            </p>

            <h2 className="text-3xl leading-[1.15] sm:text-[40px] lg:text-[75px] lg:leading-[82px] font-medium mb-4 md:mb-6">
              BRING YOUR VISION TO LIFE
            </h2>

            <p className="text-sm text-gray-600 max-w-full sm:max-w-[420px] mb-8 md:mb-10">
              Inspired by what you've seen? Contact us today to discuss your
              own project and let’s create something truly beautiful together.
            </p>

            <div className="w-fit">
              <ArrowButton
                text="Contact Us"
                to="/contact"
                bgColor="#443622"
                textColor="#fff"
                hoverTextColor="#fff"
                hoverBgColor="#3a2f20"
                iconBg="#fff"
                iconColor="#000"
                iconSize={20}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PortfolioCTA;
