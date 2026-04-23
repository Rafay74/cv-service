import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function Pricing() {
  const packages = [
    {
      name: "Basic",
      features: ["ATS-Optimized Resume", "Unlimited Revisions", "Doc & PDF Formats"],
      premium: false
    },
    {
      name: "Professional",
      features: ["Everything in Basic", "Targeted Cover Letter", "LinkedIn Profile Makeover", "30-Min Strategy Session"],
      premium: true
    },
    {
      name: "Executive",
      features: ["Everything in Pro", "Executive Bio", "60-Min Strategy Session", "Priority Delivery (48h)"],
      premium: false
    },
    {
      name: "Top Class",
      features: ["Everything in Executive", "1-on-1 Interview Prep", "Custom Portfolio Website", "6 Months Email Support"],
      premium: false
    }
  ];

  return (
    <section id="packages" className="py-32 px-6 bg-cream">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-secondary font-semibold tracking-wider text-sm uppercase mb-4">Pricing</p>
          <h2 className="font-serif text-4xl lg:text-[48px] font-semibold text-primary leading-[1.2] mb-6">
            Choose your package
          </h2>
          <p className="text-text-variant font-sans text-lg">
            All packages include unlimited revisions until you are completely satisfied with the final result.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <Card key={index} premium={pkg.premium} className="flex flex-col p-8">
              <h3 className="font-serif text-[24px] font-semibold text-primary mb-8 pb-6 border-b border-outline">
                {pkg.name}
              </h3>
              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-success text-sm mt-1">✓</span>
                    <span className="text-text-variant text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant={pkg.premium ? 'primary' : 'secondary'} className="w-full">
                Get Started
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
