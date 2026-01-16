import React from "react";
import { Check, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ThankYou from "../ThankYou.jsx";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase.js";

const ContactSection = () => {
  const [contactData, setContactData] = useState({
  name: "",
  email: "",
  phone: "",
  occasion: "",
  date: "",
  location: "",
  message: "",
  terms: false,
});
const [showThankYou, setShowThankYou] = useState(false);
const handleContactSubmit = async (e) => {
  e.preventDefault();

  if (!contactData.terms) {
    toast.error("Please accept terms & privacy");
    return;
  }

  const templateParams = {
    name: contactData.name,
    email: contactData.email,
    phone: contactData.phone,
    occasion: contactData.occasion,
    date: contactData.date || "Not selected",
    location: contactData.location || "Not selected",
    message: contactData.message,
  };

  try {
    /* 🔹 1. Save to Firebase */
    await addDoc(collection(db, "contact"), {
      ...templateParams,
      createdAt: serverTimestamp(),
      source: "website",
    });

    /* 🔹 2. Send Email */
    await emailjs.send(
      "service_9dc0fba",
      "template_js22wpr",
      templateParams,
      "wjh54OMlDTl2h9iCz"
    );

    setShowThankYou(true);

    setContactData({
      name: "",
      email: "",
      phone: "",
      occasion: "",
      date: "",
      location: "",
      message: "",
      terms: false,
    });

  } catch (error) {
    console.error(error);
    toast.error("Something went wrong ❌ Please try again");
  }
};

  return (
    <section className="px-[15px] py-6 md:py-20">
      <ToastContainer />
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* LEFT SIDE */}
        <div>
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">
            Contact Us
          </p>

          <h2 className="text-[42px] leading-tight font-medium mb-6">
            Ready To Start <br /> Project
          </h2>

          <p className="text-gray-600 max-w-md mb-8">
            We look forward to connecting with you soon and exploring your
            personal portfolio together.
          </p>

          {/* FEATURES */}
          <div className="flex flex-wrap gap-6 mb-10">
            {[
              "Schedule a Chat",
              "Quick Replies Always",
              "Personal Guidance",
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm">
                <Check size={16} className="text-green-500" />
                {item}
              </div>
            ))}
          </div>

          {/* IMAGE MARQUEE */}
          <div className="overflow-hidden relative">
            <div className="flex gap-3 md:gap-6" style={{
    animation: "marquee 5s linear infinite",
  }}>
              {[
                "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819671324-10.jpg?alt=media&token=dec4f847-8928-41d7-a530-f706b5ddfb6f",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819666197-6.jpg?alt=media&token=125af093-ad27-4a1d-971c-7cf7e718bc6a",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819658625-11.jpg?alt=media&token=759c793f-0b7a-47b0-94c9-ba2eff1cc7bb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819655852-1%20copy.jpg?alt=media&token=d0623e7f-07d5-475e-a5b7-9c888df789ae",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819661098-8.jpg?alt=media&token=02c82edd-3b6b-48bf-af31-f001e1e5d8d9",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819641172-0F9A2473.JPG?alt=media&token=615a6e21-2179-4c28-bd80-017f268b3ba1",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819630028-0F9A2432.JPG?alt=media&token=6ae45c60-827d-40f7-873d-4de20a8b41dd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819637025-1.JPG?alt=media&token=744a2581-2689-482d-8bbc-55d978a97abd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819647111-4.JPG?alt=media&token=d9291f4a-ffad-4343-a3a1-ff939300ade8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820295395-3I6A1520.jpg?alt=media&token=2bd61b9d-bf19-46d8-aed3-e8314fe766fb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820286106-3I6A1655.jpg?alt=media&token=92e58b17-def2-40df-b6ff-8c1829b48ad8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820298581-3I6A1547.jpg?alt=media&token=bdc21e44-a66d-4106-a411-65fd5eb5e9d4",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820301906-3I6A1297.jpg?alt=media&token=6091e9b1-d219-4c04-bba7-f86a5435dcdf",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820292455-3I6A2337.jpg?alt=media&token=ee3f9094-2f51-41d3-a68c-1e04ac510358"
              ].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  className="w-32 h-32 md:w-[220px] md:h-[260px] object-cover rounded-lg flex-shrink-0"
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div>
          <form
  onSubmit={handleContactSubmit}
  className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8"
>
  {/* Full Name */}
  <div className="relative">
    <label className="text-sm text-gray-500">Full Name</label>
    <input
      type="text"
      value={contactData.name}
      onChange={(e) =>
        setContactData({ ...contactData, name: e.target.value })
      }
      className="w-full border-b bg-transparent border-gray-300 focus:border-black outline-none py-2"
      required
    />
  </div>

  {/* Email */}
  <div className="relative">
    <label className="text-sm text-gray-500">Email Address</label>
    <input
      type="email"
      value={contactData.email}
      onChange={(e) =>
        setContactData({ ...contactData, email: e.target.value })
      }
      className="w-full border-b bg-transparent border-gray-300 focus:border-black outline-none py-2"
      required
    />
  </div>

  {/* Phone */}
  <div className="relative">
    <label className="text-sm text-gray-500">Phone Number</label>
    <input
      type="text"
      value={contactData.phone}
      onChange={(e) =>
        setContactData({ ...contactData, phone: e.target.value })
      }
      className="w-full border-b bg-transparent border-gray-300 focus:border-black outline-none py-2"
    />
  </div>

  {/* Occasion */}
<div className="relative">
  <label className="text-sm text-gray-500">Select Service</label>
  <select
    value={contactData.occasion}
    onChange={(e) =>
      setContactData({ ...contactData, occasion: e.target.value })
    }
    className="w-full border-b bg-transparent border-gray-300 focus:border-black outline-none py-2"
  >
    <option value="" disabled>
      Select Service
    </option>
    <option value="pre-wedding">Pre-Wedding Shoot</option>
    <option value="engagement">Engagement Shoot</option>
    <option value="product">Product Photography</option>
    <option value="baby-shower">Baby Shower</option>
    <option value="birthday">Birthday Shoot</option>
    <option value="other">Other</option>
  </select>
</div>


  {/* Date */}
  <div className="relative">
    <label className="text-sm text-gray-500">Date of Occasion</label>
    <input
      type="date"
      value={contactData.date}
      onChange={(e) =>
        setContactData({ ...contactData, date: e.target.value })
      }
      className="w-full border-b bg-transparent border-gray-300 focus:border-black outline-none py-2"
    />
  </div>

 {/* City & State */}
<div className="relative">
  <label className="text-sm text-gray-500">City & State</label>
  <input
    type="text"
    placeholder="e.g. Mumbai, Maharashtra"
    value={contactData.location}
    onChange={(e) =>
      setContactData({ ...contactData, location: e.target.value })
    }
    className="w-full border-b bg-transparent border-gray-300 focus:border-black outline-none py-2"
  />
</div>


  {/* Message */}
  <div className="md:col-span-2">
    <label className="text-sm text-gray-500">
      Write Your Message Or Questions Here
    </label>
    <textarea
      rows="4"
      value={contactData.message}
      onChange={(e) =>
        setContactData({ ...contactData, message: e.target.value })
      }
      className="w-full border-b border-gray-300 bg-transparent focus:border-black outline-none py-2 resize-none"
      required
    />
  </div>

  {/* Checkbox */}
  <div className="md:col-span-2 flex items-center gap-2 text-xs text-gray-600">
    <input
      type="checkbox"
      checked={contactData.terms}
      onChange={(e) =>
        setContactData({ ...contactData, terms: e.target.checked })
      }
    />
    <span className="text-sm">I have read and accepted terms and privacy</span>
  </div>

  {/* SUBMIT BUTTON (custom button, ArrowButton removed) */}
  <div className="md:col-span-2">
    <button
      type="submit"
      className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#443622] text-white hover:bg-[#3a2f20] transition"
    >
      Send a Message
    </button>
  </div>
</form>

        </div>
      </div>

      {/* MARQUEE ANIMATION */}
      <style jsx>{`
        .animate-marquee {
          animation: marquee 18s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
      {showThankYou && (
  <ThankYou onClose={() => setShowThankYou(false)} />
)}
    </section>
  );
};

export default ContactSection;
