export default function HowItWorks() {
  return (
    <section className="bg-[#f3f6fb] py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        
        {/* Title */}
        <h2 className="text-3xl font-extrabold">
          How Biriq Works
        </h2>

        <p className="text-slate-500 text-sm mt-2">
          Watch our quick tutorial to get started in minutes
        </p>

        {/* YouTube Video */}
        <div className="mt-10 rounded-2xl overflow-hidden shadow-lg">
          <div className="aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/68rmNix_n0s"
              title="How Biriq Works"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

      </div>
    </section>
  );
}
