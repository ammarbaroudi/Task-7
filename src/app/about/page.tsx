import AboutIntro from "@/components/about/AboutIntro";
import AboutCompany from "@/components/about/AboutCompany";
import AboutFeatures from "@/components/about/AboutFeatures";
import HappyCustomers from "@/components/home/HappyCustomers";

export default function AboutPage() {
  return (
    <main className="w-full">
      <AboutIntro />
      <AboutCompany />
      <AboutFeatures />
      <HappyCustomers />
    </main>
  );
}
