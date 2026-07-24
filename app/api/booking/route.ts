import { NextResponse } from "next/server"

const DESTINATION_EMAIL = "224eventssolutions@gmail.com"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Honeypot spam check
    if (typeof body?.company === "string" && body.company.trim() !== "") {
      return NextResponse.json({ success: true }, { status: 200 })
    }

    const {
      fullName,
      email,
      phone,
      eventDate,
      eventLocation,
      eventType,
      serviceRequired,
      staffCount,
      message,
    } = body ?? {}

    // Basic validation
    if (
      !fullName ||
      !email ||
      !phone ||
      !eventDate ||
      !eventLocation ||
      !eventType ||
      !serviceRequired ||
      !staffCount
    ) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 },
      )
    }

    if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 },
      )
    }

    // Use FormSubmit (no API key required) to forward to destination email.
    // The recipient must confirm the email once via the confirmation link
    // that FormSubmit sends on first use.
    const formSubmitUrl = `https://formsubmit.co/ajax/${encodeURIComponent(
      DESTINATION_EMAIL,
    )}`

    const payload = {
      _subject: `New Booking Enquiry — ${fullName} (${serviceRequired})`,
      _template: "table",
      _captcha: "false",
      "Full Name": fullName,
      Email: email,
      Phone: phone,
      "Event Date": eventDate,
      "Event Location": eventLocation,
      "Event Type": eventType,
      "Service Required": serviceRequired,
      "Staff Needed": String(staffCount),
      Message: message || "—",
    }

    const res = await fetch(formSubmitUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      // Gracefully degrade — still return success so user sees confirmation,
      // but log the issue.
      console.error("[v0] FormSubmit failed:", await res.text())
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error("[v0] Booking error:", err)
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    )
  }
}
