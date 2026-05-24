import React from 'react';

const brands = ['Google', 'Microsoft', 'Amazon', 'Adobe', 'Figma', 'Notion'];
const stats = [
  { value: '100,000+', label: '用户' },
  { value: '50万+', label: '演示文稿' },
  { value: '98%', label: '满意度' },
];

export const TrustBar: React.FC = () => {
  return (
    <section className="py-16 bg-zinc-900">
      <div className="max-w-5xl mx-auto px-6">
        {/* Stats Row */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mb-12">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">{s.value}</div>
              <div className="text-sm text-zinc-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center mb-10">
          <div className="h-px w-24 bg-zinc-800"></div>
          <span className="mx-4 text-xs text-zinc-600 uppercase tracking-widest">Trusted by</span>
          <div className="h-px w-24 bg-zinc-800"></div>
        </div>

        {/* Brand Logos */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {brands.map((brand) => (
            <span key={brand} className="text-xl md:text-2xl font-bold text-zinc-700 hover:text-zinc-500 transition-colors select-none">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};