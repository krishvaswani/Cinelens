import React from "react";

const images = [
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819671324-10.jpg?alt=media&token=dec4f847-8928-41d7-a530-f706b5ddfb6f",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819666197-6.jpg?alt=media&token=125af093-ad27-4a1d-971c-7cf7e718bc6a",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819658625-11.jpg?alt=media&token=759c793f-0b7a-47b0-94c9-ba2eff1cc7bb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819655852-1%20copy.jpg?alt=media&token=d0623e7f-07d5-475e-a5b7-9c888df789ae",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819661098-8.jpg?alt=media&token=02c82edd-3b6b-48bf-af31-f001e1e5d8d9",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819644277-5.JPG?alt=media&token=81cc37ff-cb79-44da-9c39-41869bac4115",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819653278-2.jpg?alt=media&token=8a7110ee-f75c-4f27-96be-d6b2c8728018",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819641172-0F9A2473.JPG?alt=media&token=615a6e21-2179-4c28-bd80-017f268b3ba1",
];
const images2 = [
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819630028-0F9A2432.JPG?alt=media&token=6ae45c60-827d-40f7-873d-4de20a8b41dd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819637025-1.JPG?alt=media&token=744a2581-2689-482d-8bbc-55d978a97abd",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819647111-4.JPG?alt=media&token=d9291f4a-ffad-4343-a3a1-ff939300ade8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820295395-3I6A1520.jpg?alt=media&token=2bd61b9d-bf19-46d8-aed3-e8314fe766fb",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820286106-3I6A1655.jpg?alt=media&token=92e58b17-def2-40df-b6ff-8c1829b48ad8",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820289148-3I6A1614.jpg?alt=media&token=71c41598-82b5-419f-a146-dc5503369d2f",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820298581-3I6A1547.jpg?alt=media&token=bdc21e44-a66d-4106-a411-65fd5eb5e9d4",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820301906-3I6A1297.jpg?alt=media&token=6091e9b1-d219-4c04-bba7-f86a5435dcdf",
  "https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820292455-3I6A2337.jpg?alt=media&token=ee3f9094-2f51-41d3-a68c-1e04ac510358"
];


const MarqueeImages = () => {
  return (
    <section className="overflow-hidden py-10 ">
      
      {/* ROW 1 */}
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-2 marquee-left">
          {[...images, ...images].map((img, i) => (
            <img
              key={`row1-${i}`}
              src={img}
              alt=""
              className="h-[120px] w-[120px] md:h-[250px] object-cover rounded-xl md:w-[250px] flex-shrink-0"
            />
          ))}
        </div>
      </div>

      {/* GAP */}
      <div className="h-2" />

      {/* ROW 2 */}
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-2 marquee-right">
          {[...images2, ...images2].map((img, i) => (
            <img
              key={`row2-${i}`}
              src={img}
              alt=""
              className="h-[120px] w-[120px] md:h-[250px] object-cover rounded-xl md:w-[250px] flex-shrink-0"
            />
          ))}
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .marquee-left {
          width: max-content;
          animation: marqueeLeft 60s linear infinite;
        }

        .marquee-right {
          width: max-content;
          animation: marqueeRight 60s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default MarqueeImages;
