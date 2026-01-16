const ImageSection = ({ desktopImage, mobileImage, alt = "Banner image" }) => {
  return (
    <a href="/contact" className="w-full">
      <picture>
        {/* Mobile */}
        <source
          media="(max-width: 767px)"
          srcSet={mobileImage}
        />

        {/* Desktop */}
        <img
          src={desktopImage}
          alt={alt}
          className="w-full h-auto block object-cover"
        />
      </picture>
    </a>
  );
};

export default ImageSection;
