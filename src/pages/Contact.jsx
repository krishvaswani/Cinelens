import React from 'react'
import BannerSection from '../snippets/BannerSection'
import ContactSection from '../components/contact/ContactSection'
import MapSection from '../components/contact/MapSection'
import FaqSection from '../components/contact/FaqSection'
const Contact = () => {
  return (
    <div className='pt-24'>
        <BannerSection image="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1768205543172-1U5A1106.JPG?alt=media&token=488f01e2-a0cc-4d51-a4d6-ac8e6acc7c70" />
        <ContactSection/>
        <FaqSection/>
        <MapSection/>
    </div>
  )
}

export default Contact