import React from 'react';

export function Process() {
  const steps = [
    {
      number: "01",
      title: "Upload Your Resume",
      description: "Share your current resume or fill out our intake form. Takes 5 minutes."
    },
    {
      number: "02",
      title: "We Get to Work",
      description: "Our certified writers craft your personalized, ATS-optimized document."
    },
    {
      number: "03",
      title: "Land Interviews",
      description: "Receive your new resume in 24–48 hours. Start getting calls."
    }
  ];

  return (
    <section id="how-it-works" className="py-32 px-6 bg-primary text-cream">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-secondary font-semibold tracking-wider text-sm uppercase mb-4">The Process</p>
          <h2 className="font-serif text-4xl lg:text-[48px] font-semibold leading-[1.2]">
            A seamless path to your next role.
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-16 right-0 h-[1px] bg-outline" />
              )}
              <div className="text-secondary font-serif text-[64px] font-semibold mb-6 opacity-80 leading-none">
                {step.number}
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">
                {step.title}
              </h3>
              <p className="text-cream/80 font-sans leading-[1.6]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
