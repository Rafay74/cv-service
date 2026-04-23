import React from "react";
import { Card } from "../ui/Card";

export function Services() {
  const services = [
    {
      title: "Resume Writing",
      description:
        "Expertly crafted resumes designed to pass ATS and impress recruiters.",
    },
    {
      title: "Cover Letter",
      description:
        "Compelling narratives that connect your experience to the role.",
    },
    {
      title: "LinkedIn Optimization",
      description:
        "Enhance your digital presence to attract the right opportunities.",
    },
    {
      title: "Portfolio Website",
      description:
        "Showcase your work with a professional, custom-designed portfolio.",
    },
    {
      title: "Interview Prep",
      description:
        "One-on-one coaching to help you articulate your value confidently.",
    },
    {
      title: "Career Consulting",
      description:
        "Strategic advice to navigate your career path and achieve your goals.",
    },
  ];

  return (
    <section id="services" className="py-32 px-6 bg-cream">
      <div className="container-custom">
        <div className="max-w-2xl mb-16">
          <p className="text-secondary font-semibold tracking-wider text-sm uppercase mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl lg:text-[48px] font-semibold text-primary leading-[1.2]">
            Our Services: Let's Strategize Your Career
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`p-8 transition-all duration-300 cursor-pointer ${
                service.title === "Resume Writing"
                  ? "border-l-4 border-l-secondary bg-primary/5 shadow-sm"
                  : ""
              }`}
            >
              <h3 className="font-serif text-2xl font-semibold text-primary mb-3">
                {service.title}
              </h3>
              <p className="text-text-variant font-sans leading-[1.6]">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
