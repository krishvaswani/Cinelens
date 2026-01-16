import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const VisualP = () => {
  return (
    <section className="w-full px-4 sm:px-6 py-6 md:py-20">
      <div className="mx-auto max-w-[1400px]">
        {/* Heading */}
        <p className="text-xs sm:text-sm uppercase tracking-wide text-gray-500 mb-2 sm:mb-3">
          Visual Stories
        </p>
        <h2 className="text-3xl sm:text-4xl font-medium mb-8 sm:mb-12">
          Our Portfolios
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[5px] sm:gap-4 lg:gap-6">
          
          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-between gap-[5px] md:gap-4 sm:gap-2">
            <Card
              number="01"
              title="WEDDINGS"
              params="weddings"
              height="h-[200px] sm:h-[260px] lg:h-[390px]"
              image="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000403062-0I8A9263.JPG?alt=media&token=3b942425-ab6d-41b2-9a44-d62e3e2002ad"
              desc="Capturing timeless moments of love, emotions, and traditions, crafted into elegant visual stories you’ll cherish forever."
            />

            <Card
              number="03"
              title="PRE WEDDING"
              params="pre-wedding"
              height="h-[200px] sm:h-[340px] lg:h-[663px]"
              image="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820298581-3I6A1547.jpg?alt=media&token=bdc21e44-a66d-4106-a411-65fd5eb5e9d4"
              desc="Capturing timeless moments of love, emotions, and traditions, crafted into elegant visual stories you’ll cherish forever."
            />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-1 md:gap-4 sm:gap-2">
            <Card
              number="02"
              title="BIRTHDAY PARTY"
              params="birthday"
              height="h-[200px] sm:h-[300px] lg:h-[460px]"
              image= "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820292455-3I6A2337.jpg?alt=media&token=ee3f9094-2f51-41d3-a68c-1e04ac510358"
              desc="Vibrant, joyful captures that preserve laughter, surprises, and unforgettable moments from your special celebration."
            />

            <Card
              number="04"
              title="BABY SHOWER"
              params="baby-shower"
              height="h-[200px] sm:h-[260px] lg:h-[292px]"
              image="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Frame%2021%20(1).png?alt=media&token=21081ffb-c2e9-4b70-9fea-71196e0b0d57"
              desc="Soft, heartfelt moments documenting the joy, anticipation, and love surrounding life’s most beautiful beginnings."
            />

            <Card
              number="05"
              title="PRODUCTS PHOTOGRAPHY"
              params="products"
              height="h-[200px] sm:h-[260px] lg:h-[292px]"
              image="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/about%2FRectangle%20125%20(1).png?alt=media&token=c6e3698d-5713-4606-9863-0bc4ab0c84a6"
              desc="Clean, creative visuals that highlight details, textures, and aesthetics—designed to elevate your brand’s identity."
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default VisualP;

/* Card Component */
const Card = ({ number, title, image, height, desc, params }) => {
  return (
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className={`relative overflow-hidden ${height}`}
>
  <Link to={`/portfolio/${params}`} className="block h-full group">

      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
  <div className="absolute inset-0 bg-black/25"></div>
      {/* Content */}
      <div className="relative z-10 h-full p-4 sm:p-6 flex flex-col justify-between text-white">
        <div className="flex justify-between uppercase opacity-80">
          <span className="text-[10px] md:text-sm">{number}.</span>
        </div>

        <div>
          <h3 className="text-[14px] md:text-base sm:text-lg font-semibold mb-1">
            {title}
          </h3>
          <p className="text-[8px] md:text-sm opacity-80 max-w-[90%]">
            {desc}
          </p>
        </div>
      </div>
      </Link>
</motion.div>

  );
};
