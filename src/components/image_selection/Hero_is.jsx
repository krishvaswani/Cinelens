import React from "react";

const Hero_is = () => {
  return (
    <section
      style={{
        position: "relative",
        height: "60vh",
        width: "100%",
        backgroundImage:
          "url('https://images.pexels.com/photos/7014436/pexels-photo-7014436.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.35)", // thin black overlay
        }}
      />

      {/* Content */}
      <h1
        style={{
          position: "relative",
          color: "#fff",
          textAlign: "center",
          fontSize: "clamp(1.8rem, 5vw, 3.5rem)",
          fontWeight: 600,
          letterSpacing: "0.5px",
          padding: "0 16px", // mobile safe padding
          lineHeight: 1.2,
        }}
      >
        Image Selection
      </h1>
    </section>
  );
};

export default Hero_is;
