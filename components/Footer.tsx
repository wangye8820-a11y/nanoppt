import React from 'react';

interface FooterProps {
  onTemplates: () => void;
  onPricing: () => void;
}

const LinkColumn = ({ title, links }: { title: string; links: { label: string; onClick?: () => void }[] }) => (
  <div>
    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">{title}</h4>
    <ul className="space-y-2">
      {links.map((link, i) => (
        <li key={i}>
          <button
            onClick={link.onClick}
            className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            {link.label}
          </button>
        </li>
      ))}
    </ul>
  </div>
);

export const Footer: React.FC<FooterProps> = ({ onTemplates, onPricing }) => {
  return (
    <footer className="bg-zinc-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <LinkColumn title="产品" links={[
            { label: '模板', onClick: onTemplates },
            { label: '功能', onClick: () => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }) },
            { label: '定价', onClick: onPricing },
            { label: '更新日志', onClick: undefined },
          ]} />
          <LinkColumn title="资源" links={[
            { label: '博客' },
            { label: '文档' },
            { label: '帮助中心' },
            { label: '社区' },
          ]} />
          <LinkColumn title="公司" links={[
            { label: '关于我们' },
            { label: '联系我们' },
            { label: '加入我们' },
            { label: '合作伙伴' },
          ]} />
          <LinkColumn title="法律" links={[
            { label: '隐私政策' },
            { label: '服务条款' },
            { label: 'Cookie 政策' },
          ]} />
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">© 2024 NanoPPT Inc. All rights reserved.</p>
          <p className="text-xs text-zinc-700">Shanghai, China</p>
        </div>
      </div>
    </footer>
  );
};