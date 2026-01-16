import React from 'react'
import BannerSection from '../snippets/BannerSection'
import PackagesSection from '../components/packages/PackagesSection'
const Packages = () => {
  return (
     <div className='pt-24'>
        <BannerSection image="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/portfolio%2Fimages%2F1767415925920-0F9A2482.jpg?alt=media&token=9ed6b70f-3beb-4c92-b93e-53214613a669" />
        <PackagesSection/>
    </div>
  )
}

export default Packages