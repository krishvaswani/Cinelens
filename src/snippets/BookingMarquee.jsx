import { Asterisk } from "lucide-react";

const BookingMarquee = () => {
  const text = "Get 10%off on your first booking";

  return (
    <div className="w-full overflow-hidden bg-white py-4">
      <div className="flex w-max animate-marquee items-center gap-6">
        {/* Duplicate content for seamless infinite effect */}
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-6 whitespace-nowrap"
          >
            <span className="text-black text-base uppercase md:text-3xl font-medium">
              {text}
            </span>
            <Asterisk size={32} color="#CD9E52" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingMarquee;
