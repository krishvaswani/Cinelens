import React from "react";

const WhatsAppWidget = () => {
  return (
    <a
      href="https://wa.me/919650385395" // replace number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-[1] bottom-6 right-6 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        width="30"
        height="30"
        fill="white"
      >
        <path d="M16.04 2.01C8.83 2.01 3 7.84 3 15.05c0 2.65.79 5.12 2.15 7.2L3 30l7.93-2.08a13 13 0 0 0 5.11 1.04c7.21 0 13.04-5.83 13.04-13.04S23.25 2.01 16.04 2.01zm7.55 18.7c-.32.9-1.6 1.73-2.58 1.94-.66.14-1.52.26-4.42-.96-3.72-1.55-6.12-5.33-6.3-5.58-.18-.24-1.52-2.02-1.52-3.86 0-1.83.95-2.73 1.3-3.1.35-.38.77-.48 1.03-.48h.74c.24 0 .57-.09.89.67.32.76 1.09 2.64 1.19 2.83.1.19.16.41.03.65-.13.24-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.38.4-.16.78.22.38.97 1.6 2.08 2.59 1.44 1.28 2.66 1.68 3.04 1.87.38.19.6.16.82-.1.22-.26.95-1.1 1.2-1.48.25-.38.5-.32.84-.19.35.13 2.19 1.03 2.56 1.22.38.19.63.29.73.45.1.16.1.93-.22 1.83z" />
      </svg>
    </a>
  );
};

export default WhatsAppWidget;
