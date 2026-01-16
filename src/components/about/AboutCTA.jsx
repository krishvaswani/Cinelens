import React from 'react'
import ArrowButton from '../../snippets/ArrowButton'
const AboutCTA = () => {
  return (
     <section data-aos="fade-up" className=" mx-[15px] bg-[#FFF1DD] py-20">
      <div className="max-w-[930px] mx-auto flex items-center flex-col text-center">
        {/* FULL-WIDTH HEADING */}
        <h1 className="text-[24px] md:text-[72px] leading-tight font-normal text-black pb-12">
  Looking for shoot to make your special &nbsp;
  <span className="inline-block">
     occasion memorable?
    <img
      src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Group%2011368.png?alt=media&token=30e5c86b-2e40-42a8-a7f2-f8e98207dc04"
      alt="underline"
      className="mt-2 w-auto h-3 md:h-10"
    />
  </span>
</h1>

         <ArrowButton
            text="Contact Us"
            to="/contact"
            bgColor="#443622"
            textColor="#fff"
            borders="0.1px solid #f4f4f4"
            iconBg="#fff"
            iconColor="#000"
            iconSize={20}
          />

        </div>
    </section>
  )
}

export default AboutCTA