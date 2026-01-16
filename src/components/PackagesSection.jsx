import React, { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import ArrowButton from "../snippets/ArrowButton.jsx";

const packages = [
  {
    title: "Birthday + Anniversary Essential",
    image: "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820292455-3I6A2337.jpg?alt=media&token=ee3f9094-2f51-41d3-a68c-1e04ac510358",
    oldPrice: "₹26,500",
    price: "₹19,000",
    comparisonPrice: "₹26,500",
    description:
      "Ideal for birthday and anniversary celebrations, this package offers a balanced blend of traditional and candid coverage to capture genuine moments and emotions.",
    inclusions: [
      "1 Traditional Mix Cinematographer",
      "1 Traditional Mix Candid Photographer",
      "1 Teaser Video",
      "1 Full-Length Video",
      "Fully Edited Photographs",
    ],
  },
  {
    title: "Pre-Wedding Delhi – Photo + Video",
    image: "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820311144-1.JPG?alt=media&token=a3b05a51-d5e2-42ba-8d1a-b047df51b50b",
    oldPrice: "₹47,500",
    price: "₹34,000",
    comparisonPrice: "₹47,500",
    description:
      "A complete Delhi-based pre-wedding solution combining candid photography and cinematic videography.",
    inclusions: [
      "1 Candid Photographer",
      "1 Cinematographer",
      "1 Teaser",
      "30 Edited Pictures",
      "2 Reels",
    ],
  },
  {
    title: "Wedding Ceremony – Both Sides",
    image: "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000399917-0I8A0074.JPG?alt=media&token=f84585f1-d7a0-4e14-a457-a9c6934795b1",
    oldPrice: "₹2,36,500",
    price: "₹1,69,000",
    comparisonPrice: "₹2,36,500",
    description:
      "A complete luxury wedding package covering both bride and groom sides with advanced AI features and extended storytelling.",
    functionsCovered: [
      "Ring Ceremony",
      "Haldi Ceremony (Bride Side)",
      "Haldi Ceremony (Groom Side)",
      "Mehndi Ceremony (Bride Side)",
      "Mehndi Ceremony (Groom Side)",
    ],
    inclusions: [
      "2 Luxury Albums",
      "2 Video Invitations",
      "1 Teaser",
      "1 Story Film (30 Minutes to 1 Hour)",
      "2 Calendars",
      "AI Face Recognition",
      "Fully Edited Pictures",
      "AI Photo Selection App",
    ],
  },
];

const PackagesSection = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <>
      <section data-aos="fade-up" className="m-[15px] py-8">
        {/* TOP HEADING */}
        <div className="flex justify-between items-center mb-6 px-4">
          <div>
            <p className="text-[14px] opacity-60">Packages</p>
            <h2 className="text-[26px] md:text-[36px] font-semibold">
              Top Selling Packages
            </h2>
          </div>

          <div className="hidden md:block">
            <ArrowButton
              text="View More"
              to="/packages"
              bgColor="#443622"
              textColor="#fff"
              borders="0.1px solid #f4f4f4"
              iconBg="#fff"
              iconColor="#000"
              iconSize={20}
            />
          </div>
        </div>

        {/* CARDS */}
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible px-4 md:px-0 scrollbar-hide">
          {packages.map((p, i) => (
            <div
              key={i}
              className="bg-[#443622] text-white rounded-xl overflow-hidden flex-shrink-0 md:flex-shrink w-[280px] md:w-auto"
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-[180px] md:h-[450px] object-cover"
              />

              <div className="p-4 pt-5">
                <h3 className="font-medium text-[16px] md:text-[18px] leading-snug mb-2">
                  {p.title}
                </h3>

                <div className="flex justify-between items-center mt-4">
                  <p className="text-[18px] md:text-[20px] font-semibold">
                    {p.price}
                  </p>

                  <button
                    onClick={() => setSelectedPackage(p)}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-[#c8bdb0]"
                  >
                    <ArrowUpRight className="text-[#443622]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE VIEW MORE */}
        <div className="flex justify-center mt-8 md:hidden">
          <ArrowButton
            text="View More"
            to="/appointment"
            bgColor="#443622"
            textColor="#fff"
            borders="0.1px solid #f4f4f4"
            iconBg="#fff"
            iconColor="#000"
            iconSize={18}
          />
        </div>
      </section>

      {/* DRAWER */}
      <PackageDrawer
        item={selectedPackage}
        onClose={() => setSelectedPackage(null)}
      />
    </>
  );
};

const PackageDrawer = ({ item, onClose }) => {
  useEffect(() => {
    if (item) {
      // Lock scroll
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* DRAWER */}
      <div className="z-10 absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 animate-slideUp max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <h3 className="text-2xl font-medium">{item.title}</h3>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>

        {/* CONTENT */}
<div className="flex flex-col lg:flex-row gap-6">
  {/* LEFT : IMAGE */}
  <div className="w-full lg:w-[40%]">
    <img
      src={item.image}
      alt={item.title}
      className="w-full h-[260px] lg:h-full max-h-[460px] object-cover rounded-2xl"
    />
  </div>

  {/* RIGHT : DETAILS */}
  <div className="w-full lg:w-[60%] flex flex-col justify-between">
    {/* Text Content */}
    <div className="space-y-6">
  {/* Description */}
  {item.description && (
    <p className="text-gray-600 leading-relaxed">
      {item.description}
    </p>
  )}

  {/* Inclusions */}
  {item.inclusions && item.inclusions.length > 0 && (
    <div className="space-y-3">
      <h4 className="text-base font-semibold text-gray-900">
        Inclusions
      </h4>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-gray-700">
        {item.inclusions.map((inc, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="mt-1 text-green-600">✓</span>
            <span>{inc}</span>
          </li>
        ))}
      </ul>
    </div>
  )}

  {/* Functions Covered */}
  {item.functionsCovered && item.functionsCovered.length > 0 && (
    <div className="space-y-3">
      <h4 className="text-base font-semibold text-gray-900">
        Functions Covered
      </h4>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-gray-700">
        {item.functionsCovered.map((func, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="mt-1 text-blue-600">✓</span>
            <span>{func}</span>
          </li>
        ))}
      </ul>
    </div>
  )}
</div>


    {/* PRICE + CTA */}
    <div className="flex items-center justify-between pt-6 border-t mt-6">
      <div>
        <p className="text-sm text-gray-400 line-through">
          {item.oldPrice}
        </p>
        <p className="text-3xl font-semibold">
          {item.price}
        </p>
      </div>

      <ArrowButton
          text="Book now"
          to="/appointment"
          bgColor="#443622"
          textColor="#fff"
          borders="0.1px solid #f4f4f4"
          iconBg="#fff"
          iconColor="#000"
          iconSize={18}
        />
    </div>
  </div>
</div>
      </div>
    </div>
  );
};

export default PackagesSection;
