export default function AboutIntro() {
  return (
    <section
      className="relative w-full min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/assets/images/AboutIntro.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 w-full px-4 py-20">
        <div className="max-w-5xl mx-auto text-center text-white">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            Our team cares about your full relax
          </h1>

          <p className="text-sm md:text-base text-white/90 max-w-3xl mx-auto leading-relaxed mb-6">
            But I must explain to you how all this mistaken idea of denouncing
            pleasure and praising pain was born and I will give you a complete
            account of the system, and expound the actual teachings of the great
            explorer of the truth, the master-builder of human happiness.
          </p>

          <div className="flex items-center justify-center gap-4">
            <a
              href="#"
              className="inline-block bg-transparent border border-white text-white px-5 py-2 rounded-full hover:bg-white/10 transition"
            >
              View our Tour Packages
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
