import React, { useState } from "react";
import { Link } from "react-router-dom";
import ArrowButton from "../snippets/ArrowButton.jsx";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const HoverCardsSection = () => {
  const [active, setActive] = useState(0);

  const cards = [
    {
      img: "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Frame%2021%20(1).png?alt=media&token=21081ffb-c2e9-4b70-9fea-71196e0b0d57",
      title: "Baby Shower",
      para:
        "Baby showers are filled with warmth, love, and anticipation. I capture the tender moments, shared laughter, and emotional details that celebrate new beginnings, preserving the beauty of this special chapter in a soft and heartfelt visual style.",
      btnText: "More details",
      btnLink: "/baby-shower",
    },
    {
      img: "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820292455-3I6A2337.jpg?alt=media&token=ee3f9094-2f51-41d3-a68c-1e04ac510358",
      title: "Birthday Party",
      para:
        "Every birthday marks a milestone worth celebrating. From candid smiles to joyful chaos, I document the energy, emotions, and little moments.",
      btnText: "More details",
      btnLink: "/portfolio/birthday",
    },
    {
      img: "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/about%2FRectangle%20126%20(2).png?alt=media&token=f2dac848-4161-4d20-b1cc-cba752677100",
      title: "Products Photography",
      para:
        "Great products deserve striking visuals. With a focus on detail, lighting, and composition, I create clean, compelling product imagery that enhances brand identity, highlights quality.",
      btnText: "More details",
      btnLink: "/portfolio/products",
    },
  ];

  return (
    <section data-aos="fade-up" className="m-[15px] py-8">
      {/* HEADING */}
      <div className="flex flex-col gap-6 mb-10 px-4 md:flex-row md:justify-between">
        <div className="max-w-[630px]">
          <p className="text-sm mb-2 opacity-70">
            <span className="underline decoration-[#443622] underline-offset-4">
              Featured Projects
            </span>
          </p>

          <h2 className="text-[28px] md:text-[42px] leading-tight font-semibold">
            A showcase of timeless visuals shaped with passion and perfection.
          </h2>
        </div>

        <div className="max-w-[500px] flex flex-col justify-end gap-3">
          <p className="text-sm opacity-80 leading-relaxed hidden md:block">
            Each photograph is crafted with intention, passion, and attention to detail.
          </p>

          <ArrowButton
            text="Book Appointment"
            to="/appointment"
            bgColor="#443622"
            textColor="#fff"
          />
        </div>
      </div>

      {/* CARDS ROW */}
      <motion.div
        layout
        transition={{ layout: { duration: 1.2, ease: "easeInOut" } }}
        className="
          flex gap-4
          h-[420px] md:h-[540px]
          overflow-x-auto md:overflow-hidden
          scrollbar-hide
        "
      >
        {cards.map((card, index) => {
          const isActive = active === index;

          return (
            <motion.div
              key={index}
              layout
              onClick={() => setActive(index)}
              transition={{
                layout: {
                  duration: 1.2,
                  ease: [0.25, 0.1, 0.25, 1],
                },
              }}
              className={`
                relative rounded-xl overflow-hidden cursor-pointer
                flex-shrink-0 md:flex-shrink
                ${isActive
                  ? "w-[300px] md:w-[690px]"
                  : "w-[220px] md:flex-1"
                }
              `}
            >
              {/* IMAGE */}
              <img
                src={card.img}
                className="absolute inset-0 w-full h-full object-cover"
                alt=""
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/40" />

              {/* CONTENT */}
              <div className="absolute bottom-0 text-white p-4 md:p-6">
                <h3
                  className={`
                    font-bold
                    ${isActive
                      ? "text-xl md:text-3xl mb-3 text-left"
                      : "text-lg md:text-2xl mb-1 text-center"
                    }
                  `}
                >
                  {card.title}
                </h3>

                {/* PARAGRAPH */}
                <AnimatePresence>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.6 }}
                      className="text-xs md:text-sm leading-relaxed text-gray-200 mb-4 overflow-hidden"
                    >
                      {card.para}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* BUTTON */}
                <Link
                  to={card.btnLink}
                  className={`
                    text-white border border-white/60 rounded-full
                    py-2 px-5 backdrop-blur-sm flex items-center gap-3
                    ${isActive
                      ? "w-full bg-white/10 justify-between"
                      : "w-fit mx-auto md:mx-0 bg-transparent"
                    }
                  `}
                >
                  <span>{card.btnText}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default HoverCardsSection;
