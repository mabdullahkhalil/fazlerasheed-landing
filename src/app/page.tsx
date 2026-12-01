import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServiceCards from "@/components/ServiceCards";
import Features from "@/components/Features";
import ClientLogos from "@/components/ClientLogos";
import Partnership from "@/components/Partnership";
import TyresHighlight from "@/components/TyresHighlight";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: { absolute: "Battery Operated Forklifts & MHE in Pakistan | Fazlerasheed" },
  description:
    "Sale and rental of imported battery operated forklifts, reach trucks and MHE in Pakistan, plus batteries, tyres, spare parts and service. 200+ machine fleet.",
  alternates: { canonical: "https://fazlerasheed.com" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServiceCards />
      <TyresHighlight />
      <Partnership />
      
      <Features />
      <ClientLogos />
      <CTASection />
    </>
  );
}
