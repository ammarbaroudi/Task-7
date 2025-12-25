import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#333] text-gray-200 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-start mb-12">
          <div className="flex flex-col items-center">
            <div className="relative w-24 h-24 mb-2">
              <img
                src="/assets/images/logo.png"
                alt="Tuscany Logo"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div>
            <h3 className="text-white font-bold text-base mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Bike and Rickshaw rental
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Guided Tours of Lucca
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Guided Bike Tour of Lucca
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Trip in The Tuscan Hills
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Transportation With Luxury Cars
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Wine Tours By Bus With Guide
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-base mb-4">Home</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Tour Packages
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-base mb-4">Help</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Terms of Use
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors text-sm"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-base mb-4">Contacts</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Piazza Napoleone, Lucca, Tuscany
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <a
                  href="tel:+393463685706"
                  className="text-sm hover:text-orange-500 transition-colors"
                >
                  +39 346 368 5706
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <a
                  href="mailto:italianilimo@gmail.com"
                  className="text-sm hover:text-orange-500 transition-colors break-all"
                >
                  italianilimo@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-base mb-4">
              Social Media
            </h3>
            <div className="flex gap-3">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-500 hover:bg-orange-600 rounded-full p-2 transition-colors"
                aria-label="Twitter"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9-1 9-5.6-1.7.5-3.4.5-5.1 0 1.5-2 3-3.5 5.1-4a4.5 4.5 0 00-1-8.8" />
                </svg>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-500 hover:bg-orange-600 rounded-full p-2 transition-colors"
                aria-label="Facebook"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 2h-3a6 6 0 00-6 6v3H7v4h2v8h4v-8h3l1-4h-4V8a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-500 hover:bg-orange-600 rounded-full p-2 transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path
                    d="M16.5 7.5A1.5 1.5 0 1115 9a1.5 1.5 0 011.5-1.5z"
                    fill="#1f2937"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    fill="none"
                    stroke="#1f2937"
                    strokeWidth="2"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 mb-6" />
        <div className="text-center text-xs text-gray-400">
          <p>Copyright © 2022. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
