import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import Integrations from "@/components/Integrations";
import Pricing from "@/components/Pricing";
import ROIStats from "@/components/ROIStats";
import Testimonials from "@/components/Testimonials";
import DemoForm from "@/components/DemoForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <Integrations />
      <ROIStats />
      <Pricing />
      <Testimonials />
      <DemoForm />
      <Footer />
    </main>
  );
}
