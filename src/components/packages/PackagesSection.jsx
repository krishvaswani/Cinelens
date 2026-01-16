import React, { useState , useRef } from "react";
import { motion } from "framer-motion";
import { useEffect } from "react";
import ArrowButton from "../../snippets/ArrowButton.jsx"; 
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const packages = [
  {
    title: "Birthday + Anniversary Essential",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819671324-10.jpg?alt=media&token=dec4f847-8928-41d7-a530-f706b5ddfb6f",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819666197-6.jpg?alt=media&token=125af093-ad27-4a1d-971c-7cf7e718bc6a",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819658625-11.jpg?alt=media&token=759c793f-0b7a-47b0-94c9-ba2eff1cc7bb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819655852-1%20copy.jpg?alt=media&token=d0623e7f-07d5-475e-a5b7-9c888df789ae",],
    oldPrice: "₹26,500",
    price: "₹19,000",
    comparisonPrice: "₹26,500",
    description:
      "Ideal for birthday and anniversary celebrations, this package offers a balanced blend of traditional and candid coverage to capture genuine moments and emotions.",
    inclusions: [
      "1 Traditional Mix Cinematographer",
      "1 Traditional Mix Candid Photographer",
      "1 Teaser Video",
      "1 Full-Length Video",
      "Fully Edited Photographs",
    ],
  },
  {
    title: "Birthday + Anniversary Premium",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819661098-8.jpg?alt=media&token=02c82edd-3b6b-48bf-af31-f001e1e5d8d9",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819641172-0F9A2473.JPG?alt=media&token=615a6e21-2179-4c28-bd80-017f268b3ba1",
"https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819630028-0F9A2432.JPG?alt=media&token=6ae45c60-827d-40f7-873d-4de20a8b41dd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819637025-1.JPG?alt=media&token=744a2581-2689-482d-8bbc-55d978a97abd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819647111-4.JPG?alt=media&token=d9291f4a-ffad-4343-a3a1-ff939300ade8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820295395-3I6A1520.jpg?alt=media&token=2bd61b9d-bf19-46d8-aed3-e8314fe766fb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820286106-3I6A1655.jpg?alt=media&token=92e58b17-def2-40df-b6ff-8c1829b48ad8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f",],
    oldPrice: "₹54,500",
    price: "₹39,000",
    comparisonPrice: "₹54,500",
    description:
      "Designed for larger celebrations, this premium package delivers cinematic storytelling, enhanced coverage, and complete data ownership.",
    inclusions: [
      "1 Traditional Mix Cinematographer",
      "1 Traditional Mix Candid Photographer",
      "1 Dedicated Cinematographer",
      "1 Dedicated Candid Photographer",
      "1 Teaser",
      "1 Full-Length Video",
      "2 Reels",
      "1 Album (25 Sheets)",
      "All Raw Data in Client’s Hard Drive",
    ],
  },
  {
    title: "Pre-Wedding Photography – Candid Only",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f","https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819661098-8.jpg?alt=media&token=02c82edd-3b6b-48bf-af31-f001e1e5d8d9",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819641172-0F9A2473.JPG?alt=media&token=615a6e21-2179-4c28-bd80-017f268b3ba1",
"https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819630028-0F9A2432.JPG?alt=media&token=6ae45c60-827d-40f7-873d-4de20a8b41dd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819637025-1.JPG?alt=media&token=744a2581-2689-482d-8bbc-55d978a97abd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819647111-4.JPG?alt=media&token=d9291f4a-ffad-4343-a3a1-ff939300ade8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820295395-3I6A1520.jpg?alt=media&token=2bd61b9d-bf19-46d8-aed3-e8314fe766fb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820286106-3I6A1655.jpg?alt=media&token=92e58b17-def2-40df-b6ff-8c1829b48ad8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f",],
    oldPrice: "₹15,500",
    price: "₹11,000",
    comparisonPrice: "₹15,500",
    description:
      "Perfect for couples who want natural, candid pre-wedding photographs without videography.",
    inclusions: [
      "1 Candid Photographer",
      "30 Fully Edited Pictures",
      "All Raw Data",
    ],
  },
  {
    title: "Pre-Wedding Outstation (Outside Delhi)",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000021744-0F9A8959%20copy.jpg?alt=media&token=3d953111-fdda-4b1c-9b25-c5ecf2896f7f","https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819661098-8.jpg?alt=media&token=02c82edd-3b6b-48bf-af31-f001e1e5d8d9",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819641172-0F9A2473.JPG?alt=media&token=615a6e21-2179-4c28-bd80-017f268b3ba1",
"https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819630028-0F9A2432.JPG?alt=media&token=6ae45c60-827d-40f7-873d-4de20a8b41dd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819637025-1.JPG?alt=media&token=744a2581-2689-482d-8bbc-55d978a97abd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819647111-4.JPG?alt=media&token=d9291f4a-ffad-4343-a3a1-ff939300ade8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820295395-3I6A1520.jpg?alt=media&token=2bd61b9d-bf19-46d8-aed3-e8314fe766fb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820286106-3I6A1655.jpg?alt=media&token=92e58b17-def2-40df-b6ff-8c1829b48ad8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f",],
    oldPrice: "₹52,000",
    price: "₹39,900",
    comparisonPrice: "₹52,000",
    description:
      "A cinematic outstation pre-wedding package featuring creative storytelling, drone shots, and high-quality visuals.",
    inclusions: [
      "1 Cinematographer",
      "1 Candid Photographer",
      "Drone Coverage",
      "1 Teaser",
      "1 Conceptual Video Invitation",
      "30 Edited Pictures",
      "2 Reels",
    ],
  },
  {
    title: "Pre-Wedding Video Only",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000035648-1Z2A5040.JPG?alt=media&token=4932008e-0a89-419f-b813-f7be1d33d1cc","https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819671324-10.jpg?alt=media&token=dec4f847-8928-41d7-a530-f706b5ddfb6f",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819666197-6.jpg?alt=media&token=125af093-ad27-4a1d-971c-7cf7e718bc6a",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819658625-11.jpg?alt=media&token=759c793f-0b7a-47b0-94c9-ba2eff1cc7bb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819655852-1%20copy.jpg?alt=media&token=d0623e7f-07d5-475e-a5b7-9c888df789ae",],
    oldPrice: "₹28,000",
    price: "₹20,000",
    comparisonPrice: "₹28,000",
    description:
      "A focused package for couples who want high-impact cinematic pre-wedding films without photography.",
    inclusions: [
      "1 Cinematographer",
      "1 Teaser",
      "1 Reel",
      "1 Video Invitation",
      "All Raw Data in Client’s Hard Drive",
    ],
  },
  {
    title: "Pre-Wedding Delhi – Photo + Video",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820311144-1.JPG?alt=media&token=a3b05a51-d5e2-42ba-8d1a-b047df51b50b","https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819671324-10.jpg?alt=media&token=dec4f847-8928-41d7-a530-f706b5ddfb6f",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819666197-6.jpg?alt=media&token=125af093-ad27-4a1d-971c-7cf7e718bc6a",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819658625-11.jpg?alt=media&token=759c793f-0b7a-47b0-94c9-ba2eff1cc7bb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819655852-1%20copy.jpg?alt=media&token=d0623e7f-07d5-475e-a5b7-9c888df789ae",],
    oldPrice: "₹47,500",
    price: "₹34,000",
    comparisonPrice: "₹47,500",
    description:
      "A complete Delhi-based pre-wedding solution combining candid photography and cinematic videography.",
    inclusions: [
      "1 Candid Photographer",
      "1 Cinematographer",
      "1 Teaser",
      "30 Edited Pictures",
      "2 Reels",
    ],
  },
  {
    title: "Ring Ceremony Classic",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819661098-8.jpg?alt=media&token=02c82edd-3b6b-48bf-af31-f001e1e5d8d9",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819641172-0F9A2473.JPG?alt=media&token=615a6e21-2179-4c28-bd80-017f268b3ba1",
"https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819630028-0F9A2432.JPG?alt=media&token=6ae45c60-827d-40f7-873d-4de20a8b41dd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819637025-1.JPG?alt=media&token=744a2581-2689-482d-8bbc-55d978a97abd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819647111-4.JPG?alt=media&token=d9291f4a-ffad-4343-a3a1-ff939300ade8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820295395-3I6A1520.jpg?alt=media&token=2bd61b9d-bf19-46d8-aed3-e8314fe766fb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820286106-3I6A1655.jpg?alt=media&token=92e58b17-def2-40df-b6ff-8c1829b48ad8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f",],
    oldPrice: "₹35,000",
    price: "₹25,000",
    comparisonPrice: "₹35,000",
    description:
      "Elegant and traditional coverage for ring ceremonies, focusing on rituals, emotions, and key moments.",
    inclusions: [
      "1 Traditional Mix Cinematographer",
      "1 Traditional Mix Candid Photographer",
      "1 Teaser",
      "1 Full-Length Video",
      "200 Edited Photographs",
      "All Raw Data in Client’s Hard Drive",
    ],
  },
  {
    title: "Ring Ceremony Premium",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820286106-3I6A1655.jpg?alt=media&token=92e58b17-def2-40df-b6ff-8c1829b48ad8",
      "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819661098-8.jpg?alt=media&token=02c82edd-3b6b-48bf-af31-f001e1e5d8d9",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819641172-0F9A2473.JPG?alt=media&token=615a6e21-2179-4c28-bd80-017f268b3ba1",
"https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819630028-0F9A2432.JPG?alt=media&token=6ae45c60-827d-40f7-873d-4de20a8b41dd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819637025-1.JPG?alt=media&token=744a2581-2689-482d-8bbc-55d978a97abd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819647111-4.JPG?alt=media&token=d9291f4a-ffad-4343-a3a1-ff939300ade8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820295395-3I6A1520.jpg?alt=media&token=2bd61b9d-bf19-46d8-aed3-e8314fe766fb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f",],
    oldPrice: "₹61,500",
    price: "₹44,000",
    comparisonPrice: "₹61,500",
    description:
      "A luxury ring ceremony package offering cinematic storytelling, premium albums, and AI-powered photo selection.",
    inclusions: [
      "1 Traditional Mix Videographer",
      "1 Traditional Mix Candid Photographer",
      "1 Dedicated Cinematographer",
      "1 Dedicated Candid Photographer",
      "1 Teaser",
      "2 Reels",
      "1 Story Film (20–35 Minutes)",
      "1 Album (25 Sheets)",
      "All Raw Data",
      "AI Photo Selection App",
    ],
  },
  {
    title: "Wedding Ceremony – Single Side",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819668849-9.jpg?alt=media&token=2a53990d-941c-4b37-b897-bfc38a990ce0"],
    oldPrice: "₹1,73,500",
    price: "₹1,24,000",
    comparisonPrice: "₹1,73,500",
    description:
      "Comprehensive wedding coverage for a single side, ensuring every ritual and celebration is professionally documented.",
    functionsCovered: [
      "Ring Ceremony",
      "Haldi Ceremony",
      "Mehndi Ceremony",
      "Wedding Ceremony",
    ],
    inclusions: [
      "1 Luxury Album",
      "1 Teaser",
      "1 Full-Length Video",
      "2 Reels",
      "1 Album Cover",
      "1 Calendar",
    ],
  },
  {
    title: "Wedding Ceremony – Both Sides",
    images: ["https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000399917-0I8A0074.JPG?alt=media&token=f84585f1-d7a0-4e14-a457-a9c6934795b1"],
    oldPrice: "₹2,36,500",
    price: "₹1,69,000",
    comparisonPrice: "₹2,36,500",
    description:
      "A complete luxury wedding package covering both bride and groom sides with advanced AI features and extended storytelling.",
    functionsCovered: [
      "Ring Ceremony",
      "Haldi Ceremony (Bride Side)",
      "Haldi Ceremony (Groom Side)",
      "Mehndi Ceremony (Bride Side)",
      "Mehndi Ceremony (Groom Side)",
    ],
    inclusions: [
      "2 Luxury Albums",
      "2 Video Invitations",
      "1 Teaser",
      "1 Story Film (30 Minutes to 1 Hour)",
      "2 Calendars",
      "AI Face Recognition",
      "Fully Edited Pictures",
      "AI Photo Selection App",
    ],
  },
];


const PackagesSection = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  

  return (
    <>
      <section className="px-4 py-16">
        <div className="max-w-[1400px] mx-auto">
          <p className="relative inline-block text-sm text-[#443622] mb-4 after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-[1px] after:bg-[#443622]">
            Our Packages
          </p>

          <h2 className="text-4xl font-light mb-12">
            Choose the Perfect Package for <br className="hidden sm:block" />
            You
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {packages.map((item, index) => (
  <motion.div
    key={index}
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    custom={index}
  >
    <PackageCard
      item={item}
      onOpen={() => setSelectedPackage(item)}
    />
  </motion.div>
))}

          </div>
        </div>
      </section>

      {/* DRAWER */}
      <PackageDrawer
        item={selectedPackage}
        onClose={() => setSelectedPackage(null)}
      />
    </>
  );
};

const PackageCard = ({ item, onOpen }) => {
  const [active, setActive] = useState(0);
  const total = item.images.length;
  const isSwiping = useRef(false);


  const prev = () =>
    setActive((prev) => (prev - 1 + total) % total);

  const next = () =>
    setActive((prev) => (prev + 1) % total);

    const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e) => {
  touchStartX.current = e.touches[0].clientX;
  isSwiping.current = false;
};

const handleTouchMove = (e) => {
  touchEndX.current = e.touches[0].clientX;

  if (Math.abs(touchStartX.current - touchEndX.current) > 10) {
    isSwiping.current = true;
  }
};

const handleTouchEnd = () => {
  if (!isSwiping.current) return;

  const swipeDistance = touchStartX.current - touchEndX.current;

  if (swipeDistance > 50) {
    next();
  } else if (swipeDistance < -50) {
    prev();
  }
};


  return (
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  custom={0}
  className="border rounded-2xl overflow-hidden bg-white hover:shadow-lg transition"
>

       <div
      className="relative h-[260px] md:h-[420px] overflow-hidden group touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <img
        src={item.images[active]}
        alt={item.title}
        className="w-full h-full object-cover transition-all duration-500 select-none"
        draggable={false}
      />

      {/* LEFT ARROW */}
      <button
  onClick={(e) => {
    e.stopPropagation();
    prev();
  }}
  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition"
>
  <ChevronLeft size={18} />
</button>

      {/* RIGHT ARROW */}
      <button
  onClick={(e) => {
    e.stopPropagation();
    next();
  }}
  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition"
>
  <ChevronRight size={18} />
</button>

      {/* DOTS */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
        {item.images.map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full transition ${
              active === i ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col">
        <h3
  className="
    text-[12px] md:text-[24px]
    max-w-[320px]
    font-medium
    mb-2
    line-clamp-2
    leading-snug
    min-h-[2.6em] md:min-h-[3.2em]
  "
>
  {item.title}
</h3>


        <div className="flex items-end justify-between">
          <div className="flex items-center gap-1">
            <p className="text-[7px] md:text-[18px] text-[#616161] line-through">
              {item.oldPrice}
            </p>
            <p className="text-[14px] md:text-[32px] font-semibold">
              {item.price}
            </p>
          </div>

          {/* OPEN DRAWER */}
          <button
            onClick={onOpen}
            className="w-6 h-6 md:w-11 md:h-11 bg-[#5D4C33] text-white rounded-full flex items-center justify-center hover:opacity-90 transition"
          >
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};


const PackageDrawer = ({ item, onClose }) => {
  useEffect(() => {
    if (item) {
      // Lock scroll
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* DRAWER */}
      <div className="z-10 absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 animate-slideUp max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <h3 className="text-2xl font-medium">{item.title}</h3>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>

        {/* CONTENT */}
<div className="flex flex-col lg:flex-row gap-6">
  {/* LEFT : IMAGE */}
  <div className="w-full lg:w-[40%]">
    <img
      src={item.images[0]}
      alt={item.title}
      className="w-full h-[260px] lg:h-full max-h-[460px] object-cover rounded-2xl"
    />
  </div>

  {/* RIGHT : DETAILS */}
  <div className="w-full lg:w-[60%] flex flex-col justify-between">
    {/* Text Content */}
    <div className="space-y-6">
  {/* Description */}
  {item.description && (
    <p className="text-gray-600 leading-relaxed">
      {item.description}
    </p>
  )}

  {/* Inclusions */}
  {item.inclusions && item.inclusions.length > 0 && (
    <div className="space-y-3">
      <h4 className="text-base font-semibold text-gray-900">
        Inclusions
      </h4>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-gray-700">
        {item.inclusions.map((inc, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="mt-1 text-green-600">✓</span>
            <span>{inc}</span>
          </li>
        ))}
      </ul>
    </div>
  )}

  {/* Functions Covered */}
  {item.functionsCovered && item.functionsCovered.length > 0 && (
    <div className="space-y-3">
      <h4 className="text-base font-semibold text-gray-900">
        Functions Covered
      </h4>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-gray-700">
        {item.functionsCovered.map((func, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="mt-1 text-blue-600">✓</span>
            <span>{func}</span>
          </li>
        ))}
      </ul>
    </div>
  )}
</div>


    {/* PRICE + CTA */}
    <div className="flex items-center justify-between pt-6 border-t mt-6">
      <div>
        <p className="text-sm text-gray-400 line-through">
          {item.oldPrice}
        </p>
        <p className="text-3xl font-semibold">
          {item.price}
        </p>
      </div>

      <ArrowButton
          text="Book now"
          to="/appointment"
          bgColor="#443622"
          textColor="#fff"
          borders="0.1px solid #f4f4f4"
          iconBg="#fff"
          iconColor="#000"
          iconSize={18}
        />
    </div>
  </div>
</div>
      </div>
    </div>
  );
};


export default PackagesSection;
