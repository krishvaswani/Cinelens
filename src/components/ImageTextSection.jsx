import ArrowButton from "../snippets/ArrowButton.jsx";

const ImageTextSection = () => {
  return (
    <section data-aos="fade-up"
      className="
        m-[15px] relative overflow-hidden rounded-xl
        h-[590px] md:max-h-[520px]
      "
    >
      {/* DESKTOP IMAGE */}
      <img
        src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Frame%2027.png?alt=media&token=cd9b68b6-a730-4135-a989-c8916b3c821c"
        className="hidden md:block w-full h-full object-cover"
        alt="section"
      />

      {/* MOBILE IMAGE */}
      <img
        src="https://firebasestorage.googleapis.com/v0/b/cinelens-e5963.firebasestorage.app/o/Group%201686558449.png?alt=media&token=579ec311-2e08-438a-827d-add9baa21aa6"
        className="block md:hidden w-full h-full object-cover"
        alt="section mobile"
      />

      {/* CONTENT */}
      <div
        className="
          absolute
          left-0 md:left-[15px]
          bottom-0 md:top-0
          w-full md:w-auto
          h-auto md:h-full
          flex flex-col
          justify-end md:justify-center
          p-6 md:p-10
          max-w-full md:max-w-[600px]
        "
      >
        <h2 className="text-[20px] md:text-4xl font-semibold leading-tight mb-3 md:mb-4 text-[#CD9E52]">
          Get Flat 10% Off on your First Booking with Us
        </h2>

        <p className="text-[10px] md:text-sm opacity-90 leading-relaxed mb-4 md:mb-16 text-black">
          Lorem ipsum dolor sit amet consectetur. Quam morbi pellentesque ut
          commodo quis adipiscing. In cursus elit amet ultricies aenean. Dui
          egestas tincidunt dapibus lacinia consectetur eu scelerisque faucibus.
          Amet turpis amet euismod massa sed sagittis leo morbi tellus.
        </p>

        <ArrowButton
          text="Book Appointment"
          to="/appointment"
          bgColor="#443622"
          textColor="#fff"
          borders="0.1px solid #f4f4f4"
          iconBg="#fff"
          iconColor="#000"
          iconSize={18}
        />
      </div>
    </section>
  );
};

export default ImageTextSection;
