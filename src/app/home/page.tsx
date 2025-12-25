import HeroSection from "@/components/home/HeroSection";
import PopularDestinations from "@/components/home/PopularDestinations";
import CompanyInfo from "@/components/home/CompanyInfo";
import SpecialOffers from "@/components/home/SpecialOffers";
import Services from "@/components/home/Services";
import PopularPackages from "@/components/home/PopularPackages";
import BookingSection from "@/components/home/BookingSection";
import HappyCustomers from "@/components/home/HappyCustomers";

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <PopularDestinations />

      <CompanyInfo />

      <SpecialOffers />

      <Services />
      
      <BookingSection />
      <PopularPackages />
      <HappyCustomers />
    </main>
  );
}
