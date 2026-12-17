import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const PLATFORMS = [
  { id: 'saas', label: 'Web App / SaaS', basePrice: 4500, baseWeeks: 6, desc: 'Responsive web portal or software product' },
  { id: 'mobile', label: 'Mobile App', basePrice: 5500, baseWeeks: 7, desc: 'iOS & Android app via React Native' },
  { id: 'ai', label: 'AI & Automation', basePrice: 6000, baseWeeks: 8, desc: 'Custom AI model or agent orchestration' },
  { id: 'security', label: 'Security VAPT', basePrice: 3000, baseWeeks: 3, desc: 'Vulnerability assessment & audit report' },
];

const DESIGNS = [
  { id: 'clean', label: 'Clean Template', price: 0, weeks: 0, desc: 'Using polished UI component frameworks' },
  { id: 'premium', label: 'Premium Custom UI', price: 1500, weeks: 1, desc: 'Bespoke design tailored to your branding' },
  { id: 'immersive', label: 'Advanced Immersive', price: 3000, weeks: 2, desc: 'High-end animations and micro-interactions' },
];

const FEATURES = [
  { id: 'auth', label: 'User Auth / Social Login', price: 500, weeks: 0.5 },
  { id: 'payment', label: 'Payments & Subscriptions', price: 600, weeks: 0.5 },
  { id: 'database', label: 'Custom Database & APIs', price: 800, weeks: 1.0 },
  { id: 'chat', label: 'Real-time Chat & Notify', price: 1000, weeks: 1.0 },
  { id: 'ai_model', label: 'AI Integration (LLM/APIs)', price: 1500, weeks: 1.5 },
];

export default function MvpCalculator({ onCtaClick }) {
  const [platform, setPlatform] = useState('saas');
  const [design, setDesign] = useState('clean');
  const [selectedFeatures, setSelectedFeatures] = useState(['auth', 'database']);
  const [express, setExpress] = useState(false);

  const [estimate, setEstimate] = useState({ priceMin: 0, priceMax: 0, weeksMin: 0, weeksMax: 0 });

  const toggleFeature = (id) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    const activePlatform = PLATFORMS.find((p) => p.id === platform) || PLATFORMS[0];
    const activeDesign = DESIGNS.find((d) => d.id === design) || DESIGNS[0];
    const featuresCost = FEATURES.filter((f) => selectedFeatures.includes(f.id)).reduce((acc, curr) => acc + curr.price, 0);
    const featuresWeeks = FEATURES.filter((f) => selectedFeatures.includes(f.id)).reduce((acc, curr) => acc + curr.weeks, 0);

    let totalPrice = activePlatform.basePrice + activeDesign.price + featuresCost;
    let totalWeeks = activePlatform.baseWeeks + activeDesign.weeks + featuresWeeks;

    if (express) {
      totalPrice = Math.round(totalPrice * 1.35); // 35% premium for express development
      totalWeeks = Math.max(2, Math.round(totalWeeks * 0.5)); // 50% time compression
    }

    setEstimate({
      priceMin: Math.round(totalPrice * 0.9),
      priceMax: Math.round(totalPrice * 1.15),
      weeksMin: Math.max(1, Math.round(totalWeeks - 1)),
      weeksMax: Math.round(totalWeeks + 1),
    });
  }, [platform, design, selectedFeatures, express]);

  return (
    <section id="estimator" className="section bg-gray-50 border-t border-black/[0.04]">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="eyebrow">Interactive Tool</span>
          <h2 className="section-title mb-4">Estimate Your MVP Project</h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Select your platform, features, and timeline below to receive an instant timeline & cost estimate.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 items-start">
          {/* Configurator */}
          <div className="flex flex-col gap-8 bg-white p-6 sm:p-8 rounded-2xl border border-black/[0.05] shadow-card">
            {/* 1. Platform */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                1. Select Platform
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PLATFORMS.map((p) => {
                  const active = platform === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setPlatform(p.id)}
                      className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                        active
                          ? 'border-red-primary bg-red-primary/5 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-sm text-gray-900">{p.label}</span>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            active ? 'border-red-primary bg-red-primary' : 'border-gray-300'
                          }`}
                        >
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 leading-normal">{p.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Design level */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                2. Design Fidelity & UX
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {DESIGNS.map((d) => {
                  const active = design === d.id;
                  return (
                    <button
                      key={d.id}
                      onClick={() => setDesign(d.id)}
                      className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                        active
                          ? 'border-red-primary bg-red-primary/5 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="font-bold text-sm text-gray-900 mb-1">{d.label}</div>
                      <p className="text-xs text-gray-500 leading-normal mb-2">{d.desc}</p>
                      <span className="text-xs font-semibold text-red-primary">
                        {d.price === 0 ? 'Included' : `+$${d.price.toLocaleString()}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Features */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                3. Choose Core Features
              </label>
              <div className="flex flex-col gap-2">
                {FEATURES.map((f) => {
                  const active = selectedFeatures.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      onClick={() => toggleFeature(f.id)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-200 text-left ${
                        active
                          ? 'border-red-primary bg-red-primary/5 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                            active ? 'border-red-primary bg-red-primary' : 'border-gray-300'
                          }`}
                        >
                          {active && (
                            <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className="font-bold text-xs sm:text-sm text-gray-900">{f.label}</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-500">
                        +${f.price} (+{f.weeks} {f.weeks === 1 ? 'week' : 'weeks'})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Speed multiplier */}
            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-sm text-gray-900">Need it shipped fast?</p>
                <p className="text-xs text-gray-400 mt-0.5">Compress timeline by 50% using extra dedicated resources.</p>
              </div>
              <button
                onClick={() => setExpress(!express)}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm border transition-all duration-300 ${
                  express
                    ? 'bg-red-primary text-white border-transparent shadow-red-glow'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                {express ? '✓ Express (3x Faster Active)' : 'Switch to Express Delivery'}
              </button>
            </div>
          </div>

          {/* Estimate Display */}
          <div className="lg:sticky lg:top-24 bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 sm:p-8 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between h-full min-h-[400px]">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <p className="text-red-primary font-bold text-xs tracking-[0.2em] uppercase mb-4">
                PROJECT ESTIMATION
              </p>
              <h3 className="font-heading font-extrabold text-2xl mb-2 text-white">Estimated Cost</h3>
              
              {/* Cost Range */}
              <div className="flex flex-wrap items-baseline gap-2 mb-6">
                <span className="text-3xl sm:text-5xl font-black font-heading text-white">
                  ${estimate.priceMin.toLocaleString()}
                </span>
                <span className="text-gray-400 text-lg">to</span>
                <span className="text-3xl sm:text-5xl font-black font-heading text-white">
                  ${estimate.priceMax.toLocaleString()}
                </span>
                <span className="text-xs text-gray-400 ml-1">USD</span>
              </div>

              {/* Timeline Info */}
              <div className="border-t border-white/10 pt-6 mb-8">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1.5 font-bold">Projected Timeline</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-2xl font-black font-heading text-white">
                    {estimate.weeksMin} — {estimate.weeksMax} Weeks
                  </span>
                  {express && (
                    <span className="px-2.5 py-0.5 rounded-full bg-red-primary/20 border border-red-primary/30 text-xs font-bold text-red-light uppercase tracking-wider">
                      Express Active
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 leading-normal mt-2">
                  This range is calculated based on our standard developer velocity and current pipeline. Includes regular demo builds and full QA test suites.
                </p>
              </div>
            </div>

            {/* Action */}
            <div>
              <button
                onClick={onCtaClick}
                className="w-full py-4 bg-gradient-brand hover:shadow-[0_12px_28px_rgba(255,59,59,0.45)] hover:-translate-y-0.5 font-heading font-bold rounded-xl text-sm transition-all duration-300 text-white"
              >
                Lock In This Estimate →
              </button>
              <p className="text-xs text-center text-white/50 mt-3">
                No commitment required. We will review your selections on a free 30-min call.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
