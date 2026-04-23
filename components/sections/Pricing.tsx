import React from "react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

export function Pricing() {
  const packages = [
    {
      name: "Basic",
      price: "$100 CAD",
      features: [
        "Professional Resume",
        "Unlimited Revisions",
        "ATS Friendly",
        "Expert Hands on Resume",
        "Interviews Upto 3x",
      ],
      premium: false,
    },
    {
      name: "Professional",
      price: "$250 CAD",
      features: [
        "Professional Resume",
        "Cover Letter",
        "Unlimited Revisions",
        "LinkedIn Profile Optimization",
        "Portfolio Website",
        "ATS Friendly",
        "Expert Hands on Resume",
        "Interviews Upto 3x",
      ],
      premium: true,
    },
  ];

  return (
    <section id="packages" className="py-32 px-6 bg-cream">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-secondary font-semibold tracking-wider text-sm uppercase mb-4">
            Pricing
          </p>
          <h2 className="font-serif text-4xl lg:text-[48px] font-semibold text-primary leading-[1.2] mb-6">
            Choose your package
          </h2>
          <p className="text-text-variant font-sans text-lg">
            All packages include unlimited revisions until you are completely
            satisfied.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              premium={pkg.premium}
              className={`flex flex-col p-8 ${
                pkg.premium ? "scale-105 shadow-xl border-2 border-primary" : ""
              }`}
            >
              <div className="mb-6">
                <h3 className="font-serif text-[24px] font-semibold text-primary">
                  {pkg.name}
                </h3>
                <p className="text-3xl font-bold text-primary mt-2">
                  {pkg.price}
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-success text-sm mt-1">✓</span>
                    <span className="text-text-variant text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact" className="w-full">
                <Button
                  variant={pkg.premium ? "primary" : "secondary"}
                  className="w-full cursor-pointer"
                >
                  Get Started
                </Button>
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
