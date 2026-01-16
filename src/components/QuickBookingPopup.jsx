import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import logo from "../assets/logo.png";
import ThankYou from "./ThankYou";
const QuickBookingPopup = ({ open, onClose }) => {
  const [bookingData, setBookingData] = useState({
    name: "",
    phone: "",
    email: "",
    occasion: "",
    service: "",
  });
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  if (!open) return null;

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      name: bookingData.name,
      phone: bookingData.phone,
      email: bookingData.email,
      occasion: bookingData.occasion || "Not selected",
      service: bookingData.service || "Not selected",

      // optional identifiers for your email template
      form_type: "Quick Booking",
      message: "New quick appointment booking request",
    };

    emailjs
      .send(
        "service_9dc0fba",
        "template_js22wpr",
        templateParams,
        "wjh54OMlDTl2h9iCz"
      )
      .then(() => {
        setShowThankYou(true);

        setBookingData({
          name: "",
          phone: "",
          email: "",
          occasion: "",
          service: "",
        });
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to send booking ❌");
      });
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center
                 bg-black/40 backdrop-blur-sm px-3"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-white rounded-2xl p-5 sm:p-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <img src={logo} alt="Logo" className="h-11" />
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#5D4C33]
                       flex items-center justify-center"
          >
            <X size={16} className="text-white" />
          </button>
        </div>

        {/* Content */}
        <h3 className="text-lg font-medium mb-1">
          Book a Quick Appointment
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Share your details and we’ll get back to you shortly.
        </p>

        {/* Form */}
        <form
          onSubmit={handleBookingSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={bookingData.name}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2.5 text-sm"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
            value={bookingData.phone}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2.5 text-sm"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            value={bookingData.email}
            onChange={handleChange}
            className="sm:col-span-2 border rounded-lg px-3 py-2.5 text-sm"
          />

          <select
            name="occasion"
            value={bookingData.occasion}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2.5 text-sm"
          >
            <option value="">Select Occasion</option>
            <option>Wedding</option>
            <option>Party</option>
            <option>Corporate Event</option>
            <option>Birthday</option>
            <option>Other</option>
          </select>

          <select
            name="service"
            value={bookingData.service}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2.5 text-sm"
          >
            <option value="">Select Service</option>
            <option>Photography</option>
            <option>Video Shoot</option>
            <option>Cinematography</option>
            <option>Editing</option>
          </select>

          <button
            type="submit"
            className="sm:col-span-2 mt-2 bg-[#5D4C33] text-white
                       py-3 rounded-lg text-sm font-medium
                       hover:opacity-90 transition"
          >
            Book a Quick Appointment
          </button>
        </form>
      </div>
      {showThankYou && (
        <ThankYou onClose={() => {
      setShowThankYou(false);
      onClose(); // close booking popup AFTER thank you
    }} />
      )}  
    </div>
  );
};

export default QuickBookingPopup;
