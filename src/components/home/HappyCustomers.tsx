"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  text: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Lyod Gomez",
    text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure",
    image: "/assets/images/Customer.png",
  },
  {
    id: 2,
    name: "Lyod Gomez",
    text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure",
    image: "/assets/images/Customer.png",
  },
  {
    id: 3,
    name: "Lyod Gomez",
    text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure",
    image: "/assets/images/Customer.png",
  },
];

export default function HappyCustomers() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const displayedTestimonials = [
    testimonials[currentSlide],
    testimonials[(currentSlide + 1) % testimonials.length],
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Happy Customers Says
          </h2>

          <div className="flex gap-3">
            <button
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="bg-gray-100 hover:bg-gray-200 transition-colors rounded-full p-3"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="bg-orange-500 hover:bg-orange-600 transition-colors rounded-full p-3"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow flex flex-col items-center text-center"
            >
              <div className="mb-6 self-start">
                <svg
                  className="w-8 h-8 text-orange-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.716-5-7-5C1.734 0 1 2.986 1 4c0 1.008 0 4.893 0 8m14 0c3 0 7-1 7-8V5c0-1.25-4.716-5-7-5C15.734 0 15 2.986 15 4c0 1.008 0 4.893 0 8" />
                </svg>
              </div>

              <div className="relative w-20 h-20 flex-shrink-0 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              <h3 className="font-semibold text-gray-900 text-lg mb-1">
                {testimonial.name}
              </h3>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-orange-500 w-8"
                  : "bg-gray-300 w-2 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
