"use client";

import React, { useState } from "react";

const faqs = [
  {
    q: "What services do you offer for job seekers?",
    a: "We offer resume writing, cover letters, LinkedIn optimization, interview preparation, and career consulting tailored to your goals.",
  },
  {
    q: "How do I get started with your resume writing services?",
    a: "Select your package and fill out the consultation form. We’ll schedule a session to understand your goals.",
  },
  {
    q: "What makes your resume writers in Canada different?",
    a: "We focus on strategy, not templates — every resume is tailored, ATS-optimized, and aligned with your target roles.",
  },
  {
    q: "Can you help with LinkedIn profile optimization?",
    a: "Yes, we optimize your headline, summary, experience, and keywords to improve recruiter visibility.",
  },
  {
    q: "What is the turnaround time for completing a resume?",
    a: "Typically 3–5 business days depending on the package. Priority delivery is available.",
  },
  {
    q: "Do you offer interview preparation coaching?",
    a: "Yes, we provide structured coaching with real-world scenarios to help you perform confidently.",
  },
  {
    q: "How do you ensure my resume is ATS-friendly?",
    a: "We use keyword optimization, clean formatting, and industry standards to ensure ATS compatibility.",
  },
  {
    q: "What is your pricing structure for different services?",
    a: "We offer fixed packages based on experience level and service scope. See the pricing section for details.",
  },
];

export function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-32 px-6">
      <div className="container-custom max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-secondary font-semibold tracking-wider text-sm uppercase mb-4">
            Frequently Asked Questions
          </p>
          <h2 className="font-serif text-4xl lg:text-[48px] font-semibold text-primary mb-6">
            {"We have got answers."}
          </h2>
        </div>

        <div className="divide-y divide-outline border-y border-outline">
          {faqs.map((faq, index) => (
            <div key={index}>
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center py-6 text-left"
              >
                <span className="font-medium text-primary">{faq.q}</span>
                <span className="text-secondary text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <p className="pb-6 text-text-variant text-sm leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
