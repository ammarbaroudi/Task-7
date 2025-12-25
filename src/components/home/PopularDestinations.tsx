"use client";

import { useState } from "react";
import Image from "next/image";

interface Destination {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
  open: string;
  NumberOfPeople: string;
}

const destinations: Destination[] = [
  {
    id: 1,
    title: "Lucca Bike Tour",
    description:
      "A tour of the city and its surroundings led by a professional guide.",
    price: "34 €",
    image: "/assets/images/Explore-1.png",
    open: "EVERY DAY",
    NumberOfPeople: "3-10 PP",
  },
  {
    id: 2,
    title: "Wine Tasting in Tuscany",
    description:
      "The real magic is here where you can enjoy the best Tuscan wine and eat...",
    price: "34 €",
    image: "/assets/images/Explore-2.png",
    open: "MONDAY",
    NumberOfPeople: "10-30 PP",
  },
  {
    id: 3,
    title: "Cinque Terre Tour",
    description:
      "Visiting the 5 Terre is a must, and you can never go there enough...",
    price: "34 €",
    image: "/assets/images/Explore-3.png",
    open: "TO BE DECIDED",
    NumberOfPeople: "10-50 PP",
  },
  {
    id: 4,
    title: "Siena and Surroundings",
    description:
      "Visit the beautiful Siena and the cities that surround it to experience...",
    price: "34 €",
    image: "/assets/images/Explore-4.png",
    open: "TO BE DECIDED",
    NumberOfPeople: "5-10 PP",
  },
];

export default function PopularDestinations() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? destinations.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === destinations.length - 1 ? 0 : prev + 1
    );
  };

  const visibleDestinations = [];
  for (let i = 0; i < 4; i++) {
    visibleDestinations.push(
      destinations[(currentIndex + i) % destinations.length]
    );
  }

  return (
    <section className="w-full py-12 md:py-16 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Explore Our Popular Destinations
          </h2>

          <div className="flex gap-2 md:gap-3">
            <button
              onClick={goToPrevious}
              className="p-2 md:p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-300"
              aria-label="Previous"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 md:h-6 md:w-6 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="p-2 md:p-3 rounded-full bg-orange-500 hover:bg-orange-600 transition-colors duration-300"
              aria-label="Next"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 md:h-6 md:w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {visibleDestinations.map((destination) => (
            <div key={destination.id} className=" rounded-2xl ">
              <div className="relative bg-transparent    rounded-t-2xl">
                <div className="w-full h-full  flex items-center justify-center ">
                  <span className="text-white text-sm font-medium">
                    <img
                      src={destination.image}
                      alt={destination.title}
                      className="w-full h-full object-cover"
                    />
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {destination.title}
                </h3>
                <p className="text-orange-500 font-semibold">
                  from {destination.price}
                </p>
                <div className="flex justify-between text-orange-400 ">
                  <span className="text-extrabold flex justify-between items-center gap-2 my-3 ">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path
                        d="M0.5 5.07143H18.7857M2.78571 0.5H16.5C17.1062 0.5 17.6876 0.740816 18.1162 1.16947C18.5449 1.59812 18.7857 2.17951 18.7857 2.78571V16.5C18.7857 17.1062 18.5449 17.6876 18.1162 18.1162C17.6876 18.5449 17.1062 18.7857 16.5 18.7857H2.78571C2.17951 18.7857 1.59812 18.5449 1.16947 18.1162C0.740816 17.6876 0.5 17.1062 0.5 16.5V2.78571C0.5 2.17951 0.740816 1.59812 1.16947 1.16947C1.59812 0.740816 2.17951 0.5 2.78571 0.5V0.5Z"
                        stroke="#FA8B02"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9.64286 10.7857C10.274 10.7857 10.7857 10.274 10.7857 9.64286C10.7857 9.01167 10.274 8.5 9.64286 8.5C9.01167 8.5 8.5 9.01167 8.5 9.64286C8.5 10.274 9.01167 10.7857 9.64286 10.7857Z"
                        fill="#FA8B02"
                      />
                      <path
                        d="M5.07145 10.7857C5.70263 10.7857 6.2143 10.274 6.2143 9.64286C6.2143 9.01167 5.70263 8.5 5.07145 8.5C4.44026 8.5 3.92859 9.01167 3.92859 9.64286C3.92859 10.274 4.44026 10.7857 5.07145 10.7857Z"
                        fill="#FA8B02"
                      />
                      <path
                        d="M14.2143 10.7857C14.8455 10.7857 15.3572 10.274 15.3572 9.64286C15.3572 9.01167 14.8455 8.5 14.2143 8.5C13.5831 8.5 13.0715 9.01167 13.0715 9.64286C13.0715 10.274 13.5831 10.7857 14.2143 10.7857Z"
                        fill="#FA8B02"
                      />
                      <path
                        d="M9.64286 15.3571C10.274 15.3571 10.7857 14.8455 10.7857 14.2143C10.7857 13.5831 10.274 13.0714 9.64286 13.0714C9.01167 13.0714 8.5 13.5831 8.5 14.2143C8.5 14.8455 9.01167 15.3571 9.64286 15.3571Z"
                        fill="#FA8B02"
                      />
                      <path
                        d="M5.07145 15.3571C5.70263 15.3571 6.2143 14.8455 6.2143 14.2143C6.2143 13.5831 5.70263 13.0714 5.07145 13.0714C4.44026 13.0714 3.92859 13.5831 3.92859 14.2143C3.92859 14.8455 4.44026 15.3571 5.07145 15.3571Z"
                        fill="#FA8B02"
                      />
                      <path
                        d="M14.2143 15.3571C14.8455 15.3571 15.3572 14.8455 15.3572 14.2143C15.3572 13.5831 14.8455 13.0714 14.2143 13.0714C13.5831 13.0714 13.0715 13.5831 13.0715 14.2143C13.0715 14.8455 13.5831 15.3571 14.2143 15.3571Z"
                        fill="#FA8B02"
                      />
                    </svg>
                    {destination.open}
                  </span>
                  <span className="flex justify-between items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="17"
                      viewBox="0 0 24 17"
                      fill="none"
                    >
                      <path
                        d="M7.92817 3.79131C8.62437 1.35061 10.0301 0.130261 12.06 0.150266C14.0246 0.170272 15.4277 1.4213 16.0705 3.79664C16.1559 3.55257 16.2119 3.38319 16.2732 3.21514C16.752 1.92411 17.679 1.15455 19.042 1.04252C20.2957 0.94116 21.3093 1.49198 21.9415 2.5803C22.6257 3.7513 22.5484 4.93297 21.7401 6.01861C21.46 6.39339 21.4827 6.49475 21.8988 6.70548C23.2966 7.40968 23.9821 8.58468 23.9968 10.1465C24.0154 12.0617 24.0141 12.063 22.1656 12.6712C21.6827 12.8423 21.1821 12.9582 20.6732 13.0166C20.3677 13.0446 20.125 12.9446 20.077 12.6258C20.029 12.3071 20.2317 12.1257 20.5304 12.0763C21.2556 11.9678 21.9627 11.7614 22.6324 11.4628C22.8098 11.3815 23.0325 11.3295 23.0325 11.0694C23.0325 10.3385 23.1259 9.59431 22.7924 8.90477C22.3803 8.05253 21.7321 7.4657 20.7705 7.351C19.7753 7.2463 18.7721 7.24362 17.7763 7.34299C17.5118 7.37473 17.2544 7.45046 17.0148 7.56706C16.2346 7.92049 16.2252 8.03919 16.8134 8.65804C17.6173 9.47478 18.0896 10.5607 18.1391 11.7056C18.1631 12.2391 18.0831 12.7806 18.1604 13.306C18.2938 14.177 17.8804 14.5597 17.1255 14.8772C13.5138 16.3949 9.95809 16.3296 6.41841 14.6544C5.99562 14.4544 5.81423 14.2023 5.84758 13.7315C5.88492 13.198 5.86225 12.6645 5.84758 12.131C5.82357 10.6639 6.32638 9.42626 7.41603 8.45665C7.7788 8.13389 7.66143 7.98985 7.35468 7.77378C6.34505 7.06158 3.08679 7.07758 2.08917 7.80979C1.18891 8.47532 0.667427 10.0411 0.971514 11.1134C1.04087 11.3535 1.23826 11.4015 1.40764 11.4788C2.0365 11.7612 2.7011 11.9559 3.38287 12.0577C3.69763 12.1044 3.96704 12.2404 3.92303 12.6032C3.87368 13.0033 3.56026 13.054 3.21749 13.0033C2.19586 12.8526 1.24493 12.4885 0.321995 12.0403C0.237409 12.009 0.163762 11.9537 0.110012 11.8812C0.0562626 11.8088 0.0247269 11.7223 0.0192411 11.6322C0.0312446 10.5946 -0.132802 9.54362 0.321995 8.54467C0.691358 7.70103 1.36045 7.02433 2.19987 6.64546C2.46661 6.52142 2.59998 6.45474 2.35724 6.14132C1.46365 5.01299 1.34629 3.78197 2.0905 2.54028C2.73602 1.46398 3.75364 0.921154 5.00734 1.04919C6.48909 1.1999 7.41869 2.07882 7.81881 3.51256C7.83615 3.57525 7.86949 3.63393 7.92817 3.79131ZM12.004 8.1859C11.4705 8.1859 10.937 8.16723 10.4035 8.1859C9.46236 8.23107 8.57244 8.628 7.91 9.2981C7.24755 9.96821 6.86087 10.8626 6.82652 11.8043C6.81185 12.2484 6.85587 12.6965 6.80785 13.138C6.75184 13.6515 6.98124 13.8862 7.4307 14.0716C10.3155 15.2479 13.215 15.3119 16.1385 14.2396C17.1935 13.8515 17.1895 13.8395 17.1882 12.7445C17.1882 12.4338 17.1882 12.123 17.1802 11.8109C17.1465 10.8689 16.7604 9.97386 16.0981 9.30301C15.4359 8.63216 14.546 8.23443 13.6045 8.18857C13.071 8.1659 12.5375 8.1859 12.004 8.1859ZM15.0542 4.13808C15.0494 3.32876 14.7234 2.55448 14.1477 1.98558C13.5721 1.41669 12.794 1.09976 11.9847 1.10454C11.1753 1.10931 10.4011 1.4354 9.83218 2.01105C9.26328 2.5867 8.94636 3.36477 8.95113 4.17409C8.9618 5.81856 10.3862 7.2323 12.0213 7.21896C13.6565 7.20562 15.0716 5.78255 15.0542 4.13808ZM4.7766 6.30936C5.34942 6.30163 5.89579 6.067 6.29584 5.65695C6.69589 5.2469 6.91696 4.69491 6.91055 4.12207C6.89054 2.95107 5.87692 1.95612 4.71659 1.97746C3.55625 1.9988 2.5493 3.03243 2.5693 4.18209C2.5867 4.75464 2.82734 5.29769 3.23979 5.69519C3.65224 6.09268 4.2038 6.31311 4.7766 6.30936ZM19.2541 6.30936C19.8266 6.30566 20.375 6.07858 20.7826 5.67651C21.1901 5.27444 21.4246 4.72914 21.436 4.15675C21.4216 3.58442 21.1886 3.03935 20.7847 2.63354C20.3809 2.22773 19.837 1.992 19.2648 1.97479C18.6913 1.98543 18.1444 2.21834 17.7393 2.62439C17.3343 3.03045 17.1027 3.57794 17.0935 4.15141C17.0949 4.72389 17.323 5.27249 17.7279 5.67717C18.1329 6.08185 18.6816 6.30964 19.2541 6.3107V6.30936ZM9.46995 7.26164C8.62479 6.52572 8.08493 5.50071 7.95618 4.38748C7.80947 4.82627 7.75346 5.09168 7.63609 5.32108C7.4427 5.70652 6.96923 6.14798 7.05726 6.42806C7.15462 6.74549 7.80014 6.85352 8.10022 7.15761C8.51901 7.58573 8.90312 7.64708 9.46995 7.26164ZM14.474 7.33499C14.9529 7.39501 15.2423 7.76978 15.601 7.40968C15.9425 7.06033 16.3507 6.7832 16.8014 6.59478C17.0001 6.51342 17.1201 6.41873 16.9227 6.21734C16.468 5.75454 16.2852 5.15037 16.0345 4.38881C15.8878 5.64117 15.3476 6.51342 14.4727 7.33499H14.474Z"
                        fill="#FA8B02"
                        stroke="#FA8B02"
                        strokeWidth="0.3"
                      />
                    </svg>
                    {destination.NumberOfPeople}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {destination.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
