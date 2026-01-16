import React, { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import ArrowButton from "../snippets/ArrowButton.jsx";

const serviceData = {
  Weddings: {
    images: [
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000399917-0I8A0074.JPG?alt=media&token=f84585f1-d7a0-4e14-a457-a9c6934795b1",
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000403062-0I8A9263.JPG?alt=media&token=3b942425-ab6d-41b2-9a44-d62e3e2002ad",
       "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
    ],
    description:
      "A celebration of love, emotions, and timeless traditions. We capture every heartfelt moment, candid smile, and grand ritual as your story unfolds naturally.",
  },

  "Pre Wedding": {
    images: [
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f","https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819661098-8.jpg?alt=media&token=02c82edd-3b6b-48bf-af31-f001e1e5d8d9",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
    ],
    description:
      "A romantic journey before the big day. We blend storytelling, locations, and emotions to create cinematic pre-wedding memories.",
  },

  "Birthday Party": {
    images: [
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819671324-10.jpg?alt=media&token=dec4f847-8928-41d7-a530-f706b5ddfb6f",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819666197-6.jpg?alt=media&token=125af093-ad27-4a1d-971c-7cf7e718bc6a",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819658625-11.jpg?alt=media&token=759c793f-0b7a-47b0-94c9-ba2eff1cc7bb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819655852-1%20copy.jpg?alt=media&token=d0623e7f-07d5-475e-a5b7-9c888df789ae",
    ],
    description:
      "From laughter to surprise moments, we capture the joy, energy, and candid fun that makes birthdays truly special.",
  },

  "Baby Shower": {
    images: [
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819637025-1.JPG?alt=media&token=744a2581-2689-482d-8bbc-55d978a97abd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819647111-4.JPG?alt=media&token=d9291f4a-ffad-4343-a3a1-ff939300ade8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820295395-3I6A1520.jpg?alt=media&token=2bd61b9d-bf19-46d8-aed3-e8314fe766fb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f",
    ],
    description:
      "A beautiful celebration of new beginnings. Soft moments, emotions, and details captured with warmth and care.",
  },

  "Products photography": {
    images: [
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819641172-0F9A2473.JPG?alt=media&token=615a6e21-2179-4c28-bd80-017f268b3ba1",
"https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819630028-0F9A2432.JPG?alt=media&token=6ae45c60-827d-40f7-873d-4de20a8b41dd",
    ],
    description:
      "Clean, creative, and brand-focused visuals that highlight product details, textures, and storytelling for maximum impact.",
  },
};


const ServicesSection = () => {
  const tags = Object.keys(serviceData);
  const [activeTag, setActiveTag] = useState(tags[0]);
  const [imageIndex, setImageIndex] = useState(0);

  const { images, description } = serviceData[activeTag];


  const nextImage = () =>
    setImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  return (
    <section data-aos="fade-up" className="m-[15px]">
      <div className="bg-[#403423] text-white rounded-3xl p-6 md:p-14">

        {/* HEADING + TAGS */}
        <div className="flex flex-col md:flex-row  justify-between gap-6 mb-6">
          <div className="flex flex-col gap-6 max-w-[630px]">
            <p className="text-sm opacity-70">
              <span className="underline decoration-[#fcead6] underline-offset-4">
                Our Services
              </span>
            </p>

            <h2 className="text-[28px] md:text-[42px] leading-tight font-semibold">
              When moments captured every dreams crafted{" "}
              <span className="relative inline-block">
                <span className="relative z-10">into Beatiful</span>

                {/* Softer curved, wider underline */}
                <svg
                  viewBox="0 0 260 50"   // 👈 width increased
                  className="block absolute left-0 md:left-[-30px] -bottom-6 w-full md:w-[130%] h-12 pointer-events-none"
                  fill="none"
                >
                  <path
                    d="M5 30 Q130 18 255 30"   // 👈 curve flattened
                    stroke="#fff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="underline-loop"
                  />
                  <path
                    d="M5 38 Q130 26 255 38"   // 👈 second line flatter
                    stroke="#fff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="underline-loop delay-150"
                  />
                </svg>
              </span>

                &nbsp;reality.
            </h2>
          </div>
          

          {/* TAGS */}
          <div className="flex flex-nowrap md:flex-wrap overflow-auto w-full py-1 justify-start md:justify-end content-end gap-3 scrollbar-hide">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setActiveTag(tag);
                  setImageIndex(0);
                }}
                className={`px-6 md:px-8 py-1 h-[42px] md:h-[47px] rounded-full border text-sm transition whitespace-nowrap ${
                  activeTag === tag
                    ? "bg-white text-black"
                    : "border-white/40 text-white/80 hover:bg-white/10"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="mt-10 flex flex-col lg:flex-row gap-10">

          {/* IMAGE GALLERY */}
          <div className="relative order-1 lg:order-2 flex-1">

            {/* Images */}
            <div className="flex gap-4 overflow-hidden">
              <img
                src={images[imageIndex]}
                className="rounded-2xl h-[180px] md:h-[360px] object-cover flex-shrink-0"
                alt=""
              />
              <img
                src={images[(imageIndex + 1) % images.length]}
                className="rounded-2xl h-[180px] md:h-[360px] object-cover opacity-60"
                alt=""
              />
              <img
                src={images[(imageIndex + 2) % images.length]}
                className="rounded-2xl h-[180px] md:h-[360px] object-cover opacity-60"
                alt=""
              />
              <img
                src={images[(imageIndex + 3) % images.length]}
                className="rounded-2xl h-[180px] md:h-[360px] object-cover opacity-60"
                alt=""
              />
            </div>

            {/* ARROWS (below images on mobile) */}
            <div className="static md:absolute bottom-3 right-3 mt-4 flex gap-4">
              <button
                onClick={prevImage}
                className="border border-white/30 p-3 rounded-full hover:bg-white hover:text-black transition"
              >
                <ArrowLeft size={18} />
              </button>

              <button
                onClick={nextImage}
                className="bg-white text-black p-3 rounded-full hover:bg-black hover:text-white transition"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* TEXT CONTENT */}
          <div className="order-2 lg:order-1 max-w-[300px] flex flex-col gap-6 lg:gap-28 justify-center">
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-3">
                {activeTag}
              </h3>
              <p className="text-sm opacity-80 leading-relaxed">
              {description}
              </p>
            </div>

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
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
