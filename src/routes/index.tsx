import { createFileRoute } from "@tanstack/react-router";
import {
  Hero,
  TrustBar,
  Stats,
  FeaturedServices,
  WhyChooseUs,
  Testimonials,
  LatestJobs,
  ContactCTA,
} from "../components/home-sections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Stats />
      <FeaturedServices />
      <WhyChooseUs />
      <Testimonials />
      <LatestJobs />
      <ContactCTA />
    </>
  );
}
