
"use client";

import { useState } from "react";

const services = [
  "Website Development",
  "Workflow Automation",
  "Business Process Improvement",
  "Other",
];

const budgetOptions = [
  { label: "Below $500", value: "300" },
  { label: "$500 – $2,000", value: "1000" },
  { label: "Above $2,000", value: "3000" },
];

type SubmittedInquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: number;
  budgetLabel: string;
  inquiry: string;
};

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [customBudget, setCustomBudget] = useState("");
  const [budgetOption, setBudgetOption] = useState("");
  const [submittedInquiry, setSubmittedInquiry] =
    useState<SubmittedInquiry | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!customBudget && !budgetOption) {
      setFeedback({
        type: "error",
        message: "Please select or enter your estimated budget.",
      });
      return;
    }

    if (
      customBudget &&
      (!Number.isFinite(Number(customBudget)) || Number(customBudget) <= 0)
    ) {
      setFeedback({
        type: "error",
        message: "Please enter a valid budget amount.",
      });
      return;
    }

    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const selectedBudgetOption = budgetOptions.find(
      (option) => option.value === budgetOption
    );

    const budget = customBudget
      ? Number(customBudget)
      : Number(budgetOption);

    const budgetLabel = customBudget
      ? `$${budget.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`
      : selectedBudgetOption?.label || "";

    const inquiryData: SubmittedInquiry = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      company: String(formData.get("company") || "Not provided"),
      service: String(formData.get("service") || ""),
      budget,
      budgetLabel,
      inquiry: String(formData.get("inquiry") || ""),
    };

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inquiryData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Submission failed.");
      }

      setSubmittedInquiry(inquiryData);

      form.reset();
      setCustomBudget("");
      setBudgetOption("");
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F7F7] text-[#172B3A]">
      {/* Navigation */}
      <nav className="border-b border-[#E2E8E8] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-bold tracking-tight">
            Lead<span className="text-[#157A7A]">Flow</span>
            <span className="ml-1 text-[#FA932C]">.</span>
          </a>

          <a
            href="#inquiry"
            className="rounded-lg bg-[#0B4352] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#157A7A]"
          >
            Send an Inquiry
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-5 text-sm font-bold tracking-[0.2em] text-[#157A7A]">
            {`LET'S WORK TOGETHER`}
          </p>

          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Have a project in mind?
            <span className="text-[#157A7A]"> {`Let's talk.`}</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#65747D]">
            {`Tell us a little about your project, your goals, and
            what you need help with. Submit an inquiry and we'll
            get back to you.`}
          </p>

          <a
            href="#inquiry"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#FA932C] px-7 py-3.5 font-semibold text-[#172B3A] transition hover:-translate-y-1 hover:brightness-105"
          >
            Start Your Inquiry →
          </a>

          <div className="mt-12 flex items-center gap-3 text-sm text-[#65747D]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#157A7A]" />
            We look forward to hearing from you.
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative">
          <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-[#FA932C]/15 blur-2xl" />

          <div className="relative rounded-3xl border border-[#DCE7E6] bg-white p-8 shadow-xl shadow-[#0B4352]/5 sm:p-10">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#65747D]">
                  YOUR NEXT PROJECT
                </p>
                <h2 className="mt-2 text-2xl font-bold">
                  Starts with an idea.
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5F2F0] text-2xl text-[#157A7A]">
                ✦
              </div>
            </div>

            <div className="space-y-4">
              {[
                "Share your project details",
                "Tell us what you're looking for",
                "Receive a follow-up",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-xl bg-[#F5F7F7] p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B4352] text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="text-sm font-medium">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl bg-[#E5F2F0] p-5">
              <p className="text-sm font-semibold text-[#0B4352]">
                Every great project starts somewhere.
              </p>
              <p className="mt-1 text-sm text-[#65747D]">
                {`Let's make your next idea happen.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-[#157A7A]">
              GET IN TOUCH
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Tell us about your project.
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-[#65747D]">
              Fill out the form below so we can better understand your inquiry.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-[#E2E8E8] bg-[#FAFBFB] p-6 shadow-sm sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  maxLength={100}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-[#D8E1E1] bg-white px-4 py-3 outline-none transition placeholder:text-[#A0ABAF] focus:border-[#157A7A] focus:ring-2 focus:ring-[#157A7A]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#D8E1E1] bg-white px-4 py-3 outline-none transition placeholder:text-[#A0ABAF] focus:border-[#157A7A] focus:ring-2 focus:ring-[#157A7A]/10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="company"
                className="mb-2 block text-sm font-semibold"
              >
                Company / Business Name
                <span className="ml-2 font-normal text-[#8B989D]">
                  (Optional)
                </span>
              </label>
              <input
                id="company"
                type="text"
                name="company"
                maxLength={150}
                placeholder="Your company or business"
                className="w-full rounded-lg border border-[#D8E1E1] bg-white px-4 py-3 outline-none transition placeholder:text-[#A0ABAF] focus:border-[#157A7A] focus:ring-2 focus:ring-[#157A7A]/10"
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-semibold"
                >
                  What do you need?
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full rounded-lg border border-[#D8E1E1] bg-white px-4 py-3 text-[#65747D] outline-none transition focus:border-[#157A7A] focus:ring-2 focus:ring-[#157A7A]/10"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget */}
              <div>
                <p className="mb-3 text-sm font-semibold">
                  Estimated Budget (USD)
                </p>

                <div className="space-y-3">
                  {budgetOptions.map((option, index) => (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${
                        budgetOption === option.value
                          ? "border-[#157A7A] bg-[#E5F2F0]"
                          : "border-[#D8E1E1] bg-white hover:border-[#157A7A]"
                      }`}
                    >
                      <input
                        id={`budget-option-${index}`}
                        type="radio"
                        name="budgetOption"
                        value={option.value}
                        checked={budgetOption === option.value}
                        disabled={isSubmitting}
                        onChange={(e) => {
                          setBudgetOption(e.target.value);
                          setCustomBudget("");
                        }}
                        className="accent-[#157A7A]"
                      />

                      <span className="text-sm font-medium">
                        {option.label}
                      </span>
                    </label>
                  ))}

                  <div className="pt-2">
                    <label
                      htmlFor="customBudget"
                      className="mb-2 block text-sm font-medium"
                    >
                      Or enter your exact budget
                    </label>

                    <input
                      id="customBudget"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={customBudget}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        setCustomBudget(e.target.value);
                        setBudgetOption("");
                      }}
                      placeholder="Enter amount in USD"
                      className="w-full rounded-lg border border-[#D8E1E1] bg-white px-4 py-3 outline-none transition placeholder:text-[#A0ABAF] focus:border-[#157A7A] focus:ring-2 focus:ring-[#157A7A]/10"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry"
                className="mb-2 block text-sm font-semibold"
              >
                Tell us about your project
              </label>
              <textarea
                id="inquiry"
                name="inquiry"
                required
                minLength={10}
                maxLength={5000}
                rows={5}
                placeholder="Describe your project, goals, or the problem you'd like to solve..."
                className="w-full resize-y rounded-lg border border-[#D8E1E1] bg-white px-4 py-3 outline-none transition placeholder:text-[#A0ABAF] focus:border-[#157A7A] focus:ring-2 focus:ring-[#157A7A]/10"
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-lg p-4 text-sm ${
                  feedback.type === "success"
                    ? "bg-green-50 text-green-800"
                    : "bg-red-50 text-red-800"
                }`}
              >
                {feedback.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-[#0B4352] px-6 py-4 font-semibold text-white transition hover:bg-[#157A7A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Submit Inquiry →"}
            </button>

            <p className="text-center text-xs text-[#8B989D]">
              Your information will only be used to respond to your inquiry.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E8E8] bg-[#F5F7F7] px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xl font-bold">
            Lead<span className="text-[#157A7A]">Flow</span>
            <span className="text-[#FA932C]">.</span>
          </p>

          <p className="text-sm text-[#8B989D]">
            © 2027 LeadFlow. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Submission Receipt Modal */}
      {submittedInquiry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B3A]/60 p-4 backdrop-blur-sm"
          role="presentation"
          onClick={() => setSubmittedInquiry(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="receipt-title"
            aria-describedby="receipt-description"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Receipt Header */}
            <div className="bg-[#0B4352] px-8 py-8 text-center text-white">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#157A7A] text-2xl">
                ✓
              </div>

              <p className="text-sm font-semibold tracking-widest text-[#A9D6D0]">
                SUBMISSION CONFIRMED
              </p>

              <h2 id="receipt-title" className="mt-2 text-2xl font-bold">
                Thank you for your inquiry!
              </h2>

              <p
                id="receipt-description"
                className="mt-2 text-sm text-white/70"
              >
                {`We've successfully received your project details.`}
              </p>
            </div>

            {/* Receipt Details */}
            <div className="p-8">
              <div className="mb-6 flex items-center justify-between border-b border-dashed border-[#D8E1E1] pb-4">
                <div>
                  <p className="text-xs font-bold tracking-widest text-[#8B989D]">
                    INQUIRY RECEIPT
                  </p>
                  <p className="mt-1 font-bold text-[#0B4352]">
                    LeadFlow
                  </p>
                </div>

                <span className="rounded-full bg-[#E5F2F0] px-3 py-1 text-xs font-semibold text-[#157A7A]">
                  Received
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#8B989D]">
                    Contact Information
                  </p>

                  <p className="font-semibold text-[#172B3A]">
                    {submittedInquiry.name}
                  </p>

                  <p className="text-sm text-[#65747D]">
                    {submittedInquiry.email}
                  </p>

                  <p className="text-sm text-[#65747D]">
                    {submittedInquiry.company}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#8B989D]">
                      Requested Service
                    </p>
                    <p className="text-sm font-semibold text-[#172B3A]">
                      {submittedInquiry.service}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#8B989D]">
                      Estimated Budget
                    </p>
                    <p className="text-sm font-semibold text-[#157A7A]">
                      {submittedInquiry.budgetLabel}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#8B989D]">
                    Project Description
                  </p>

                  <div className="rounded-lg bg-[#F5F7F7] p-4">
                    <p className="whitespace-pre-wrap wrap-break-words text-sm leading-7 text-[#65747D]">
                      {submittedInquiry.inquiry}
                    </p>
                  </div>
                </div>
              </div>

              {/* Receipt Footer */}
              <div className="mt-6 border-t border-dashed border-[#D8E1E1] pt-5">
                <p className="text-center text-sm leading-6 text-[#65747D]">
                  {`Thank you for taking the time to share your project with us.
                  We'll follow up using the email address you provided.`}
                </p>

                <button
                  type="button"
                  onClick={() => setSubmittedInquiry(null)}
                  className="mt-6 w-full rounded-lg bg-[#0B4352] px-6 py-3.5 font-semibold text-white transition hover:bg-[#157A7A]"
                >
                  Close Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
