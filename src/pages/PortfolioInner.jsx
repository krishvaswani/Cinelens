import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  doc,
  getDoc,
  collection,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase";

const PortfolioInner = () => {
  const params = useParams();
  const slug = params.slug;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  useEffect(() => {
  if (!lightboxOpen) return;

  const el = document.getElementById("mobile-lightbox");
  if (el) {
    el.scrollLeft = el.clientWidth * activeImage;
  }
}, [lightboxOpen, activeImage]);



  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [otherPortfolios, setOtherPortfolios] = useState([]);

  // slug → Firestore doc ID
  const slugToDocId = (slug) => {
    if (!slug) return null;

    return slug
      .split("-")
      .map(
        (word) => word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");
  };

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    const fetchPortfolio = async () => {
      try {
        const docId = slugToDocId(slug);
        if (!docId) return;

        // 🔹 Fetch current portfolio
        const ref = doc(db, "portfolio", docId);
        const snap = await getDoc(ref);

        if (!snap.exists()) {
          setData(null);
          return;
        }

        setData(snap.data());

        // 🔹 Fetch other portfolios for sidebar
        const allSnap = await getDocs(collection(db, "portfolio"));

        const others = allSnap.docs
          .filter((d) => d.id !== docId)
          .map((d) => ({
            id: d.id,
            slug: d.id.toLowerCase().replace(/\s+/g, "-"),
          }));

        setOtherPortfolios(others);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [slug]);

  if (loading) return <p>Loading...</p>;
  if (!data) return <p>Portfolio not found</p>;

  const portfolioMeta = {
  title: `${slugToDocId(slug)} | Wedding Photography Portfolio | Cinelens`,
  description:
    data.metaDescription ||
    "View cinematic wedding and event photography showcasing real emotions and professional storytelling by Cinelens.",
};
document.title = portfolioMeta.title;
document
  .querySelector('meta[name="description"]')
  ?.setAttribute("content", portfolioMeta.description);


  return (
    <section className="max-w-[1400px] mx-auto px-2 pt-24">
      {/* ================= HEADER ================= */}
      <div className="mb-14">
        <div
          className="rounded-2xl p-8 md:p-12 flex flex-col md:flex-row justify-between gap-6"
          style={{ backgroundColor: "#443622" }}
        >
          {/* LEFT */}
          <div className="text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {slugToDocId(slug)}
            </h1>
            <p className="text-white/80 max-w-2xl">
              {data.description}
            </p>
          </div>

          {/* RIGHT */}
          <div className="flex md:items-start">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded-lg font-medium hover:opacity-90"
            >
              More
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= IMAGES ================= */}
      {/* ================= IMAGES ================= */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {data.images?.map((img, i) => (
          <div
            key={i}
            onClick={() => {
              setActiveImage(i);
              setLightboxOpen(true);
            }}
            className="w-full h-auto overflow-hidden rounded-xl cursor-pointer"
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover object-center hover:scale-105 transition"
            />
          </div>
        ))}
      </div>


      {/* ================= VIDEOS ================= */}
      {data.videos?.length > 0 && (
        <div className="mt-14">
          <h2 className="text-2xl font-semibold mb-6">
            Videos
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.videos.map((video, i) => (
              <div
                key={i}
                className="w-full h-[420px] overflow-hidden rounded-xl bg-black"
              >
                <video
                  src={video}
                  controls
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= SIDEBAR ================= */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-50"
          onClick={() => setSidebarOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-[320px] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">
                More Portfolios
              </h3>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-xl"
              >
                ✕
              </button>
            </div>

            {otherPortfolios.length === 0 ? (
              <p className="text-gray-500 text-sm">
                No other portfolios
              </p>
            ) : (
              <ul className="space-y-4">
                {otherPortfolios.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/portfolio/${p.slug}`}
                      onClick={() => setSidebarOpen(false)}
                      className="block text-gray-700 hover:text-black font-medium"
                    >
                      {p.id}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
      {/* ================= IMAGE LIGHTBOX ================= */}
{/* ================= IMAGE LIGHTBOX ================= */}
{lightboxOpen && (
  <div
    className="fixed inset-0 bg-black/90 z-[999] flex items-center justify-center"
    onClick={() => setLightboxOpen(false)}
  >

    {/* CLOSE (VISIBLE ON ALL DEVICES) */}
    <button
      onClick={() => setLightboxOpen(false)}
      className="absolute top-4 right-4 z-[1000]
                 bg-black/60 text-white
                 w-10 h-10 rounded-full
                 flex items-center justify-center
                 text-xl"
    >
      ✕
    </button>

    {/* MOBILE → SCROLL */}
    <div
      id="mobile-lightbox"
      className="md:hidden w-full h-full overflow-x-auto flex snap-x snap-mandatory"
      onClick={(e) => e.stopPropagation()}
    >
      {data.images.map((img, i) => (
        <div
          key={i}
          className="min-w-full h-full flex items-center justify-center snap-center"
        >
          <img
            src={img}
            alt=""
            className="max-w-full max-h-full object-contain"
          />
        </div>
      ))}
    </div>

    {/* DESKTOP → ARROWS */}
    <div
      className="hidden md:block relative max-w-[90vw] max-h-[90vh]"
      onClick={(e) => e.stopPropagation()}
    >
      <img
        src={data.images[activeImage]}
        alt=""
        className="max-w-full max-h-[85vh] object-contain rounded-lg"
      />

      {/* PREV */}
      {activeImage > 0 && (
        <button
          onClick={() => setActiveImage((p) => p - 1)}
          className="absolute left-[-60px] top-1/2 -translate-y-1/2 text-white text-5xl"
        >
          ‹
        </button>
      )}

      {/* NEXT */}
      {activeImage < data.images.length - 1 && (
        <button
          onClick={() => setActiveImage((p) => p + 1)}
          className="absolute right-[-60px] top-1/2 -translate-y-1/2 text-white text-5xl"
        >
          ›
        </button>
      )}
    </div>

  </div>
)}



    </section>
  );
};

export default PortfolioInner;
