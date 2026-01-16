import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Pin
} from "lucide-react";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
const Footer = () => {
  return (
    <footer className="m-[10px] md:m-[15px]">
      <div className="bg-[#443622] text-white rounded-2xl px-4 md:px-10 py-10">
        
        {/* TOP SECTION */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 pb-12">
          
          {/* LEFT CONTENT */}
          <div className="max-w-2xl">
            <h2 className="text-[30px] md:text-[72px] font-light leading-tight">
              Let’s discuss your <br />
              vision{" "}
              <span className="inline-flex items-center gap-2 ml-2">
                <Link to="/contact" className="bg-white text-black text-[10px] md:text-[32px] font-medium px-5 py-2 rounded-full flex items-center gap-2">
                  LET’S TALK
                </Link>
                <span className="w-[30px] h-[32px] md:w-[60px] md:h-[60px] ml-[-10px] rounded-full bg-white text-black flex items-center justify-center">
                  <ArrowUpRight size={32} />
                </span>
              </span>
            </h2>
          </div>

          {/* RIGHT CONTACT INFO */}
          <div className="space-y-4 w-[300px] text-sm text-white/90">
            <div className="flex items-center gap-3">
              <Phone size={16} />
              <span>+91 96503 85395</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={16} />
              <span>info@cinelens.in</span>
            </div>

            <div className="flex items-start gap-3 max-w-xs">
              <MapPin size={16} className="mt-1" />
              <span>
                B-9/160, Near Sec.3 Petrol Pump & Ayodhya chowk, Sec.3,  <br />
                Rohini, Delhi-110085
              </span>
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-5 pt-3">
              <a
                href="https://www.facebook.com/people/Cinelens/61586144078587/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>

              <a
                href="https://youtube.com/@cinelens2026?si=fWW9N8FHeS_NjTxz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>

              <a
                href="https://www.instagram.com/cinelens2026"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>

          </div>
        </div>

        {/* DIVIDER */}
        <div className="h-px bg-white/20 my-8" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/80">
          
          {/* LOGO */}
          <div className="flex items-center gap-2 order-2 md:order-1">
            <img className="h-auto w-28" src={logo} alt="" />
          </div>

          {/* LINKS */}
          <div className="flex flex-wrap gap-6 justify-center order-1 md:order-2">
            <a href="/about" className="hover:text-white">About</a>
            <a href="/packages" className="hover:text-white">Packages</a>
            <a href="/portfolio" className="hover:text-white">Portfolio</a>
            <a href="/appointment" className="hover:text-white">Appointment</a>
            <a href="/privacy-policy" className="hover:text-white">Privacy Policy</a>
            <a href="/terms-and-conditions" className="hover:text-white">Terms & Conditions</a>
          </div>

          {/* COPYRIGHT */}
          <div className="text-center md:text-right order-3">
            ©2026 All Right Reserved <br /> Made by <a href="https://nexadvent.in" target="_blank" rel="noopener noreferrer">nexadvent.in</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
