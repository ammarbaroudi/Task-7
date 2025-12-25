export default function AboutCompany() {
  const stats = [
    { value: "20+", label: "Years Experience" },
    { value: "100+", label: "Happy Customer" },
    { value: "15+", label: "Choice of Services" },
    { value: "10+", label: "Professional Guides" },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="order-2 md:order-1">
            <img
              src="/assets/images/building.png"
              alt=" City"
              className="w-full rounded-2xl shadow-lg object-cover h-64 md:h-80 lg:h-96"
            />
          </div>

          <div className="order-1 md:order-2">
            <h4 className="text-gray-400 text-bold">WELCOME TO OUR SITE!</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              We Are The Center Of Lucca To Offer You The Best
            </h2>

            <p className="text-gray-600 text-base leading-relaxed mb-6">
              Our goal is to provide you with an unforgettable experience in
              practically every season and in our sun-filled complete package in
              the heart of the city. We treat and guarantee your happiness in a
              spectacular way at a beautiful location, trip to romantic Tuscany
              or a romantic experience.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className=" text-left text-4xl md:text-3xl font-bold text-orange-500">
                    {stat.value}
                  </div>
                  <p className="text-xl text-left text-gray-600 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
