import React from 'react';
import { FAQItem } from '../ui/FAQItem';

export function FAQSection() {
  return (
    <section id="faq" className="py-40 bg-[#101010] border-y border-[#3d3a39]/30">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-[#00d992] font-mono text-[10px] tracking-[0.5em] mb-6 uppercase italic">FAQ</h2>
          <h3 className="text-4xl font-black tracking-tight uppercase">Clarifying the Process</h3>
        </div>
        <div className="space-y-2">
          <FAQItem q="How do we begin a partnership?" a="Every project starts with a Deep Discovery session where we map your current infrastructure against your 12-month scaling goals." />
          <FAQItem q="Which tech stacks do you prioritize?" a="Every design is crafted to reflect your brand identity, user needs, and creative vision. We select technologies based on your project’s scale, performance goals, and future growth — ensuring reliability, speed, and maintainability." />
          <FAQItem q="What does 'Strategic Scaling' involve?" a="Beyond code, we optimize your backend for load, automate customer touchpoints, and ensure your site is a conversion engine, not just a brochure." />
          <FAQItem q="Can we stay closely connected and ensure clear communication with you?" a="We keep communication transparent and consistent — from your first call throughout your journey, ensuring every update is clear, timely, and aligned with your goals." />
          <FAQItem q="Do you only work with local clients?" a="Not at all. While we’re based in Kochi, we collaborate with clients worldwide — transforming visions into digital reality through seamless international cooperation." />
        </div>
      </div>
    </section>
  );
}
