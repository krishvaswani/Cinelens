import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What types of photography services do you offer?",
    a: "We offer a wide range of photography services including weddings, pre-wedding shoots, birthdays, baby showers, events, portraits, and product photography. Each shoot is customized to match your vision and style."
  },
  {
    q: "How can I book a photography session?",
    a: "You can book a session by contacting us through our website, phone, or email. Once we understand your requirements, we’ll confirm availability, share packages, and finalize the booking."
  },
  {
    q: "How long does it take to receive the final photos?",
    a: "Delivery timelines vary based on the type of shoot. Typically, preview images are shared within a few days, and the final edited photos are delivered within 2–4 weeks."
  },
  {
    q: "Do you provide edited photos and albums?",
    a: "Yes, all delivered photos are professionally edited for color, lighting, and consistency. Premium album design and printing options are also available upon request."
  },
  {
    q: "Can we choose the photos we want to be edited?",
    a: "Absolutely. You’ll receive a private gallery where you can select your favorite images for final editing, ensuring you get exactly what you love."
  }
];


const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="px-[15px] py-6 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        
        {/* HEADING */}
        <h2 className="mb-6 text-center text-[24px] md:text-[36px] font-medium md:mb-16">
          Frequently Asked Questions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* LEFT IMAGE */}
          <div className="relative">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Group%201686558252.png?alt=media&token=2d157e2c-27dc-456a-9d53-b4260f98e31e"
              alt="FAQ"
              className=""
            />
            
          </div>

          {/* RIGHT FAQS */}
          <div className="space-y-4">
            {faqs.map((item, i) => {
              const isOpen = activeIndex === i;

              return (
                <div
                  key={i}
                  className="border border-gray-300 rounded-xl overflow-hidden transition-all"
                >
                  {/* QUESTION */}
                  <button
                    onClick={() =>
                      setActiveIndex(isOpen ? null : i)
                    }
                    className="w-full flex justify-between items-center text-left px-6 py-5"
                  >
                    <span className="font-medium text-[15px]">
                      {item.q}
                    </span>
                    <span className="flex-shrink-0">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  {/* ANSWER */}
                  <div
                    className={`grid transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm text-gray-600 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FaqSection;
