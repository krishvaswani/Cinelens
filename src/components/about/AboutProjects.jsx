import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
const AboutProjects = () => {
  return (
    <section data-aos="fade-up" className="w-full py-20 px-4">
      <div className="max-w-[1400px] mx-auto">
        
        {/* TOP LABEL */}
       <p className="relative inline-block text-[12px] md:text-sm text-gray-700 mb-4 after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-[1px] after:bg-gray-700">
        Our Projects
        </p>
        {/* FULL-WIDTH HEADING */}
        <h1 className="text-[24px] md:text-[52px] leading-tight font-normal text-black max-w-5xl">
          Explore our projects, where each project reflects innovation
        </h1>
        <hr className="my-6 h-[1px] bg-black rounded-full border-0" />
       <div className="mt-12 flex flex-col lg:flex-row gap-12 justify-between items-start">
          {/* LEFT IMAGES */}
          <div className="flex items-end gap-2 md:gap-6">
            {/* Image 1 */}
            <div className="w-[50%] sm:w-[346px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819671324-10.jpg?alt=media&token=dec4f847-8928-41d7-a530-f706b5ddfb6f"
                alt="Wedding couple"
                className="w-full h-[250px] rounded-md sm:h-[520px] lg:h-[580px] object-cover"
              />
            </div>

            {/* Image 2 */}
            <div className="w-[50%] sm:w-[346px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000002668-0F9A9976.JPG?alt=media&token=7f585755-1d92-455c-b13b-9213a6d94f03"
                alt="Wedding ring"
                className="w-full h-[170px] rounded-md sm:h-[420px] lg:h-[480px] object-cover"
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="max-w-lg self-center">
            <h2 className="text-2xl md:text-3xl sm:text-4xl font-medium tracking-wide uppercase mb-6">
              Wedding Photography
            </h2>

            <p className="text-xs md:text-sm leading-7 text-gray-600 mb-8">
              Your key to preserving the most amazing day of your life is our wedding
              photography service. Our expertise lies in preserving the love,
              happiness, and minute details that make your celebration unforgettable.
            </p>

            {/* CTA */}
            <Link to="/portfolio/weddings" className="w-11 h-11 flex items-center bg-[#5D4C33] text-white justify-center rounded-full border">
            <ArrowUpRight size={16} />
          </Link>
          </div>
        </div>
        <hr className="my-6 h-[1px] bg-black rounded-full border-0" />

        
        <div className="overflow-hidden mt-12 flex flex-col lg:flex-row gap-12 justify-between items-start">
          {/* LEFT IMAGES */}
          <div className="max-w-lg self-center order-2 md:order-1">
            <h2 className="text-2xl md:text-3xl font-medium tracking-wide uppercase mb-6">
              Baby Shower
            </h2>

            <p className="text-xs md:text-sm leading-7 text-gray-600 mb-8">
              Soft, joyful moments that capture the love, excitement, and warmth surrounding this beautiful new beginning.
            </p>

            {/* CTA */}
            <Link to="/portfolio/baby-shower" className="w-11 h-11 flex items-center bg-[#5D4C33] text-white justify-center rounded-full border">
            <ArrowUpRight size={16} />
          </Link>
          </div>
          

          {/* RIGHT CONTENT */}
          <div className="flex flex-col order-1 md:order-2 items-end gap-6">
            {/* Image 1 */}
            <div className="w-full sm:w-[716px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Frame%2021%20(1).png?alt=media&token=21081ffb-c2e9-4b70-9fea-71196e0b0d57"
                alt="Wedding couple"
                className="w-full rounded-md h-auto sm:h-[260px] lg:h-[360px] object-cover"
              />
            </div>

            {/* Image 2 */}
            <div className="flex w-full overflow-hidden gap-4 sm:w-[716px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766820301906-3I6A1297.jpg?alt=media&token=6091e9b1-d219-4c04-bba7-f86a5435dcdf"
                alt="Wedding ring"
                className="max-w-[150px] rounded-md md:max-w-full w-full h-[132px] sm:h-[420px] lg:h-[200px] object-cover"
              />
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000024820-1Z2A6681.JPG?alt=media&token=9bfbbd73-f9de-4b9a-882d-01b5728c8790"
                alt="Wedding ring"
                className="w-full h-[132px] rounded-md sm:h-[420px] lg:h-[200px] object-cover"
              />
            </div>
          </div>
        </div>
        <hr className="my-6 h-[1px] bg-black rounded-full border-0" />
         <div className="mt-12 flex flex-col lg:flex-row gap-12 justify-between items-start">
          {/* LEFT IMAGES */}
          <div className="max-w-lg self-center order-2 md:order-1">
            <h2 className="text-2xl md:text-3xl font-medium tracking-wide uppercase mb-6">
              Pre wedding photography
            </h2>

            <p className="text-xs md:text-sm leading-7 text-gray-600 mb-8">
              Romantic, cinematic moments that capture your love story before the big day, preserved with emotion and timeless style.
            </p>

            {/* CTA */}
            <Link to="/portfolio/pre-wedding" className="w-11 h-11 flex items-center bg-[#5D4C33] text-white justify-center rounded-full border">
              <ArrowUpRight size={16} />
            </Link>
          </div>
          

          {/* RIGHT CONTENT */}
          <div className="flex flex-col items-end gap-6 order-1 md:order-2">
            {/* Image 1 */}
            <div className="flex w-full overflow-hidden gap-4 sm:w-[716px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000035648-1Z2A5040.JPG?alt=media&token=4932008e-0a89-419f-b813-f7be1d33d1cc"
                alt="Wedding ring"
                className="max-w-[150px] rounded-md md:max-w-full w-full h-[132px] sm:h-[420px] lg:h-[200px] object-cover"
              />
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000028505-1Z2A7008.JPG?alt=media&token=2816937a-61aa-47df-b0dc-d473dc58a4ed"
                alt="Wedding ring"
                className="w-full h-[132px] rounded-md sm:h-[420px] lg:h-[200px] object-cover"
              />
            </div>
           

            {/* Image 2 */}
             <div className="w-full sm:w-[716px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000021744-0F9A8959%20copy.jpg?alt=media&token=3d953111-fdda-4b1c-9b25-c5ecf2896f7f"
                alt="Wedding couple"
                className="w-full rounded-md h-auto sm:h-[360px] lg:h-[360px] object-cover"
              />
            </div>
          </div>
        </div>
        <hr className="my-6 h-[1px] bg-black rounded-full border-0" />
        <div className="mt-12 flex flex-col lg:flex-row gap-12 justify-between items-start">
          {/* LEFT IMAGES */}
          <div className="flex items-end gap-2 md:gap-6">
            {/* Image 1 */}
            <div className="w-[50%] sm:w-[346px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819658625-11.jpg?alt=media&token=759c793f-0b7a-47b0-94c9-ba2eff1cc7bb"
                alt="Wedding couple"
                className="w-full rounded-md h-[250px] sm:h-[520px] lg:h-[580px] object-cover"
              />
            </div>

            {/* Image 2 */}
            <div className="w-[50%] sm:w-[346px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1766819668849-9.jpg?alt=media&token=2a53990d-941c-4b37-b897-bfc38a990ce0"
                alt="Wedding ring"
                className="w-full rounded-md h-[170px] sm:h-[420px] lg:h-[480px] object-cover"
              />
            </div>
          </div>
          
          {/* RIGHT CONTENT */}
          <div className="max-w-lg self-center">
            <h2 className="text-2xl md:text-3xl font-medium tracking-wide uppercase mb-6">
              ENGAGEMENT SHOOT
            </h2>

            <p className="text-xs md:text-sm leading-7 text-gray-600 mb-8">
              Celebrate the beginning of forever with natural, heartfelt frames that reflect your bond and genuine emotions.
            </p>

            {/* CTA */}
            <Link to="/portfolio/engagement" className="w-11 h-11 flex items-center bg-[#5D4C33] text-white justify-center rounded-full border">
            <ArrowUpRight size={16} />
          </Link>
          </div>
        </div>
        <hr className="my-6 h-[1px] bg-black rounded-full border-0" />

        <div className="mt-12 flex flex-col lg:flex-row gap-12 justify-between items-start">
          {/* LEFT IMAGES */}
          <div className="max-w-lg self-center order-2 md:order-1">
            <h2 className="text-2xl md:text-3xl font-medium tracking-wide uppercase mb-6">
             Product photography
            </h2>

            <p className="text-xs md:text-sm leading-7 text-gray-600 mb-8">
              Your key to preserving the most amazing day of your life is our wedding
              photography service. Our expertise lies in preserving the love,
              happiness, and minute details that make your celebration unforgettable.
            </p>

            {/* CTA */}
            <Link to="/portfolio/products" className="w-11 h-11 flex items-center bg-[#5D4C33] text-white justify-center rounded-full border">
            <ArrowUpRight size={16} />
          </Link>
          </div>
          

          {/* RIGHT CONTENT */}
          <div className="flex flex-col items-end gap-6 order-1 md:order-2">
            {/* Image 1 */}
            <div className="w-full sm:w-[716px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/about%2FRectangle%20125%20(1).png?alt=media&token=c6e3698d-5713-4606-9863-0bc4ab0c84a6"
                alt="Wedding couple"
                className="w-full rounded-md h-auto sm:h-[360px] lg:h-[360px] object-cover"
              />
            </div>

            {/* Image 2 */}
            <div className="flex w-full overflow-hidden gap-4 sm:w-[716px]">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/about%2FRectangle%20126%20(2).png?alt=media&token=f2dac848-4161-4d20-b1cc-cba752677100"
                alt="Wedding ring"
                className="w-full rounded-md max-w-[150px] md:max-w-full h-[132px] sm:h-[420px] lg:h-[200px] object-cover"
              />
              <img
                src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/about%2FRectangle%20127%20(2).png?alt=media&token=91f4b921-abf1-421a-a559-b95680dfbf19"
                alt="Wedding ring"
                className="w-full rounded-md h-[132px] sm:h-[420px] lg:h-[200px] object-cover"
              />
            </div>
          </div>
        </div>


        </div>
    </section>
  )
}

export default AboutProjects