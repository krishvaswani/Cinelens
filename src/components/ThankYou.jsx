import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ThankYou = ({ onClose }) => {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    const autoClose = setTimeout(() => {
      onClose && onClose();
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(autoClose);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-[320px] rounded-2xl bg-white p-6 text-center shadow-xl"
        >
          {/* Close Icon */}
          <button
            onClick={onClose}
            className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
          >
            ✕
          </button>

          {/* Tick Animation */}
          <motion.div
            className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
          >
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 52 52"
              className="h-12 w-12"
            >
              <motion.path
                fill="none"
                stroke="#16a34a"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 27l7 7 17-17"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, ease: "easeInOut" }}
              />
            </motion.svg>
          </motion.div>

          {/* Text */}
          <h2 className="mb-1 text-xl font-semibold text-gray-900">
            Thank You
          </h2>
          <p className="text-sm text-gray-600">
            Our team will contact you within an hour
          </p>

          {/* Countdown */}
          <p className="mt-3 text-xs text-gray-400">
            Closing in {count}s
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ThankYou;
