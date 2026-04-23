import React from 'react';

export function WhyChooseUs() {
  const reasons = [
    {
      title: "Personalized Strategy",
      description: "Custom-tailored content that highlights your unique value proposition."
    },
    {
      title: "Keyword Optimization",
      description: "Strategically woven industry keywords to pass Applicant Tracking Systems."
    },
    {
      title: "One-on-One Approach",
      description: "Direct consultation with an executive career strategist."
    },
    {
      title: "Quick Turnaround",
      description: "First drafts delivered within 48-72 hours without compromising quality."
    }
  ];

  return (
    <section className="py-32 px-6 bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-4xl lg:text-[48px] font-semibold text-primary leading-[1.2] mb-6">
              Why Choose Calibre CV?
            </h2>
            <p className="text-text-variant font-sans text-lg mb-8 leading-relaxed">
              We bridge the gap between your exceptional experience and what recruiters actually see. No templates, no AI generation—just strategic career positioning.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <div key={index} className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center mb-2 text-secondary font-semibold">
                  0{index + 1}
                </div>
                <h3 className="font-serif text-xl font-semibold text-primary">
                  {reason.title}
                </h3>
                <p className="text-text-variant text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
