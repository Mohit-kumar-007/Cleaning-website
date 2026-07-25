import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LocationBar from "@/components/LocationBar";
import ServiceRow from "@/components/ServiceRow";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Areas from "@/components/Areas";
import PartnerCTA from "@/components/PartnerCTA";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { BookingProvider } from "@/components/BookingContext";
import LoadingIntroClient from "@/components/LoadingIntroClient";
import { services, mostBookedIds, categories } from "@/lib/data";

export default function Home() {
  const mostBooked = mostBookedIds
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  return (
    <BookingProvider>
      <LoadingIntroClient />
      <Navbar />
      <main>
        <Hero />
        <LocationBar />

        <section id="services" className="mx-auto max-w-6xl space-y-16 px-6 py-20">
          <ServiceRow
            title="Most booked this week"
            subtitle="What Jaipur is booking right now"
            items={mostBooked}
          />

          {categories.map((cat) => {
            const items = services.filter((s) => s.categorySlug === cat.slug);
            if (items.length === 0) return null;
            return (
              <ServiceRow key={cat.slug} title={cat.label} items={items} />
            );
          })}
        </section>

        <HowItWorks />
        <Stats />
        <Testimonials />
        <Areas />
        <PartnerCTA />
        <FinalCTA />
      </main>
      <Footer />
    </BookingProvider>
  );
}
