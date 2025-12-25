"use client";

import { useState } from "react";

export default function SearchBar() {
  const [tourType, setTourType] = useState("public");

  return (
    <div className="rounded-2xl p-4 w-full bg-white/20 ">
      <div
        className={
          "flex items-center gap-0 mb-6 bg-gray-200/30 rounded-full  w-fit"
        }
      >
        <button
          onClick={() => setTourType("public")}
          className={`px-6 py-2 font-medium cursor-pointer transition-all duration-300 ${
            tourType === "public"
              ? "text-orange-400 bg-white border-r-0"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          Public Tours
        </button>
        <button
          onClick={() => setTourType("private")}
          className={`px-6 py-2 rounded-full font-medium cursor-pointer transition-all duration-300 ${
            tourType === "private"
              ? "bg-gray-700 text-white"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          Private Tours
        </button>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-end">
          <div className="col-span-1 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of people
            </label>
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Choose number"
            />
          </div>

          <div className="col-span-1 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date
            </label>
            <input
              type="date"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Choose Date"
            />
          </div>

          <div className="col-span-1 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time
            </label>
            <input
              type="time"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Choose Time"
            />
          </div>

          <div className="col-span-1 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tour
            </label>
            <select className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400">
              <option>Select Tour</option>
            </select>
          </div>

          <div className="col-span-1 md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transportation
            </label>
            <select className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400">
              <option>Select Transportation</option>
            </select>
          </div>

          <div className="col-span-1 md:col-span-1 flex justify-end">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-300 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M12.9 14.32a8 8 0 111.414-1.414l4.387 4.386-1.414 1.415-4.387-4.387zM8 14a6 6 0 100-12 6 6 0 000 12z"
                  clipRule="evenodd"
                />
              </svg>
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
