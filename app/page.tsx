import CustomCursor from "@/components/CustomCursor";
import GrainOverlay from "@/components/GrainOverlay";
import ScrollyTellingContainer from "@/components/ScrollyTellingContainer";
import MenuSection from "@/components/MenuSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ReservationSection from "@/components/ReservationSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian selection:bg-gold selection:text-obsidian">
      <CustomCursor />
      <GrainOverlay />
      <ScrollyTellingContainer />
      <div className="relative z-10 bg-obsidian">
        <MenuSection />
        <TestimonialsSection />
        <ReservationSection />
        <Footer />
      </div>
    </main>
  );
}
