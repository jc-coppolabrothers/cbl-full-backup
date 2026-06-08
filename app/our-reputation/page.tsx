import { Metadata } from "next";
import OurReputationContent from "./OurReputationContent";

export const metadata: Metadata = {
  title: "Our Reputation is the standard | Coppola Brothers LLC",
  description: "A record of excellence — featured projects, awards, certifications and partnerships that reflect our commitment to the highest standards.",
};

export default function OurReputationPage() {
  return <OurReputationContent />;
}
