import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import ArrowButton from "../snippets/ArrowButton.jsx";
import logo from "../assets/logo.png";
const portfolioItems = [
  { name: "Wedding", link: "/portfolio/weddings" },
  { name: "Pre Wedding", link: "/portfolio/pre-wedding" },
  { name: "Birthday Party", link: "/portfolio/birthday" },
  { name: "Baby Shower", link: "/portfolio/baby-shower" },
  { name: "Product Photography", link: "/portfolio/products" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobilePortfolioOpen, setMobilePortfolioOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const isHome = location.pathname === "/";
  const navBg = scrolled
    ? "bg-white shadow-lg"
    : isHome
    ? "bg-transparent py-6"
    : "bg-transparent py-0";

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBg}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/">
            <img
              src={logo}
              alt="logo"
              className="h-16"
            />
          </Link>

          {/* DESKTOP MENU */}
          <ul className="hidden lg:flex items-center bg-[#443622] text-white px-5 py-4 rounded-full gap-2 relative">
            <li>
              <Link to="/" className="px-6 py-2 rounded-full hover:bg-white/20">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="px-6 py-2 rounded-full hover:bg-white/20">
                About
              </Link>
            </li>

            <li>
              <Link to="/packages" className="px-6 py-2 rounded-full hover:bg-white/20">
                Packages
              </Link>
            </li>

            {/* PORTFOLIO DROPDOWN */}
            <li className="relative group">
              <Link to="/portfolio" className="flex items-center gap-2 px-6 py-2 rounded-full hover:bg-white/20">
                Portfolio <ChevronDown size={16} />
              </Link>

              <ul className="absolute top-full left-0 mt-3 bg-white text-black rounded-xl shadow-lg w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {portfolioItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.link}
                      className="block px-5 py-3 hover:bg-gray-100"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <Link to="/appointment" className="px-6 py-2 rounded-full hover:bg-white/20">
                Appointment
              </Link>
            </li>
            <li>
              <Link to="/image-selection" className="px-6 py-2 rounded-full hover:bg-white/20">
                Image Selection
              </Link>
            </li>
          </ul>

          {/* DESKTOP CTA */}
          <div className="hidden lg:block">
            <ArrowButton
              text="Contact Us"
              to="/contact"
              bgColor="#443622"
              textColor="#fff"
              hoverBgColor="#3a2f20"
              iconBg="#fff"
              iconColor="#000"
            />
          </div>

          {/* MOBILE MENU BUTTON */}
          <button className="lg:hidden" onClick={() => setMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* OVERLAY */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* MOBILE SIDEBAR */}
      <aside
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-50 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <button className="self-end mb-6" onClick={() => setMenuOpen(false)}>
            <X size={28} />
          </button>

          <nav className="flex flex-col gap-4">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/packages" onClick={() => setMenuOpen(false)}>Packages</Link>

            {/* MOBILE PORTFOLIO */}
            <Link
              to="/portfolio"
              onClick={() => setMobilePortfolioOpen(!mobilePortfolioOpen)}
              className="flex justify-between items-center text-left"
            >
              Portfolio <ChevronDown size={18} />
            </Link>

            {mobilePortfolioOpen && (
              <div className="pl-4 flex flex-col gap-3">
                {portfolioItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.link}
                    onClick={() => setMenuOpen(false)}
                    className="text-gray-700"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}

            <Link to="/appointment" onClick={() => setMenuOpen(false)}>
              Appointment
            </Link>
            <Link to="/image-selection" onClick={() => setMenuOpen(false)}>
              Image Selection
            </Link>
          </nav>

          <div className="mt-auto">
            <ArrowButton
              text="Contact Us"
              to="/contact"
              bgColor="#443622"
              textColor="#fff"
              hoverBgColor="#3a2f20"
              iconBg="#fff"
              iconColor="#000"
            />
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
