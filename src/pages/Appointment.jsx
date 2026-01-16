import React from 'react'
import BannerSection from '../snippets/BannerSection'
import MultiStepBookingForm from '../components/appointment/MultiStepBookingForm'
const Appointment = () => {
  return (
    <div className='pt-24'>
      {/* <BannerSection image="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/contact%2Fc5010cec5685f1d840e0917c11b59ab9cd7e8dc3.png?alt=media&token=31d54dfc-00b1-4019-a2f9-83e5a92fbb41" /> */}
      <section className="w-full px-4 sm:px-6 py-6 ">
      <div
        className="mx-auto max-w-[1400px] rounded-xl flex items-center justify-center"
        style={{ backgroundColor: "rgb(68, 54, 34)" }}
      >
        <h2 className="text-white font-bold text-2xl sm:text-3xl md:text-4xl text-center py-10 sm:py-14">
          Book Appointment
        </h2>
      </div>
    </section>
      <MultiStepBookingForm/>
    </div>
  )
}

export default Appointment