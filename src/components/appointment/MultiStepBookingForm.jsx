import React, { useState } from "react";
import Calendar from "react-calendar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import ThankYou from "../ThankYou";
const timeSlots = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
];

const MultiStepBookingForm = () => {
  const [step, setStep] = useState(1);
  const [showThankYou, setShowThankYou] = useState(false);


  const [formData, setFormData] = useState({
    date: null,
    time: "",
    name: "",
    phone: "",
    email: "",
    occasion: "",
    service: "",
  });

  const next = () => setStep((s) => Math.min(s + 1, 3));
  const back = () => setStep((s) => Math.max(s - 1, 1));

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   console.log("BOOKING DATA 👉", formData);

  //   toast.success("Booking submitted successfully!", {
  //     position: "top-center",
  //     autoClose: 3000,
  //   });
  // };

  const handleSubmit = (e) => {
  e.preventDefault();

  const templateParams = {
    date: formData.date
      ? new Date(formData.date).toDateString()
      : "N/A",
    time: formData.time,
    name: formData.name,
    phone: formData.phone,
    email: formData.email,
    occasion: formData.occasion,
    service: formData.service,
  };

  emailjs
    .send(
      "service_9dc0fba",        // 🔹 Service ID
      "template_qff3pf5",       // 🔹 Template ID
      templateParams,
      "wjh54OMlDTl2h9iCz"       // 🔹 Public Key
    )
    .then(
      () => {
        setShowThankYou(true);
        console.log("EMAIL SENT 👉", templateParams);
      },
      (error) => {
        toast.error("Failed to submit booking ❌", {
          position: "top-center",
          autoClose: 3000,
        });
        console.error("EMAIL ERROR 👉", error);
      }
    );
};


  return (
    <section className="py-4 md:py-6 px-4 bg-white">
      <ToastContainer />

      <div className="max-w-[1300px] mx-auto border border-[#443622] rounded-2xl p-6 md:p-10">

        {/* -------- STAGE PROGRESS (CENTERED) -------- */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-8 flex-wrap">
            {["Calendar", "Time Slot", "Details"].map((label, i) => {
              const index = i + 1;
              const active = step >= index;

              return (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium
                      ${
                        active
                          ? "bg-[#443622] text-white"
                          : "border border-[#443622] text-[#443622]"
                      }
                    `}
                  >
                    {index}
                  </div>
                  <span
                    className={`text-sm md:text-base ${
                      active ? "text-[#443622]" : "text-gray-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* -------- STEP 1 : CALENDAR -------- */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#443622] mb-8 text-center">
              Select a Date
            </h2>

            <Calendar
              onChange={(date) => {
                setFormData({ ...formData, date });
                next();
              }}
              minDate={new Date()}
            />
          </div>
        )}

        {/* -------- STEP 2 : TIME SLOT -------- */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#443622] mb-8 text-center">
              Select a Time Slot
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => {
                    setFormData({ ...formData, time: slot });
                    next();
                  }}
                  className={`
                    py-3 rounded-full border text-sm transition
                    ${
                      formData.time === slot
                        ? "bg-[#443622] text-white"
                        : "border-[#443622] text-[#443622] hover:bg-[#443622] hover:text-white"
                    }
                  `}
                >
                  {slot}
                </button>
              ))}
            </div>

            <div className="flex justify-center mt-10">
              <button onClick={back} className="text-[#443622] underline">
                Back
              </button>
            </div>
          </div>
        )}

        {/* -------- STEP 3 : DETAILS FORM -------- */}
        {step === 3 && (
          <form onSubmit={handleSubmit}>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#443622] mb-8 text-center">
              Your Details
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Full Name"
                required
                className="input"
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Phone Number"
                required
                className="input"
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />

              <input
                type="email"
                placeholder="Email Address"
                required
                className="input"
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />

              <select
                required
                className="input input-select"
                onChange={(e) =>
                  setFormData({ ...formData, occasion: e.target.value })
                }
              >
                <option value="">Select Occasion</option>
                <option>Wedding</option>
                <option>Birthday Party</option>
                <option>Pre Wedding</option>
                <option>Baby Shower</option>
              </select>

              <select
                required
                className="input input-select md:col-span-2"
                onChange={(e) =>
                  setFormData({ ...formData, service: e.target.value })
                }
              >
                <option value="">Select Service</option>
                <option>Photography</option>
                <option>Video Shoot</option>
                <option>Photography + Video</option>
              </select>
            </div>

            <div className="flex justify-between items-center mt-12">
              <button
                type="button"
                onClick={back}
                className="text-[#443622] underline"
              >
                Back
              </button>

              <button
                type="submit"
                className="px-10 py-3 rounded-full bg-[#443622] text-white"
              >
                Submit
              </button>
            </div>
          </form>
        )}
      </div>
      {showThankYou && (
  <ThankYou onClose={() => setShowThankYou(false)} />
)}

    </section>
  );
};

export default MultiStepBookingForm;
