
import React, { useState } from 'react';
import { UserTier } from '../types';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface PricingProps {
  currentTier: UserTier;
  onUpgrade: () => void;
  onClose: () => void;
}

type BillingCycle = 'monthly' | 'yearly';

export const Pricing: React.FC<PricingProps> = ({ currentTier, onUpgrade, onClose }) => {
  const [billing, setBilling] = useState<BillingCycle>('yearly');

  const PLANS = [
    {
      id: 'free',
      name: '基础体验版',
      price: { monthly: 0, yearly: 0 },
      desc: '适合个人尝鲜与简单演示',
      features: [
        '每日 50 积分',
        '访问 8 款基础风格模版',
        '标准画质导出 (720p)',
        '带有 NanoPPT 水印'
      ],
      buttonText: '当前版本',
      highlight: false,
      disabled: true
    },
    {
      id: 'pro',
      name: '专业版 Pro',
      price: { monthly: 39, yearly: 29 }, // Display price per month
      totalYearly: 348,
      desc: '适合职场精英与内容创作者',
      features: [
        '每月 3000 积分',
        '解锁全套 20+ 极致美学模版',
        'Nano Banana Pro™ 高清生图',
        '1080p 无水印导出',
        '商业授权许可'
      ],
      buttonText: '升级专业版',
      highlight: true, // Most Popular
      tag: '最受欢迎'
    },
    {
      id: 'ultra',
      name: '旗舰版 Ultra',
      price: { monthly: 99, yearly: 79 },
      totalYearly: 948,
      desc: '适合企业团队与高频演示需求',
      features: [
        '无限积分 (FUP)',
        '优先极速生成通道 (GPU+)',
        '4K 超高清影院级导出',
        '专属客户经理支持',
        '团队协作功能 (即将上线)',
        '自定义品牌字体上传'
      ],
      buttonText: '升级旗舰版',
      highlight: false,
      tag: '极致算力'
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 overflow-y-auto">
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-6xl relative"
        >
            {/* Close Button */}
            <button onClick={onClose} className="absolute -top-12 right-0 text-zinc-400 hover:text-white transition-colors flex items-center gap-2">
                <span className="text-xs uppercase tracking-widest">Close</span>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            {/* Header Area */}
            <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-serif-playfair text-white mb-4">选择您的会员计划</h2>
                <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto">
                    释放 AI 的无限潜能。无论您是偶尔演示还是专业路演，NanoPPT 都能提供匹配的极致体验。
                </p>

                {/* Billing Toggle */}
                <div className="flex items-center justify-center gap-4 mt-8">
                    <span className={clsx("text-sm font-medium transition-colors", billing === 'monthly' ? "text-white" : "text-zinc-500")}>月付</span>
                    <button 
                        onClick={() => setBilling(billing === 'monthly' ? 'yearly' : 'monthly')}
                        className="w-14 h-7 bg-zinc-800 rounded-full p-1 relative transition-colors border border-zinc-700"
                    >
                        <motion.div 
                            layout 
                            transition={{ type: "spring", stiffness: 700, damping: 30 }}
                            className={clsx("w-5 h-5 bg-blue-500 rounded-full shadow-lg", billing === 'yearly' ? "ml-auto" : "")}
                        />
                    </button>
                    <span className={clsx("text-sm font-medium transition-colors flex items-center gap-2", billing === 'yearly' ? "text-white" : "text-zinc-500")}>
                        年付 <span className="text-[10px] bg-green-900/40 text-green-400 border border-green-800 px-2 py-0.5 rounded-full">-25%</span>
                    </span>
                </div>
            </div>
            
            {/* Pricing Cards Grid */}
            <div className="grid md:grid-cols-3 gap-6">
                {PLANS.map((plan) => {
                    const isYearly = billing === 'yearly';
                    const priceDisplay = isYearly ? plan.price.yearly : plan.price.monthly;

                    return (
                        <div 
                            key={plan.id}
                            className={clsx(
                                "relative p-8 rounded-2xl border flex flex-col transition-all duration-300 group hover:-translate-y-2",
                                plan.highlight 
                                    ? "bg-zinc-900/80 border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.15)]" 
                                    : "bg-zinc-950/50 border-zinc-800 hover:border-zinc-600"
                            )}
                        >
                            {plan.tag && (
                                <div className={clsx(
                                    "absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full border shadow-sm",
                                    plan.highlight ? "bg-blue-600 text-white border-blue-500" : "bg-zinc-800 text-zinc-300 border-zinc-700"
                                )}>
                                    {plan.tag}
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                                <p className="text-xs text-zinc-500 h-8">{plan.desc}</p>
                            </div>

                            <div className="mb-8 flex items-end gap-1">
                                <span className="text-4xl font-bold text-white font-tech-space">¥{priceDisplay}</span>
                                <span className="text-sm text-zinc-500 mb-1">/月</span>
                                {isYearly && plan.totalYearly && (
                                    <span className="text-xs text-zinc-600 ml-2 mb-1">
                                        (每年 ¥{plan.totalYearly})
                                    </span>
                                )}
                            </div>

                            <div className="flex-1 mb-8">
                                <ul className="space-y-4">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                                            <svg className={clsx("w-5 h-5 shrink-0", plan.highlight ? "text-blue-400" : "text-zinc-600")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="leading-tight">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button 
                                onClick={plan.disabled ? undefined : onUpgrade}
                                disabled={plan.disabled}
                                className={clsx(
                                    "w-full py-4 rounded-lg text-sm font-bold tracking-wide transition-all uppercase",
                                    plan.highlight 
                                        ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20" 
                                        : plan.disabled 
                                            ? "bg-zinc-800 text-zinc-500 cursor-default"
                                            : "bg-white text-black hover:bg-zinc-200"
                                )}
                            >
                                {plan.buttonText}
                            </button>
                        </div>
                    );
                })}
            </div>

            <div className="mt-12 text-center">
                <p className="text-xs text-zinc-600">
                    需要企业私有化部署或 API 接入？ <a href="#" className="text-blue-500 hover:underline">联系销售团队</a>
                </p>
            </div>
        </motion.div>
    </div>
  );
};
