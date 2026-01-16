import React from 'react'
import AboutHero from '../components/about/AboutHero'
import AboutCinelens from '../components/about/AboutCinelens'
import Mission from '../components/about/Mission'
import Vision from '../components/about/Vision'
import AboutProjects from '../components/about/AboutProjects'
import AboutCTA from '../components/about/AboutCTA'

const About = () => {
  return (
    <div className='pt-24'>
      <AboutHero/>
      <AboutCinelens/>
      <Mission/>
      <Vision/>
      <AboutProjects/>
      <AboutCTA/>
    </div>
  )
}

export default About