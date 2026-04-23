import React from 'react';
import { Card } from '../ui/Card';

export function Reviews() {
  const reviews = [
    {
      quote: "The difference in quality from my old resume to the new one is night and day. I started getting interviews within a week of applying.",
      author: "Camille M."
    },
    {
      quote: "Professional, fast, and incredibly effective. They understood my industry and highlighted exactly what recruiters were looking for.",
      author: "Jack Williams"
    },
    {
      quote: "Worth every penny. The executive package gave me the confidence I needed to land my director-level position.",
      author: "Jahangir H."
    },
    {
      quote: "Their LinkedIn optimization service completely transformed my profile. I now get regular outreach from recruiters.",
      author: "Rhea Sara A."
    },
    {
      quote: "The one-on-one consultation was eye-opening. They pulled out accomplishments I didn't even realize were valuable.",
      author: "Steve Gray"
    },
    {
      quote: "Excellent turnaround time and communication throughout the whole process. Highly recommend Calibre CV.",
      author: "Shelley R."
    }
  ];

  return (
    <section id="reviews" className="py-32 px-6 bg-[#F2F1EC]">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-secondary font-semibold tracking-wider text-sm uppercase mb-4">Client Reviews</p>
          <h2 className="font-serif text-4xl lg:text-[48px] font-semibold text-primary leading-[1.2]">
            What our clients are saying.
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="p-8 border-none bg-cream">
              <div className="flex gap-1 mb-6 text-secondary">
                {Array(5).fill(0).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="text-text-main font-sans italic leading-[1.6] mb-6">
                &quot;{review.quote}&quot;
              </p>
              <p className="font-sans font-semibold text-primary">
                {review.author}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
