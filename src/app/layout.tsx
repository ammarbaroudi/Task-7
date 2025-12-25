"use client";

import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useState } from "react";
import SignUpForm from "@/components/auth/SignUpForm";
import LoginForm from "@/components/auth/LoginForm";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleSwitchToSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  const handleSwitchToLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar
          onOpenLogin={() => setShowLogin(true)}
          onOpenSignup={() => setShowSignup(true)}
        />

        {children}

        {showSignup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            <SignUpForm
              onClose={() => setShowSignup(false)}
              onSwitchToLogin={handleSwitchToLogin}
            />
          </div>
        )}

        {showLogin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            <LoginForm
              onClose={() => setShowLogin(false)}
              onSwitchToSignup={handleSwitchToSignup}
            />
          </div>
        )}

        <Footer />
      </body>
    </html>
  );
}
