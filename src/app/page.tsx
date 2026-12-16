"use client";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import {
  VoucherPromoModal,
  VoucherPromoSection,
} from "@/components/VoucherPromoExperience";
import VideoSection from "@/components/VideoSection";
import Features from "@/components/Features";
import ProgramsSection from "@/components/ProgramsSection";
import BookSection from "@/components/BookSection";
import FacilitiesShowcase from "@/components/FacilitiesShowcase";
// import FacultySection from "@/components/FacultySection";
import CTA from "@/components/CTA";

// Dynamic imports for heavy components
const Gallery = dynamic(() => import("@/components/Gallery"), {
  loading: () => (
    <div className="h-96 animate-pulse bg-[#d5d4ca]/30 rounded-2xl m-6 sm:m-8" />
  ),
  ssr: false,
});

const LocationMap = dynamic(() => import("@/components/LocationMap"), {
  loading: () => (
    <div className="h-96 animate-pulse bg-[#d5d4ca]/30 rounded-2xl m-6 sm:m-8" />
  ),
  ssr: false,
});

const Testimonials = dynamic(() => import("@/components/Testimonials"), {
  loading: () => (
    <div className="h-64 animate-pulse bg-[#d5d4ca]/30 rounded-2xl m-6 sm:m-8" />
  ),
  ssr: false,
});

export default function Home() {
  return (
    <main id="main-content">
      <VoucherPromoModal />
      <Hero />
      <VoucherPromoSection />
      <VideoSection />
      <FacilitiesShowcase />
      <ProgramsSection />
      <BookSection />
      <Features />
      {/* <FacultySection /> */}
      <Testimonials />
      <Gallery />
      <CTA />
      <LocationMap />
    </main>
  );
}
