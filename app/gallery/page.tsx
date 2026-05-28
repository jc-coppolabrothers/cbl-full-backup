import { SectionHeading } from "@/components/common/SectionHeading";
import { Metadata } from "next";

/**
 * GALLERY — Curated project imagery.
 * Filterable by division in future iteration. Currently elegant static grid.
 * All images are placeholders — replace with real Coppola Brothers photography.
 */

export const metadata: Metadata = {
  title: "Gallery | Selected Work",
  description: "A curated selection of Coppola Brothers projects across our three divisions — each executed with the same commitment to understated excellence.",
};

const images = [
  { url: "https://images.unsplash.com/photo-1600585154340-be6161a56b773?q=80&w=1400", caption: "Oceanfront Estate — Palm Beach", cat: "Construction" },
  { url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400", caption: "Mediterranean Revival Restoration", cat: "Historic" },
  { url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1400", caption: "Private Island Villa — Ultra-Luxury Development", cat: "Ultra-Luxury" },
  { url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400", caption: "Complete Waterfront Transformation", cat: "CGW" },
  { url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1400", caption: "Historic Courtyard Residence", cat: "Historic" },
  { url: "https://images.unsplash.com/photo-1501183638710-8438d3a1a83a?q=80&w=1400", caption: "Before: Catastrophic Contractor Failure", cat: "CGW" },
  { url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1400", caption: "Caribbean Branded Residence", cat: "Ultra-Luxury" },
  { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400", caption: "Grand Salon — Private Residence", cat: "Construction" },
];

export default function GalleryPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      <SectionHeading 
        eyebrow="Selected Projects" 
        title="A Portfolio of Quiet Excellence" 
        description="Each image represents a story of transformation, trust, and uncompromising standards."
        align="center"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-12">
        {images.map((img, index) => (
          <div key={index} className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-zinc-900">
            <img 
              src={img.url} 
              alt={img.caption}
              className="gallery-img absolute inset-0 w-full h-full object-cover" 
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent text-white">
              <div className="text-xs tracking-widest text-white/60 mb-1">{img.cat.toUpperCase()}</div>
              <div className="font-medium tracking-tight">{img.caption}</div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-[var(--cb-text-muted)] mt-8 tracking-widest">MORE PROJECTS AVAILABLE UPON PRIVATE REQUEST</p>
    </div>
  );
}
