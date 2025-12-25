"use client";

export default function CompanyInfo() {
  const stats = [
    {
      number: "20+",
      label: "Experience",
    },
    {
      number: "100+",
      label: "Customers",
    },
    {
      number: "15+",
      label: "Years",
    },
    {
      number: "10+",
      label: "Guides",
    },
  ];

  return (
    <section className="w-full pt-16 pb-32 lg:pb-96 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2   items-center">
          <div className="flex justify-center md:justify-start">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full  "></div>
              <div className="absolute inset-0 rounded-full  flex items-center justify-center ">
                <div className="text-center text-white">
                  <img
                    src="/assets/images/WomenImage.png"
                    alt="Company Logo"
                    className=" rounded-full object-cover w-[80%]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div>
            <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
              WELCOME TO OUR TOURS
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              We are the best company for your visit
            </h2>

            <p className="text-gray-600 text-base leading-relaxed mb-8">
              After decades of experience, and a while life in Lucca, we offer
              you the most complete tourism service in the city. In addition to
              having bikes and motorbikes to travel much fun as you want, you
              have the choice of tour guides with whom to tour and drivers for
              your every need! We offer packages in the way that you get the
              most of the lowest price. Book with us and we will always be
              available for your needs.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-orange-500 mb-2">
                    {stat.number}
                  </div>
                  <p className="text-xs md:text-sm text-gray-600 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
