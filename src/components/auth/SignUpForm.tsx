"use client";

import { useState } from "react";

export default function SignUpForm({
  onClose,
  onSwitchToLogin,
}: {
  onClose?: () => void;
  onSwitchToLogin?: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative bg-white rounded-3xl px-12 py-9 shadow-lg">
      <div className=" flex justify-between mb-6">
        <div className="flex ">
          <h2 className=" font-bold  text-left text-3xl">Create Account</h2>
        </div>

        <div className="flex items-center text-[#9ca3af]  ">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            onClick={onClose}
            className="m-0 h-5 w-5 "
            aria-label="Close sign up"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              className="m-0"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>
      </div>

      <form className="space-y-5 text-[#9ca3af] w-80">
        <div className="w-full ">
          <label className="block text-sm font-medium mb-1 text-[#9ca3af]">
            Name and Surname
          </label>
          <input
            className="w-full border rounded-md py-2 px-4  text-left "
            placeholder="Enter your name and surname"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Email Address
          </label>
          <input
            className="w-full border rounded-md py-2 px-4 text-left"
            placeholder="Enter your email address"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <div className="relative">
            <input
              className="w-full border rounded-md py-2 px-4 pr-12 text-left"
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              aria-label="Password"
            />

            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.965 9.965 0 012.223-3.503"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3l18 18"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9.88 9.88A3 3 0 0014.12 14.12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2  ">
          <input
            id="terms"
            className="w-4 h-4 cursor-pointer "
            type="checkbox"
          />
          <label
            htmlFor="terms"
            className="text-sm cursor-pointer select-none "
          >
            I agree with the{" "}
            <a href="#" className="text-orange-500">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-orange-500">
              Privacy
            </a>
            .
          </label>
        </div>

        <button className=" transition duration-300 w-full bg-orange-400 text-white py-2  m-0 rounded-3xl cursor-pointer hover:bg-orange-500">
          Sign Up
        </button>

        <div className="flex justify-center items-center my-1">
          <span className="text-gray-500 ">or</span>
        </div>
        <button
          type="button"
          className="w-full border border-gray-300 py-2 rounded-full flex items-center justify-center gap-3 bg-white text-gray-500 cursor-pointer hover:bg-gray-100 transition duration-300"
        >
          <img
            src="/assets/images/googleIcon.png"
            alt="Google Logo"
            className="w-5 h-5"
          />
          <span className="font-medium">Sign Up with Google</span>
        </button>

        <div className="flex justify-center items-center my-1">
          <span className="text-gray-500">Already have an account? </span>
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-orange-400 font-medium hover:underline cursor-pointer"
          >
            Log In
          </button>
        </div>
      </form>
    </div>
  );
}
