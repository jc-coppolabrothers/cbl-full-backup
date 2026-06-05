"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { ElegantButton } from "@/components/common/ElegantButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CONTACT_INFO } from "@/lib/constants";

/**
 * CONTACT PAGE
 * Beautiful, spacious, low-pressure form.
 * 
 * CURRENT: Form submits to console + shows success toast.
 * 
 * FUTURE SUPABASE INTEGRATION:
 * - Replace the onSubmit handler with a call to /api/contact
 * - The API route will insert into Supabase `leads` table
 * - Then trigger transactional email via Resend / Postmark
 * - See: app/api/contact/route.ts (stubbed with detailed comments)
 */

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  division: z.enum(["legacy", "construction", "ultra-luxury", "general"]),
  message: z.string().min(20, "Please tell us a little more about your project"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { division: "general" },
  });

  const onSubmit = async (data: ContactForm) => {
    // =====================================================
    // FUTURE SUPABASE + EMAIL HANDLING (see comments below)
    // =====================================================
    console.log("Contact form submission:", data);

    // Simulate network delay for realistic UX
    await new Promise((r) => setTimeout(r, 850));

    toast.success("Thank you. We will be in touch within 24 hours.", {
      description: "A member of our team will contact you personally.",
      duration: 6000,
    });

    reset();
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="grid lg:grid-cols-5 gap-x-16">
        {/* Left: Intro + Details */}
        <div className="lg:col-span-2">
          <SectionHeading 
            eyebrow="Begin the Conversation" 
            title={
              <>
                We are selective.<br />
                We are discreet.
              </>
            }
          />

          <div className="mt-9 space-y-8 text-sm">
            <div>
              <div className="font-medium tracking-widest text-xs mb-1 text-[var(--cb-gold)]">STUDIO</div>
              <div>{CONTACT_INFO.address}</div>
              <div className="text-[var(--cb-text-muted)]">{CONTACT_INFO.hours}</div>
            </div>
            <div>
              <a href={`mailto:${CONTACT_INFO.email}`} className="block hover:text-[var(--cb-gold)]">{CONTACT_INFO.email}</a>
              <a href={`tel:${CONTACT_INFO.phone}`} className="block text-[var(--cb-text-muted)] hover:text-[var(--cb-gold)]">{CONTACT_INFO.phone}</a>
            </div>
          </div>

          <p className="mt-10 text-xs text-[var(--cb-text-muted)] max-w-[28ch]">
            All inquiries are reviewed personally by a principal. 
            We typically respond within one business day.
          </p>
        </div>

        {/* Form */}
        <div className="lg:col-span-3 mt-12 lg:mt-0">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <input {...register("name")} placeholder="Your Name" className="luxury-input" />
                {errors.name && <p className="text-xs text-[var(--cb-red)] mt-1.5">{errors.name.message}</p>}
              </div>
              <div>
                <input {...register("email")} type="email" placeholder="Email Address" className="luxury-input" />
                {errors.email && <p className="text-xs text-[var(--cb-red)] mt-1.5">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input {...register("phone")} placeholder="Phone Number (optional)" className="luxury-input" />
              <select {...register("division")} className="luxury-input">
                <option value="general">General Inquiry</option>
                <option value="owners">Owner's Representation</option>
                <option value="construction">Construction Management</option>
                <option value="ultra-luxury">Ultra-Luxury Development</option>
              </select>
            </div>

            <div>
              <textarea 
                {...register("message")} 
                placeholder="Tell us about your project, timeline, or situation..." 
                className="luxury-input luxury-textarea" 
              />
              {errors.message && <p className="text-xs text-[var(--cb-red)] mt-1.5">{errors.message.message}</p>}
            </div>

            <div className="pt-4">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-luxury w-full sm:w-auto disabled:opacity-70"
              >
                {isSubmitting ? "SENDING YOUR MESSAGE..." : "SEND CONFIDENTIAL INQUIRY"}
              </button>
              <p className="text-[10px] text-[var(--cb-text-muted)] mt-4 tracking-widest">YOUR INFORMATION IS HELD IN THE STRICTEST CONFIDENCE.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
