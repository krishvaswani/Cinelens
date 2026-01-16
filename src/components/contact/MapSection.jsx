const MapSection = () => {
  return (
    <section className="px-[15px] py-6 md:py-20 pb-0">
      <div className="max-w-[1400px] mx-auto h-[500px] rounded-2xl overflow-hidden">
        <iframe
          title="map"
          src="https://www.google.com/maps?q=New%20Delhi&output=embed"
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
};

export default MapSection;
