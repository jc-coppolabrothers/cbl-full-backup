"use client";

import React, { useState } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";

interface Project {
  id: number;
  title: string;
  image: string;
  description: string;
  organization?: string;
}

interface Award {
  id: number;
  title: string;
  image: string;
  organization: string;
  description: string;
  subtitle?: string;
}

interface CertOrPartner {
  id: number;
  title: string;
  image: string;
  description?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "2023 Award of Excellence – Best Historic Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/AOE_2023_Winner_Color-1.jpg",
    description: "We just completed a kitchen renovation on a Dutch late 18th Century house in New Jersey. With the help of Ken Fox of Fox Architecture Design, he designed steel beams to reinforce the structure of the house. Aside from providing the support, they added an attractive design aspect in this old home. Here are some of the things we also did to update and bring this kitchen to life: • Floors were sanded and refinished with provincial stain with a satin finish. • Beams were exposed, sanded down and stained with Zar, oil leather stain, finished with matte clear coat. Steel beams were installed for support. • Part of the exterior wall is now exposed adding character to the area. • La Courne 43” wide French door oven in Provence Blue was installed. The oven brings in some color and is one of the key features of the kitchen. • The extra-large cast iron farm sink, by Kohler, has exposed front legs and plumbing with polished nickel finish to match the Fawcett reflecting the humble beginnings of the home. • The blue and white tile installed was hand painted and imported from a 400 year old Dutch company.",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
  },
  {
    id: 2,
    title: "2022 Award of Excellence – Best Historic Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/AOE-2022-Award-Metro-1.png",
    description: "Coppola Brothers LLC, holds a certificate for historic renovations through the NJ Public Works Contractor program enabling them to bid on a project at the famous Red Mill Museum Village. The Red Mill was built in 1810 and used for wool processing, grinding feed, flour and stone plaster and later added an adjacent quarry to the property. In 1860, a two-family tenant house was added to the property to house quarry workers. The challenge was to renovate this 162 year-old historic structure back to its original specifications. This project was under scrutiny by the Executive Director of the Red Mill Paul Muir (also the mayor of a neighboring town). Muir states “This home preserves the stories of those who have been lost to time, the homes of the well known and wealthy still exist, this house is a rare opportunity to share the home and story of the workers who sustained the region for many years.” Also supervising were the the Red Mill board of directors, the Red Mill’s Curator of Collections Elizabeth Cole, town construction and code officials, historic architect, Michael Margulies of Eclectic Architecture and Planner Haley McAlpine from the New Jersey Historic Trust who funded the project through a capital grant. Coppola Brothers recently received the Award of Excellence from Metropolitan Builders and Contractors Association of New Jersey for “Best Historical Renovation” for this project!",
    organization: "Metropolitan Builders and Contractors Association of New Jersey",
  },
  {
    id: 3,
    title: "2022 Award of Excellence – Best Commercial Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/AOE-2022-Award-Metro-1.png",
    description: "Coppola Brothers LLC, recently won Metropolitan Builders and Contractors Association of New Jersey’s (Metro) Award of Excellence for the “Best Commercial Renovation” for its project at Quantum Wellness in Bedminster, New Jersey. Quantum Wellness is owned by Ken Kaplan, his center helps individuals to relax their mind and body through different experiences such as flotation therapy, Reiki healing, acupressure, massage & reflexology therapy, Vinyasa Yoga, Infared sauna and Cryo therapy and Workshops designed to offer practical lasting solutions to business and personal issues. Coppola Brothers was called to complete this project as a result of a contractor who failed to meet quality standards and retain budget control. As a bonded and bank validated builder, Coppola Brothers was able to facilitate a revised construction loan and coordinate new as-built architectural plans. After months of cleaning up from the prior contractor, Coppola Brothers met with an additional challenge after owner, Ken Kaplan, fired the original architect. Coppola Brothers brought in Kenneth Fox of Fox Architectural Design to bring the job across the finish line. Our construction work speaks for itself, however, the company is proud of the personal friendships that were made with the owner, the owner’s staff and all involved from Coppola Brothers.",
    organization: "Metropolitan Builders and Contractors Association of New Jersey",
  },
  {
    id: 4,
    title: "2021 Awards Of Excellence – Best Accessory Building Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/unnamed-1.jpg",
    description: "Metropolitan Builders and Contractors Association The Nath Barbeque Niche was designed to allow the homeowner to use his coveted charcoal barbeque in style. This was a surprise gift from wife to husband, and all was assembled on site within 4 hours! Because he enjoys barbequing year-round, the niche was built to function in all weather. The customers are art collectors of the highest quality and wanted to make a statement with this grill station. This piece of art was crafted with only the finest materials and finishes. Coppola Brothers, LLC implemented a creative design including: • A covered space with a unique roof opening to allow smoke to escape but not allow “weather” to get in. • A stainless steel insulated cooler to keep the champagne chilled. • A custom cabinet to store BBQ tools and allow easy access while cooking. • A level 4 marble countertop for food preparation and serving. The homeowners now have an entertainment space that functions as an outdoor barbeque kitchen, and they are extremely pleased with the results. The unveiling was TV-show worthy as the homeowner was genuinely surprised and equally delighted with his surprise birthday present.",
    organization: "Metropolitan Builders and Contractors Association",
  },
  {
    id: 5,
    title: "2020 Gold Prism Award – Overall Renovation $125K – $325K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/PRISM_Gold_Winner-01.jpg",
    description: "Gold Coast Builders Association – Florida The homeowners, the Nordstrom’s, residing in West Palm Beach, requested an open floor plan for a kitchen that combined elegance with functionality, and a barrier-free environment. The ideal new space had to combine a kitchen, laundry, dining room and casual eating area to encompass the breath-taking views of the surrounding area. The master bath would need to feature a barrier-free shower and custom cabinetry to match the owner’s couture taste. The kitchen construction craftsmanship chosen was traditional, with maple cabinetry, level-floor granite and stainless steel appliances. Special features in this project were a hidden laundry room, couture cabinetry, hand-made tile and a barrier free shower in the bathroom. A portion of the project in the kitchen, required removing a bearing wall that supported the original construction and a previous renovation proved to be a unique challenge. Coppola Brothers created temporary supports to remove an existing wall and inserting new steel beams. The end result transformed the central part of the house from a fractured, impractical, three separate-room setting into one functional, barrier-free, exquisite open-air living space.",
    organization: "Gold Coast Builders Association – Florida",
  },
  {
    id: 6,
    title: "2020 Silver Prism Award – Dream Kitchen $125K – $325K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/PRISM_Silver_Winner-01-e1599061363705-567x1024.jpg",
    description: "Gold Coast Builders Association – Florida. A dream kitchen renovation completed with exceptional attention to detail, combining functionality and high-end finishes for the homeowners in Florida.",
    organization: "Gold Coast Builders Association – Florida",
  },
  {
    id: 7,
    title: "2020 Awards of Excellence – Best Deck or Patio",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/unnamed-2-797x1024.jpg",
    description: "Award of Excellence for best deck or patio renovation, showcasing outdoor living space transformation with premium materials and craftsmanship.",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
  },
  {
    id: 8,
    title: "2020 Award of Excellence – Best Commercial Renovation $500K – $1M",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/unnamed-2-797x1024.jpg",
    description: "Metropolitan Builders and Contractors Association of New Jersey Award of Excellence for best commercial renovation in the $500K - $1M category.",
    organization: "Metropolitan Builders and Contractors Association of New Jersey",
  },
  {
    id: 9,
    title: "2019 Awards of Excellence – Best Remodeled Kitchen Over $150K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/AOE_2019_Year_Winner_Color.jpg",
    description: "Award of Excellence for best remodeled kitchen over $150,000, highlighting superior kitchen transformation work.",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
  },
  {
    id: 10,
    title: "2018 Awards of Excellence – Best Design & Function of Specialty Room",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/WinnerLogo-AOE_2018_Winner_Color-797x1024.png",
    description: "Award of Excellence for best design and function of a specialty room, demonstrating innovative and practical space solutions.",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
  },
  {
    id: 11,
    title: "2017 Awards of Excellence – Best Residential Addition/Alteration $150K – $250K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2020/02/2017-award.jpg",
    description: "The highlight of the job was creating custom plaster molds to recreate and copy existing plaster work throughout the house. This tedious work restored the house with exceptional attention to historic detail.",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
  },
  {
    id: 12,
    title: "2017 Awards of Excellence – Residential Addition or Renovation $500K – $750K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/2017-award.jpg",
    description: "Award of Excellence for residential addition or renovation in the $500,000 - $750,000 range, showcasing large scale high quality work.",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
  },
  {
    id: 13,
    title: "2016 Awards of Excellence – Residential Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/2016-Award.jpg",
    description: "Award of Excellence for residential renovation, representing early recognition of the firm's commitment to quality craftsmanship.",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
  },
];

const awards: Award[] = [
  {
    id: 1,
    title: "2026 Founders Award",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/metro-builders-logo.jpg",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Founders Award from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 2,
    title: "2025 Gold Prism Award",
    subtitle: "Overall Renovation $1,000,000+",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/PRISM_Gold_Winner-01.jpg",
    organization: "Gold Coast Builders Association of Florida",
    description: "Gold Prism Award for Overall Renovation $1,000,000+ from the Gold Coast Builders Association of Florida.",
  },
  {
    id: 3,
    title: "2024 Eagle Award",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/New-FHBA-Logo-Final-1.1.png",
    organization: "Florida Home Builders Association",
    description: "Eagle Award from the Florida Home Builders Association.",
  },
  {
    id: 4,
    title: "2023 Remodeler of the Year",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/New-FHBA-Logo-Final-1.1.png",
    organization: "Florida Home Builders Association",
    description: "Remodeler of the Year award from the Florida Home Builders Association.",
  },
  {
    id: 5,
    title: "2023 Award of Excellence",
    subtitle: "Best Historic Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/AOE-2022-Award-Metro-1.png",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Award of Excellence for Best Historic Renovation from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 6,
    title: "2022 Builder of the Year",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/metro-builders-logo.jpg",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Builder of the Year award from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 7,
    title: "2022 Award of Excellence",
    subtitle: "Best Historic Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/AOE-2022-Award-Metro-1.png",
    organization: "Metropolitan Builders and Contractors Association of New Jersey",
    description: "Award of Excellence for Best Historic Renovation from the Metropolitan Builders and Contractors Association of New Jersey.",
  },
  {
    id: 8,
    title: "2022 Award of Excellence",
    subtitle: "Best Commercial Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/AOE-2022-Award-Metro-1.png",
    organization: "Metropolitan Builders and Contractors Association of New Jersey",
    description: "Award of Excellence for Best Commercial Renovation from the Metropolitan Builders and Contractors Association of New Jersey.",
  },
  {
    id: 9,
    title: "2021 Spirit Award",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/2017-GCBA-logo-final-REDUCED-SIZE-Copy.jpg",
    organization: "Gold Coast Builders Association of Florida",
    description: "Spirit Award from the Gold Coast Builders Association of Florida.",
  },
  {
    id: 10,
    title: "2021 Silver Prism Award",
    subtitle: "Project Manager of the Year",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/PRISM_Silver_Winner-01-e1599061363705-567x1024.jpg",
    organization: "Gold Coast Builders Association of Florida",
    description: "Silver Prism Award for Project Manager of the Year from the Gold Coast Builders Association of Florida.",
  },
  {
    id: 11,
    title: "2021 Awards Of Excellence",
    subtitle: "Best Accessory Building Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/unnamed-1.jpg",
    organization: "Metropolitan Builders and Contractors Association",
    description: "Award of Excellence for Best Accessory Building Renovation from the Metropolitan Builders and Contractors Association.",
  },
  {
    id: 12,
    title: "2020 Gold Prism Award",
    subtitle: "Overall Renovation $125K – $325K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/PRISM_Gold_Winner-01.jpg",
    organization: "Gold Coast Builders Association of Florida",
    description: "Gold Prism Award for Overall Renovation $125K – $325K from the Gold Coast Builders Association of Florida.",
  },
  {
    id: 13,
    title: "2020 Silver Prism Award",
    subtitle: "Dream Kitchen $125K – $325K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/PRISM_Silver_Winner-01-e1599061363705-567x1024.jpg",
    organization: "Gold Coast Builders Association of Florida",
    description: "Silver Prism Award for Dream Kitchen $125K – $325K from the Gold Coast Builders Association of Florida.",
  },
  {
    id: 14,
    title: "2020 Outstanding Industry Contribution",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/metro-builders-logo.jpg",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Outstanding Industry Contribution award from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 15,
    title: "2020 Awards of Excellence",
    subtitle: "Best Deck or Patio",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/unnamed-2-797x1024.jpg",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Award of Excellence for Best Deck or Patio from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 16,
    title: "2020 Award of Excellence",
    subtitle: "Best Commercial Renovation $500K – $1M",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/unnamed-2-797x1024.jpg",
    organization: "Metropolitan Builders and Contractors Association of New Jersey",
    description: "Award of Excellence for Best Commercial Renovation $500K – $1M from the Metropolitan Builders and Contractors Association of New Jersey.",
  },
  {
    id: 17,
    title: "2019 Awards of Excellence",
    subtitle: "Best Remodeled Kitchen Over $150K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/AOE_2019_Year_Winner_Color.jpg",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Award of Excellence for Best Remodeled Kitchen Over $150K from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 18,
    title: "2018 Remodeler of the Year",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/WinnerLogo-AOE_2018_Winner_Color-797x1024.png",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Remodeler of the Year award from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 19,
    title: "2018 Awards of Excellence",
    subtitle: "Best Design & Function of Specialty Room",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/2017-award.jpg",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Award of Excellence for Best Design & Function of Specialty Room from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 20,
    title: "2017 Awards of Excellence",
    subtitle: "Best Residential Addition/Alteration $150K – $250K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/2017-award.jpg",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Award of Excellence for Best Residential Addition/Alteration $150K – $250K from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 21,
    title: "2017 Awards of Excellence",
    subtitle: "Best Residential Addition or Renovation $500K – $750K",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/2017-award.jpg",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Award of Excellence for Best Residential Addition or Renovation $500K – $750K from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
  {
    id: 22,
    title: "2016 Awards of Excellence",
    subtitle: "Best Historic Residential Renovation",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/2016-Award.jpg",
    organization: "Metropolitan Builders & Contractors Association of New Jersey",
    description: "Award of Excellence for Best Historic Residential Renovation from the Metropolitan Builders & Contractors Association of New Jersey.",
  },
];

const certifications: CertOrPartner[] = [
  {
    id: 1,
    title: "Official Contractor of Florida",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/dbpr.jpg",
    description: "Licensed and certified as an official contractor in the State of Florida.",
  },
  {
    id: 2,
    title: "New Jersey Consumer Affairs",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/NJ-DCA.jpg",
    description: "Registered Home Improvement Contractor with the New Jersey Division of Consumer Affairs.",
  },
  {
    id: 3,
    title: "North Carolina License",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/NCLBGC_seal.png",
    description: "Fully licensed General Contractor in the State of North Carolina.",
  },
  {
    id: 5,
    title: "Florida Certified Master Builder",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/fcmb_-_builder_cert_logo.png",
    description: "Florida Certified Master Builder, recognizing the highest standards of professionalism and expertise.",
  },
];

const partnerships: CertOrPartner[] = [
  {
    id: 1,
    title: "National Association of Home Builders",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/NAHB-logo-edit.png",
    description: "Member of the National Association of Home Builders (NAHB).",
  },
  {
    id: 2,
    title: "Florida Home Builders Association",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/New-FHBA-Logo-Final-1.1.png",
    description: "Member of the Florida Home Builders Association (FHBA).",
  },
  {
    id: 3,
    title: "New Jersey Builders Association",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/NJBA-NEW-colorlogo-2016.jpg.jpg",
    description: "Member of the New Jersey Builders Association (NJBA).",
  },
  {
    id: 4,
    title: "GCBA – Members Working With Members",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/2017-GCBA-logo-final-REDUCED-SIZE-Copy.jpg",
    description: "Member of the Gold Coast Builders Association (GCBA) in Florida.",
  },
  {
    id: 5,
    title: "Metropolitan Builders & Contractors Association of New Jersey",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/metro-builders-logo.jpg",
    description: "Member of the Metropolitan Builders & Contractors Association of New Jersey (Metro).",
  },
  {
    id: 6,
    title: "NAHB Professional Women in Building",
    image: "https://coppolabrothersllc.com/wp-content/uploads/2024/08/NAHB-PWB-Logo.png",
    description: "Affiliate of the NAHB Professional Women in Building Council.",
  },
];

export default function OurReputationContent() {
  const [modalItem, setModalItem] = useState<any>(null);
  const [modalType, setModalType] = useState<"project" | "award" | "cert" | "partner" | null>(null);

  const openModal = (item: any, type: "project" | "award" | "cert" | "partner") => {
    setModalItem(item);
    setModalType(type);
  };

  const closeModal = () => {
    setModalItem(null);
    setModalType(null);
  };

  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8 mt-16">
        <div className="text-center mb-12">
          <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-3">A RECORD OF EXCELLENCE</div>
          <h1 className="text-6xl tracking-[-2.5px]">Our Reputation is the standard</h1>
        </div>
      </div>

      {/* Our Awards */}
      <div className="border-t border-[#EDE8E0] py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-3 text-center">OUR AWARDS</div>
          <div className="flex flex-wrap justify-center gap-6 mt-12">
            {awards.map((award) => (
              <div
                key={award.id}
                onClick={() => openModal(award, "award")}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-[#EDE8E0] bg-white transition-all hover:border-[var(--cb-gold)] hover:shadow-lg w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F5F2ED]">
                  <img
                    src={award.image}
                    alt={award.title}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 text-center">
                  <div className="font-serif text-xl tracking-tight text-balance mb-1">{award.title}</div>
                  {award.subtitle && (
                    <div className="text-sm tracking-tight text-balance mb-1">{award.subtitle}</div>
                  )}
                  <div className="text-sm text-[var(--cb-gold)] tracking-[1px]">{award.organization}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Our Certifications */}
      <div className="border-t border-[#EDE8E0] py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-3 text-center">Our Certifications</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {certifications.map((cert, index) => (
              <div
                key={cert.id}
                onClick={() => openModal(cert, "cert")}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-[#EDE8E0] bg-white transition-all hover:border-[var(--cb-gold)] hover:shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F5F2ED]">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[var(--cb-text-muted)]">Certification</div>
                  )}
                </div>
                <div className="p-5 text-center">
                  <div className="font-serif text-xl tracking-tight text-balance">{cert.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 4: Our Partnerships */}
      <div className="border-t border-[#EDE8E0] py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-3 text-center">Our Partnerships</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {partnerships.map((partner) => (
              <div
                key={partner.id}
                onClick={() => openModal(partner, "partner")}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-[#EDE8E0] bg-white transition-all hover:border-[var(--cb-gold)] hover:shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F5F2ED]">
                  {partner.image ? (
                    <img
                      src={partner.image}
                      alt={partner.title}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[var(--cb-text-muted)]">Partnership</div>
                  )}
                </div>
                <div className="p-5 text-center">
                  <div className="font-serif text-xl tracking-tight text-balance">{partner.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal for details */}
      {modalItem && modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={closeModal}>
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
              <div>
                <div className="text-xs tracking-[3px] text-[var(--cb-gold)]">
                  {modalType === "project" && "FEATURED PROJECT"}
                  {modalType === "award" && "AWARD"}
                  {modalType === "cert" && "CERTIFICATION"}
                  {modalType === "partner" && "PARTNERSHIP"}
                </div>
                <h3 className="font-serif text-2xl tracking-tight">{modalItem.title}</h3>
                {modalType === "award" && modalItem.organization && (
                  <p className="text-sm text-[var(--cb-gold)]">{modalItem.organization}</p>
                )}
              </div>
              <button
                onClick={closeModal}
                className="rounded-full p-2 text-2xl leading-none text-[var(--cb-text-muted)] hover:text-[var(--cb-navy)]"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {modalItem.image && (
              <div className="px-6 pt-6">
                <img
                  src={modalItem.image}
                  alt={modalItem.title}
                  className="w-full rounded-xl object-contain"
                />
              </div>
            )}

            <div className="px-6 py-8 text-[var(--cb-text-muted)] leading-relaxed">
              {modalItem.description || "Additional details available upon request."}
            </div>

            <div className="border-t px-6 py-4 text-right">
              <button
                onClick={closeModal}
                className="rounded-full border border-[var(--cb-navy)] px-6 py-2 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
