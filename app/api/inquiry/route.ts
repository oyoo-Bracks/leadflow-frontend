
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const webhookUrl = process.env.LEADFLOW_INTAKE_WEBHOOK_URL_CLOUD;

    if (!webhookUrl) {
      return NextResponse.json(
        { message: "Webhook configuration is missing." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const { name, email, company, service, budget, inquiry } = body;

    const numericBudget = Number(budget);

    if (!name || !email || !service || !inquiry || !budget) {
      return NextResponse.json(
        { message: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(numericBudget) || numericBudget <= 0) {
      return NextResponse.json(
        { message: "Please provide a valid budget amount." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        company,
        service,
        budget: numericBudget,
        inquiry,
      }),
      cache: "no-store",
    });

    if (!n8nResponse.ok) {
      throw new Error("The n8n webhook rejected the request.");
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted successfully!",
    });
  } catch (error) {
    console.error("Inquiry submission error:", error);

    return NextResponse.json(
      { message: "Unable to submit your inquiry. Please try again." },
      { status: 500 }
    );
  }
}
