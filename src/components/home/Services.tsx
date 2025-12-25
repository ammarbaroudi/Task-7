"use client";

interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    id: 1,
    title: "Bike and rickshaw rental",
    description: "Book your quality vehicle quickly for an hour or all day!",
    image: "/assets/images/service-bike.png",
  },
  {
    id: 2,
    title: "Guided tour of the countryside",
    description:
      "Live the real Lucchese experience by visiting the suburbs by bike!",
    image: "/assets/images/service-tour.png",
  },
  {
    id: 3,
    title: "Taxi and NCC service",
    description:
      "Do you need not only a bike but also a driver? Then you have found the right place!",
    image: "/assets/images/service-taxi.png",
  },
  {
    id: 4,
    title: "Bus Package",
    description:
      "Do you need not only a bike but also a driver? Then you have found the right place!",
    image: "/assets/images/service-bus.png",
  },
];

export default function Services() {
  return (
    <section className="w-full py-12 md:py-16 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col group cursor-pointer transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative w-full h-48 sm:h-40 md:h-48 overflow-hidden rounded-2xl bg-gray-200 mb-4">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="flex-1 flex flex-col">
                <h3 className="text-lg sm:text-base md:text-lg font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
