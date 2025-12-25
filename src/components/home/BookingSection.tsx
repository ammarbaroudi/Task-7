"use client";

export default function BookingSection() {
  return (
    <section className=" w-full  px-4 sm:px-6 md:px-8 lg:px-16 bg-gradient-to-r from-orange-200 to-orange-400 py-12 md:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8 ">
        <div className="w-full lg:w-1/2 bg-gray-200/60 backdrop-blur-md rounded-2xl p-8  shadow-md ">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
            Book Now Bike
          </h2>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
            <div className="flex flex-col">
              <label className="mb-1 ">Name and Surname</label>
              <input
                className="p-3 rounded-md bg-white "
                placeholder="Enter your name and surname"
              />
            </div>
            <div className="flex flex-col">
              <label className="mb-1">Email Address</label>
              <input
                className="p-3 rounded-md bg-white "
                placeholder="Enter your email address"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1">Telephone Number</label>
              <input
                className="p-3 rounded-md bg-white "
                placeholder="Enter your telephone number "
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1">Service Type</label>
              <select className="p-3 rounded-md  bg-white">
                <option>Select the service types</option>
                <option>Bike rental</option>
                <option>Guided tour</option>
                <option>Taxi</option>
                <option>Bus package</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="mb-1">Date</label>
              <input
                type="text"
                className="p-3 rounded-md  sm:col-span-1 bg-white"
              />
            </div>
            <div className="flex flex-col">
              <label className="mb-1"> Time</label>
              <input
                type="text"
                className="p-3 rounded-md  sm:col-span-1 bg-white"
              />
            </div>

            <div className="sm:col-span-2 text-center mt-2">
              <button
                type="button"
                className="px-6 py-2 bg-orange-500 text-white rounded-full cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </form>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end overflow-visible relative">
          <div className="w-80 md:w-[520px] lg:w-[620px]">
            <img
              src="/assets/images/bike%20picture.png"
              alt="bike"
              className="w-full h-auto object-contain drop-shadow-xl transform translate-y-32  relative z-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
