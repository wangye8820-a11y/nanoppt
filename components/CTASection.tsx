import React from 'react';

interface CTASectionProps {
  onStart: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onStart }) => {
  return (
    <section className="py-24 bg-gradient-to-b from-zinc-900 to-black">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
          准备好创建令人惊叹的演示文稿了吗？
        </h2>
        <p className="text-zinc-400 mt-4 text-lg max-w-xl mx-auto">
          AI 驱动，设计为先。从空白到专业演示，只需几分钟。
        </p>

        <div className="mt-10">
          <button
            onClick={onStart}
            className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-600/20"
          >
            免费开始使用
          </button>
        </div>

        <p className="text-xs text-zinc-600 mt-4">无需信用卡</p>
      </div>
    </section>
  );
};