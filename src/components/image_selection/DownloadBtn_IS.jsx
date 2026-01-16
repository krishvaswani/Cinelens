import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWindows,
  faApple,
  faGooglePlay,
} from "@fortawesome/free-brands-svg-icons";

const stepsData = [
  {
    title: "Step 1: Install the App",
    desc: "Download and install the Camtom app on your preferred device in just a few clicks.",
  },
  {
    title: "Step 2: Upload Photos",
    desc: "Securely upload event photos and organize them effortlessly inside the app.",
  },
  {
    title: "Step 3: Select Images",
    desc: "Choose images using smart selection methods designed for speed and accuracy.",
  },
  {
    title: "Step 4: Download & Share",
    desc: "Download selected photos or share them with friends in view-only mode.",
  },
];

const DownloadBtn_IS = () => {
  const [activeStep, setActiveStep] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      style={{
        padding: "100px 16px",
        overflowX: "hidden",
      }}
    >
      {/* TOP SECTION */}
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "80px",
          alignItems: "center",
        }}
      >
        {/* LEFT IMAGE */}
        <motion.img
          src="https://camtom.in/images/11.png"
          alt="Camtom App Preview"
          initial={{
            opacity: 0,
            x: isMobile ? 0 : -50,
            y: isMobile ? 30 : 0,
          }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{
            width: "100%",
            maxHeight: "640px",
            objectFit: "contain",
            display: "block",
          }}
        />

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{
            opacity: 0,
            x: isMobile ? 0 : 50,
            y: isMobile ? 30 : 0,
          }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img className="h-28" src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/ChatGPT%20Image%20Jan%202%2C%202026%2C%2005_37_23%20PM.png?alt=media&token=ff7bd715-6ca7-4a5f-9bc7-02ae78b799ba" alt="" />
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              marginBottom: 16,
              color: "#443622",
            }}
          >
            Smart Image Selection
          </h2>

          <p
            style={{
              fontSize: "17px",
              lineHeight: 1.7,
              marginBottom: 28,
              color: "#555",
              maxWidth: "520px",
            }}
          >
            Camtom helps photographers and clients seamlessly select, review,
            and download images using a fast, intuitive, and secure platform
            built for modern workflows.
          </p>

          {/* FEATURES */}
          <div style={{ display: "grid", gap: "14px", marginBottom: 36 }}>
            {[
              "Easy Photo Selection",
              "Instant Photo Downloads",
              "4 Convenient Selection Methods",
              "Share with Friends in View Mode",
            ].map((text, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "16px",
                }}
              >
                <CheckCircle size={20} color="#443622" />
                {text}
              </div>
            ))}
          </div>

          {/* DOWNLOAD BUTTONS */}
          <div className="flex justify-start items-center gap-0">
            <a href="https://github.com/Myepick/dektop/releases/download/7.0.44/CamTom.Setup.7.0.44.zip">
              <img className="h-20 md:h-32" src="https://play.google.com/intl/en_us/badges/images/generic/en_badge_web_generic.png?hl=hi" alt="" />
            </a>
            <a href="https://apps.apple.com/in/app/camtom-for-photographers/id6481984312">
              <img className="h-12 md:h-20" src="https://musicofnature.com/wp-content/uploads/2019/01/apple-appstore-button-e1537877335990.png" alt="" />
            </a>
          </div>
        </motion.div>
      </div>

      

      {/* STEPS */}
      <div
        style={{
          maxWidth: "900px",
          margin: "100px auto 0",
        }}
      >
        <h3
          style={{
            fontSize: "28px",
            marginBottom: "30px",
            textAlign: "center",
            color: "#443622",
          }}
        >
          How It Works
        </h3>

        {stepsData.map((step, index) => (
          <div
            key={index}
            style={{
              borderBottom: "1px solid #e0e0e0",
              padding: "18px 0",
            }}
          >
            <div
              onClick={() =>
                setActiveStep(activeStep === index ? null : index)
              }
              style={{
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "#443622",
              }}
            >
              {step.title}
              <span>{activeStep === index ? "−" : "+"}</span>
            </div>

            <AnimatePresence>
              {activeStep === index && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    marginTop: 14,
                    lineHeight: 1.7,
                    color: "#555",
                  }}
                >
                  {step.desc}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DownloadBtn_IS;
