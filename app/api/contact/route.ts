import { NextRequest, NextResponse } from "next/server";

/**
 * CONTACT FORM API ROUTE — STUBBED FOR FUTURE SUPABASE INTEGRATION
 * 
 * CURRENT BEHAVIOR:
 * The contact form on /contact posts here (when wired). Currently the client shows success
 * immediately via toast for prototype purposes.
 * 
 * =====================================================
 * FUTURE SUPABASE + EMAIL IMPLEMENTATION (DO NOT DELETE THESE COMMENTS)
 * =====================================================
 *
 * 1. Install Supabase packages when ready:
 *    npm install @supabase/supabase-js
 *
 * 2. Create Supabase client (lib/supabase/server.ts):
 *    import { createClient } from '@supabase/supabase-js'
 *    export const supabase = createClient(
 *      process.env.NEXT_PUBLIC_SUPABASE_URL!,
 *      process.env.SUPABASE_SERVICE_ROLE_KEY!   // server only
 *    )
 *
 * 3. Expected table (create via Supabase dashboard or migration):
 *    create table leads (
 *      id uuid primary key default gen_random_uuid(),
 *      created_at timestamptz default now(),
 *      name text not null,
 *      email text not null,
 *      phone text,
 *      division text,
 *      message text,
 *      source text default 'website',
 *      status text default 'new'
 *    );
 *
 * 4. In this route (after validation):
 *    - Insert row into `leads`
 *    - Send transactional email (Resend recommended):
 *        - Beautiful branded template to info@coppolabrothersllc.com
 *        - Auto-reply to the prospect
 *
 * 5. Add environment variables (see .env.example)
 *
 * 6. Security: Rate limiting (Vercel Edge Config or Upstash) + basic honeypot.
 */

const isProduction = process.env.NODE_ENV === "production";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Basic validation (Zod lives on the client for now)
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // ============================================================
    // TODO: SUPABASE INSERT + EMAIL TRIGGER
    // ============================================================
    // const { data, error } = await supabase.from("leads").insert({
    //   name: body.name,
    //   email: body.email,
    //   phone: body.phone,
    //   division: body.division,
    //   message: body.message,
    //   source: "website-contact",
    // });
    //
    // if (error) throw error;
    //
    // // Send emails via Resend
    // await resend.emails.send({ ... })

    console.log("[CONTACT API] Received lead (prototype mode):", {
      name: body.name,
      email: body.email,
      division: body.division,
    });

    // In production we would return proper success only after DB + email
    return NextResponse.json({ 
      success: true, 
      message: "Inquiry received. We will contact you shortly." 
    });

  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ 
      error: "Something went wrong. Please email info@coppolabrothersllc.com directly." 
    }, { status: 500 });
  }
}
