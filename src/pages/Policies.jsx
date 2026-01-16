import React from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const Policies = () => {
  const { pathname } = useLocation();

  const isPrivacy = pathname === "/privacy-policy";

  const title = isPrivacy ? "Privacy Policy" : "Terms & Conditions";

  const content = isPrivacy ? (
    <>
      <p>
        At <strong>Cinelens</strong>, we respect your privacy and are committed to
        protecting the personal information you share with us. This Privacy
        Policy explains how we collect, use, and safeguard your data when you
        interact with our website and services.
      </p>

      <p>
        We may collect personal information such as your name, email address,
        phone number, and event details when you contact us, book a photography
        session, or submit an inquiry. This information is used solely to provide
        our services, communicate with you, and improve your overall experience.
      </p>

      <p>
        Cinelens does not sell, trade, or share your personal information with
        third parties, except when required by law or necessary to deliver our
        services. All images, galleries, and client data are handled securely
        and accessed only by authorized personnel.
      </p>

      <p>
        By using our website and services, you consent to the practices outlined
        in this Privacy Policy. If you have any questions or concerns regarding
        your privacy, please feel free to contact us.
      </p>
    </>
  ) : (
    <>
      <p>
        Welcome to <strong>Cinelens</strong>. By accessing or using our website
        and photography services, you agree to comply with the following Terms
        and Conditions. Please read them carefully before proceeding.
      </p>

      <p>
        All bookings are subject to availability and confirmation. A booking is
        considered final only after mutual agreement on the scope of work,
        pricing, and timelines. Any changes requested after confirmation may
        incur additional charges.
      </p>

      <p>
        Cinelens retains full copyright ownership of all photographs unless
        otherwise agreed in writing. Clients are granted usage rights for
        personal and promotional purposes but may not resell or redistribute
        images without prior consent.
      </p>

      <p>
        While we strive to deliver the highest quality work, Cinelens is not
        liable for delays or failures caused by circumstances beyond our
        control, including technical issues, weather conditions, or unforeseen
        events.
      </p>
    </>
  );

  return (
    <div className="pt-20 lg:pt-24">
      {/* HERO SECTION */}
      <section className="w-full px-4 sm:px-6 py-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[1400px] rounded-xl flex items-center justify-center"
          style={{ backgroundColor: "rgb(68, 54, 34)" }}
        >
          <h2 className="text-white font-bold text-2xl sm:text-3xl md:text-4xl text-center py-10 sm:py-14">
            {title}
          </h2>
        </motion.div>
      </section>

      {/* CONTENT SECTION */}
      <section className="w-full px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-[1200px] text-black space-y-6"
          style={{ textAlign: "justify" }}
        >
          {content}
        </motion.div>
      </section>
    </div>
  );
};

export default Policies;
