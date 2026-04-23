import React from "react";
import { Button } from "../ui/Button";

export function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-cream">
      <div className="container-custom max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-secondary font-semibold tracking-wider text-sm uppercase mb-4">
            Contact Us
          </p>
          <h2 className="font-serif text-4xl lg:text-[48px] font-semibold text-primary mb-6">
            {"We'd love to get in touch."}
          </h2>
          <p className="text-text-variant">
            Share your details and we’ll get back to you with expert feedback.
          </p>
        </div>

        <form className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-outline rounded-[5px] px-4 py-3 bg-transparent focus:outline-none focus:ring-2 focus:ring-secondary/50"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-outline rounded-[5px] px-4 py-3 bg-transparent focus:outline-none focus:ring-2 focus:ring-secondary/50"
            />
          </div>

          <textarea
            placeholder="Tell us about your goals..."
            rows={5}
            className="w-full border border-outline rounded-[5px] px-4 py-3 bg-transparent focus:outline-none focus:ring-2 focus:ring-secondary/50"
          />

          <div>
            <label className="block text-sm font-medium text-text-variant mb-2">
              Upload Resume
            </label>
            <input
              type="file"
              className="w-full text-sm text-text-variant file:mr-4 file:py-2 file:px-4 file:rounded-[5px] file:border-0 file:bg-secondary file:text-primary file:font-medium hover:file:bg-secondary/90"
            />
          </div>

          <Button variant="primary" className="w-full cursor-pointer">
            Submit Request
          </Button>
        </form>
      </div>
    </section>
  );
}
