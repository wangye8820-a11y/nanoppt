import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { BrandSettings, ThemeConfig } from '../types';
import { THEMES } from '../styles/designSystem';

interface BrandPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (settings: BrandSettings) => void;
  onReset: () => void;
}

const COLOR_PALETTES: { name: string; primary: string; secondary: string; accent: string }[] = [
  { name: '经典蓝', primary: '#3B82F6', secondary: '#1E3A5F', accent: '#60A5FA' },
  { name: '深空紫', primary: '#7C3AED', secondary: '#2E1065', accent: '#A78BFA' },
  { name: '翡翠绿', primary: '#10B981', secondary: '#064E3B', accent: '#34D399' },
  { name: '日落橙', primary: '#F97316', secondary: '#7C2D12', accent: '#FB923C' },
  { name: '玫红', primary: '#EC4899', secondary: '#831843', accent: '#F472B6' },
  { name: '石板灰', primary: '#64748B', secondary: '#1E293B', accent: '#94A3B8' },
];

const FONT_OPTIONS = [
  'Inter',
  'Roboto',
  'Poppins',
  'Playfair Display',
  'Noto Sans SC',
  'Space Grotesk',
  'DM Sans',
  'IBM Plex Sans',
];

export const BrandPanel: React.FC<BrandPanelProps> = ({ isOpen, onClose, onApply, onReset }) => {
  const [selectedPalette, setSelectedPalette] = useState(0);
  const [headingFont, setHeadingFont] = useState('Inter');
  const [bodyFont, setBodyFont] = useState('Inter');
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);

  const handleApply = () => {
    onApply({
      primaryColor: COLOR_PALETTES[selectedPalette].primary,
      secondaryColor: COLOR_PALETTES[selectedPalette].secondary,
      accentColor: COLOR_PALETTES[selectedPalette].accent,
      headingFont,
      bodyFont,
      logoUrl: '',
      themeId: selectedThemeId || '',
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-[420px] bg-zinc-950 border-l border-zinc-800 z-[110] overflow-y-auto shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-lg font-bold text-white">品牌设置</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-6 py-6 space-y-8">
              {/* Brand Colors */}
              <section>
                <h3 className="text-sm font-semibold text-zinc-300 mb-4">品牌色板</h3>
                <div className="grid grid-cols-3 gap-3">
                  {COLOR_PALETTES.map((palette, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedPalette(i)}
                      className={clsx(
                        'relative p-3 rounded-xl border transition-all duration-200',
                        selectedPalette === i
                          ? 'border-white ring-2 ring-white/20'
                          : 'border-zinc-800 hover:border-zinc-600'
                      )}
                    >
                      <div className="flex gap-1.5 mb-2">
                        <div
                          className="w-6 h-6 rounded-full"
                          style={{ backgroundColor: palette.primary }}
                        />
                        <div
                          className="w-6 h-6 rounded-full"
                          style={{ backgroundColor: palette.secondary }}
                        />
                        <div
                          className="w-6 h-6 rounded-full"
                          style={{ backgroundColor: palette.accent }}
                        />
                      </div>
                      <span className="text-xs text-zinc-400">{palette.name}</span>
                      {selectedPalette === i && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-white rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </section>

              {/* Font Selection */}
              <section>
                <h3 className="text-sm font-semibold text-zinc-300 mb-4">字体选择</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-zinc-500 mb-1.5 block">标题字体</label>
                    <select
                      value={headingFont}
                      onChange={(e) => setHeadingFont(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50"
                    >
                      {FONT_OPTIONS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-zinc-500 mb-1.5 block">正文字体</label>
                    <select
                      value={bodyFont}
                      onChange={(e) => setBodyFont(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50"
                    >
                      {FONT_OPTIONS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </section>

              {/* Logo Upload */}
              <section>
                <h3 className="text-sm font-semibold text-zinc-300 mb-4">Logo 上传</h3>
                <div className="border-2 border-dashed border-zinc-700 rounded-xl p-8 text-center hover:border-zinc-500 transition-colors cursor-pointer">
                  <svg
                    className="w-8 h-8 text-zinc-500 mx-auto mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-sm text-zinc-500">拖放 Logo 到此处或 <span className="text-blue-400">点击上传</span></p>
                  <p className="text-xs text-zinc-600 mt-1">支持 PNG, JPG, SVG</p>
                </div>
              </section>

              {/* Theme Presets */}
              <section>
                <h3 className="text-sm font-semibold text-zinc-300 mb-4">主题预设</h3>
                <div className="grid grid-cols-2 gap-3">
                  {THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setSelectedThemeId(theme.id)}
                      className={clsx(
                        'p-3 rounded-xl border transition-all duration-200 text-left',
                        selectedThemeId === theme.id
                          ? 'border-white ring-2 ring-white/20 bg-white/5'
                          : 'border-zinc-800 hover:border-zinc-600 bg-zinc-900'
                      )}
                    >
                      <div
                        className="w-full h-2 rounded-full mb-2"
                        style={{
                          background: `linear-gradient(90deg, ${theme.colors.primary}, ${theme.colors.accent})`,
                        }}
                      />
                      <span className="text-xs font-medium text-zinc-300">{theme.name}</span>
                    </button>
                  ))}
                  {/* Fallback themes if THEMES is empty */}
                  {THEMES.length === 0 && (
                    <>
                      {['Nordic Light', 'Tech Blueprint', 'Warm Minimal', 'Bold Gradient'].map((name, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedThemeId(name.toLowerCase().replace(/\s+/g, '-'))}
                          className={clsx(
                            'p-3 rounded-xl border border-zinc-800 hover:border-zinc-600 bg-zinc-900 transition-all duration-200 text-left'
                          )}
                        >
                          <div className="w-full h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mb-2" />
                          <span className="text-xs font-medium text-zinc-300">{name}</span>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              </section>
            </div>

            {/* Footer buttons */}
            <div className="sticky bottom-0 bg-zinc-950/90 backdrop-blur-md border-t border-zinc-800 px-6 py-4 flex gap-3">
              <button
                onClick={onReset}
                className="flex-1 px-4 py-2.5 border border-zinc-700 rounded-lg text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
              >
                重置
              </button>
              <button
                onClick={handleApply}
                className="flex-1 px-4 py-2.5 bg-white text-black rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors"
              >
                应用品牌设置
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};