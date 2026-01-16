import React from 'react'
import HeroSection from '../components/HeroSection'
import AboutUsSection from '../components/AboutUsSection'
import ServicesSection from '../components/ServicesSection'
import HoverCardsSection from '../components/HoverCardsSection'
import ImageTextSection from '../components/ImageTextSection'
import PackagesSection from '../components/PackagesSection'
import MarqueeImages from '../components/MarqueeImages'
import ImageTextSection2 from '../components/ImageTextSection2'
import TestimonialsSection from '../components/TestimonialsSection'
import BookingMarquee from '../snippets/BookingMarquee'
import VideoSection from '../components/VideoSection'
import ImageSection from '../snippets/ImageSection'
const Home = () => {
  return (
    <>
      <HeroSection/>
      <MarqueeImages/>
      <BookingMarquee/>
      <AboutUsSection/>
      <ServicesSection/>
      <HoverCardsSection/>
      {/* <ImageTextSection/> */}
      <ImageSection
        desktopImage="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/9290e157-6e89-415b-bfe0-09adbf54d002.png?alt=media&token=47de1874-4e79-49f9-8c29-0b48903c9884"
        mobileImage="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Mobile%20cinelens.png?alt=media&token=842da328-218d-43fa-833c-5f4dfba7f6ca"
        alt="Homepage Banner"
      />
      <PackagesSection/>
      <VideoSection/>
      <TestimonialsSection/>
      <ImageSection
        desktopImage="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Cinelens2.png?alt=media&token=a113681f-4db6-4d1b-b043-aa302da6d82f"
        mobileImage="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Cinelens2%20mobie.png?alt=media&token=0c62faab-a241-484c-b371-2d9a7dadf605"
        alt="Homepage Banner"
      />
    </>
  )
}

export default Home