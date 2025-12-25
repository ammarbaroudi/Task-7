"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Props = {
  onOpenLogin?: () => void;
  onOpenSignup?: () => void;
};

export default function Navbar({ onOpenLogin, onOpenSignup }: Props) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/" || pathname === "/home";
    return pathname === path || pathname.startsWith(path);
  };

  const close = () => setOpen(false);

  return (
    <header className="absolute top-0 left-0 w-full z-30 nav-overlay">
      <nav className="max-w-7xl mx-auto px-6 py-4 relative flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/assets/images/logo.png"
            alt="logo"
            className="h-24 w-24 rounded-full object-cover"
          />
        </div>

        <ul className="hidden md:flex items-center gap-6 text-white absolute left-1/2 transform -translate-x-1/2">
          <li>
            <Link
              href="/"
              className={
                isActive("/") ? "pb-1 border-b-2 border-orange-500" : "pb-1"
              }
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={
                isActive("/about")
                  ? "pb-1 border-b-2 border-orange-500"
                  : "pb-1"
              }
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              href="/packages"
              className={
                isActive("/packages")
                  ? "pb-1 border-b-2 border-orange-500"
                  : "pb-1"
              }
            >
              Tour Packages
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className={
                isActive("/contact")
                  ? "pb-1 border-b-2 border-orange-500"
                  : "pb-1"
              }
            >
              Contact Us
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <button
            onClick={() => onOpenLogin?.()}
            className="text-white hidden md:block cursor-pointer"
          >
            Login
          </button>

          <button
            onClick={() => onOpenSignup?.()}
            className="bg-orange-500 text-white px-5 py-2 rounded-full text-sm cursor-pointer hidden md:inline-block"
          >
            Sign Up
          </button>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((s) => !s)}
            className="md:hidden p-2 rounded-md bg-white/10 text-white cursor-pointer"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="absolute top-full left-0 right-0 bg-gray-900/95 text-white md:hidden">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <ul className="flex flex-col gap-3">
                <li>
                  <Link
                    href="/"
                    onClick={close}
                    className={
                      isActive("/")
                        ? "block pb-1 border-b-2 border-orange-500"
                        : "block pb-1"
                    }
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    onClick={close}
                    className={
                      isActive("/about")
                        ? "block pb-1 border-b-2 border-orange-500"
                        : "block pb-1"
                    }
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/packages"
                    onClick={close}
                    className={
                      isActive("/packages")
                        ? "block pb-1 border-b-2 border-orange-500"
                        : "block pb-1"
                    }
                  >
                    Tour Packages
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    onClick={close}
                    className={
                      isActive("/contact")
                        ? "block pb-1 border-b-2 border-orange-500"
                        : "block pb-1"
                    }
                  >
                    Contact Us
                  </Link>
                </li>
                <li className="pt-2">
                  <button
                    onClick={() => {
                      onOpenLogin?.();
                      close();
                    }}
                    className="w-full text-left"
                  >
                    Login
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      onOpenSignup?.();
                      close();
                    }}
                    className="w-full bg-orange-500 text-white px-4 py-2 rounded-full mt-2"
                  >
                    Sign Up
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
