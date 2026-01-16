import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const ArrowButton = ({
  text = "Click Me",
  to = "/",
  bgColor = "#4b3a26",
  textColor = "#ffffff",
  borders = "1px solid transparent",
  hoverTextColor = "#fff",
  hoverBgColor = "#3a2f20",
  iconColor = "#000000",
  iconBg = "#ffffff",
  iconSize = 22,
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="
        group w-fit flex items-center gap-2 
        rounded-full font-medium transition-all
        text-[14px] md:text-[16px]
        pl-4 md:pl-5
        py-[4px] pr-1
      "
      style={{
        backgroundColor: hovered ? hoverBgColor : bgColor,
        color: hovered ? hoverTextColor : textColor,
        border: borders,
      }}
    >
      {text}

      {/* Icon Circle */}
      <span
        className="
          rounded-full flex items-center justify-center
          transition-all duration-300
          w-[42px] h-[42px]
          md:w-[52px] md:h-[52px]
        "
        style={{
          backgroundColor: iconBg,
        }}
      >
        <ArrowUpRight
          size={iconSize}
          style={{
            color: iconColor,
            transition: "0.3s",
            transform: hovered ? "rotate(45deg)" : "rotate(0deg)",
          }}
          className="scale-[0.85] md:scale-100"
        />
      </span>
    </Link>
  );
};

export default ArrowButton;
