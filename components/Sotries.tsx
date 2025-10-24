import React from "react";

interface Testimonial {
  quote: string;
  author: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "I'm so grateful to my JEET SARTHI mentors. They didn't just guide me academically — they treated my success as their own. My senior mentor gave me the right strategy, while my junior mentor checked on me daily and kept me disciplined.",
    author: "Ruchir Bansal",
  },
  {
    quote:
      "The one-on-one mentorship at JEET SARTHI helped me balance school with NEET prep. My mentor taught me how to study smarter, attempt tests strategically, and stay consistent.",
    author: "Amaiya Singhal",
  },
  {
    quote:
      "JEET SARTHI mentors helped me solve problems faster and manage my time better. I loved how my junior mentor kept me on track with regular tasks, while my senior mentor showed me exam strategies that really worked.",
    author: "Namrata Jha",
  },
];

const Sotries: React.FC = () => {
  return (
    <section className="py-30 bg-white">
      <div className="max-w-6xl mx-auto px-4">
  <h2 className="text-4xl font-extrabold text-center mb-12">
          <span className="text-sky-700">Success</span>{" "}
          <span className="text-green-500">Stories</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-full h-100 bg-emerald-50 rounded-md p-8 shadow-sm min-h-[260px] flex flex-col justify-center">
                <div className="flex justify-center mb-4 text-sky-600">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 7.5C9 5.567 7.433 4 5.5 4S2 5.567 2 7.5v3C2 12.433 3.567 14 5.5 14H7v4h2v-4h-1.5C7.12 14 6 12.88 6 11.5V9H9v-1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M22 7.5C22 5.567 20.433 4 18.5 4S15 5.567 15 7.5v3C15 12.433 16.567 14 18.5 14H20v4h2v-4h-1.5C20.12 14 19 12.88 19 11.5V9H22v-1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <p className="text-center text-sm text-sky-900 mb-2 leading-relaxed">{t.quote}</p>
              </div>

              <div className="mt-20 text-center">
                <span className="font-semibold text-sky-900">{t.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sotries;
