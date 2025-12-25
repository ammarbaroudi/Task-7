"use client";

export default function SpecialOffers() {
  return (
    <section className="w-full px-4 md:px-8 lg:px-16 bg-gradient-to-r from-orange-200 via-orange-100 to-blue-100 relative -mt-20">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-20 md:gap-12 relative z-10">
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Get Special Offers for
                <br />
                Organizations
              </h2>

              <p className="text-gray-600 text-lg mb-8">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s.
              </p>
              <button className="bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold py-3 px-8 rounded-full hover:shadow-lg transition-shadow duration-300 hover:from-orange-500 hover:to-orange-600">
                Contact Us
              </button>
            </div>
          </div>

          <div className="text-right flex justify-end relative -mt-32">
            <img
              src="/assets/images/specialOffer.png"
              alt="Travel Expert"
              className="w-full max-w-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
