import React from 'react'
import BannerSection from '../snippets/BannerSection'
import VisualP from '../components/portfolio/VisualP'
import PortfolioCTA from '../components/portfolio/PortfolioCTA'
const Portfolio = () => {
  return (
    <div className='pt-24'>
        <BannerSection image="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767000399917-0I8A0074.JPG?alt=media&token=f84585f1-d7a0-4e14-a457-a9c6934795b1" />
        <VisualP/>
        <PortfolioCTA/>
    </div>
  )
}

export default Portfolio