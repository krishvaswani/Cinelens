import React from 'react'
import Hero_is from '../components/image_selection/Hero_is'
import DownloadBtn_IS from '../components/image_selection/DownloadBtn_IS'
import ArrowButton from '../snippets/ArrowButton'
const ImageSelection = () => {
  return (
    <div className='pt-24' >
        <Hero_is/>
        <DownloadBtn_IS/>
         <section data-aos="fade-up" className="w-full px-4 md:px-6 py-6 md:py-20">
      <div className="mx-auto max-w-[1400px] border border-[#353532]">
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* RIGHT IMAGE (top on mobile) */}
          <div className="h-[260px] sm:h-[340px] md:h-[420px] lg:h-full lg:order-2">
            <img
              src="https://vervoe.com/wp-content/uploads/2022/03/Blog-FeaturedImage-1576x1064-1.png"
              alt="Studio Team"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* LEFT CONTENT */}
          <div className="p-6 sm:p-10 md:p-14 lg:p-16 flex flex-col justify-center lg:order-1">
            <p className="text-[11px] sm:text-xs uppercase tracking-widest text-gray-600 mb-4 md:mb-6">
              Customer Support
            </p>

            <h2 className="text-3xl leading-[1.15] sm:text-[40px] lg:text-[75px] lg:leading-[82px] font-medium mb-4 md:mb-6">
              Have questions or need assistance?
            </h2>

            <p className="text-sm text-gray-600 max-w-full sm:max-w-[420px] mb-8 md:mb-10">
              Need support or guidance? Reach out to our customer support team for quick and reliable help.
            </p>

            <div className="w-fit">
              <ArrowButton
                text="Contact Us"
                to="/contact"
                bgColor="#443622"
                textColor="#fff"
                hoverTextColor="#fff"
                hoverBgColor="#3a2f20"
                iconBg="#fff"
                iconColor="#000"
                iconSize={20}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
    </div>
  )
}

export default ImageSelection