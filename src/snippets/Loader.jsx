import React from "react";
import logo from "../assets/logo.png";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#443622]">
      <img
        src={logo}
        alt="Loading"
        className="w-32 md:w-32 animate-loader"
      />
    </div>
  );
};

export default Loader;