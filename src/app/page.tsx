"use client";

import LoadingScreen from "@/components/landing/LoadingScreen";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import JourneySection from "@/components/landing/JourneySection";
import StudentsSection from "@/components/landing/StudentsSection";
import ClubsSection from "@/components/landing/ClubsSection";
import ProjectsSection from "@/components/landing/ProjectsSection";
import CareerSection from "@/components/landing/CareerSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#060612] overflow-x-hidden">
      <LoadingScreen />
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <JourneySection />
      <StudentsSection />
      <ClubsSection />
      <ProjectsSection />
      <CareerSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
