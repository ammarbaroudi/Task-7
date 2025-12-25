import SearchBar from "./SearchBar";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url(/assets/images/hero.jpg)" }}
    >
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 w-full px-4">
        <div className="max-w-4xl mx-auto text-center pt-24">
          <h1 className="hero-title text-white text-4xl md:text-6xl leading-tight font-bold mb-3">
            Enjoy in the best way!
          </h1>

          <p className="text-white/90 text-sm md:text-base mb-8 font-bold">
            Enjoy our services for your trip anytime
          </p>
        </div>

        <div className="-mt-6 flex justify-center px-4">
          <div className="w-full max-w-5xl">
            <SearchBar />
          </div>
        </div>
      </div>
    </section>
  );
}
