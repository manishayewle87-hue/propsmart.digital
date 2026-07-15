import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, projectType, requirements } = body;

    // Basic validation
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required fields." },
        { status: 400 }
      );
    }

    // In a real application, you would integrate with a CRM (e.g., Salesforce, HubSpot)
    // or send an email via SendGrid/Resend here.
    
    // Simulating a network delay for the CRM API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("New Mandate Lead Received:", {
      name,
      email,
      phone,
      projectType,
      requirements,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(
      { message: "Your mandate request has been received. Our leadership team will contact you shortly." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your request." },
      { status: 500 }
    );
  }
}
