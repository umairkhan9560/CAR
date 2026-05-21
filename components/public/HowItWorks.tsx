const steps = [
  {
    num: "01",
    title: "Browse & Filter",
    desc: "Search through thousands of verified listings. Filter by brand, budget, fuel type, city, and more.",
  },
  {
    num: "02",
    title: "Inspect & Verify",
    desc: "Every car comes with a detailed inspection report. Verified badge means RC check done.",
  },
  {
    num: "03",
    title: "Drive Home",
    desc: "Finalise the deal directly with the seller. We facilitate doorstep delivery anywhere in India.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20" style={{ background: "var(--color-surface)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-3" style={{ color: "var(--color-text)" }}>
            How GaadiBazaar Works
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">Three simple steps to get your dream car</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.num} className="relative flex flex-col items-center text-center p-8 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-16 h-16 rounded-full flex items-center justify-center font-heading font-extrabold text-2xl text-white mb-5"
                style={{ background: "var(--color-primary)" }}>
                {step.num}
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-8 h-0.5 bg-gray-200 -translate-y-1/2 z-10" />
              )}
              <h3 className="font-heading font-bold text-xl mb-2" style={{ color: "var(--color-text)" }}>{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
