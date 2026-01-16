import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Home from "./pages/Home.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import About from "./pages/About.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Contact from "./pages/Contact.jsx";
import Packages from "./pages/Packages.jsx";
import QuickBookingPopup from "./components/QuickBookingPopup.jsx";
import Loader from "./snippets/Loader.jsx";
import Appointment from "./pages/Appointment.jsx";
import Admin from "./pages/Admin.jsx";
import PortfolioInner from "./pages/PortfolioInner.jsx";
import WhatsAppWidget from "./components/WhatsAppWidget.jsx";
import ImageSelection from "./pages/ImageSelection.jsx";
import Policies from "./pages/Policies.jsx";

// 🔹 Import meta mapping
import metaMap from "./meta";

function App() {
  const location = useLocation();
  const [showPopup, setShowPopup] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: "ease-out",
      once: true, // animation runs only once
      offset: 100, // trigger point
    });
  }, []);

  /* 🔹 LOADER ON EVERY ROUTE CHANGE */
  useEffect(() => {
    setLoading(true);

    // ✅ Scroll to top when route changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // or "smooth" if you prefer
    });

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  /* 🔹 POPUP LOGIC */
  useEffect(() => {
    if (location.pathname === "/" && !hasShown && !loading) {
      const timer = setTimeout(() => {
        setShowPopup(true);
        setHasShown(true);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [location.pathname, hasShown, loading]);

  /* 🔹 META TAG LOGIC */
  useEffect(() => {
    const meta = metaMap[location.pathname];

    if (meta) {
      document.title = meta.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", meta.description);
      } else {
        const metaTag = document.createElement("meta");
        metaTag.name = "description";
        metaTag.content = meta.description;
        document.head.appendChild(metaTag);
      }
    }
  }, [location.pathname]);

  return (
    <>
      {loading && <Loader />}

      <Navbar />

      {/* <QuickBookingPopup
        open={showPopup}
        onClose={() => setShowPopup(false)}
      /> */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<PortfolioInner />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/image-selection" element={<ImageSelection />} />
        <Route path="/privacy-policy" element={<Policies />} />
        <Route path="/terms-and-conditions" element={<Policies />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      <Footer />
      <WhatsAppWidget />
    </>
  );
}

export default App;
