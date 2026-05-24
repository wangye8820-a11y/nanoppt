import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Template } from '../types';

interface TemplateDetailProps {
  template: Template | null;
  onClose: () => void;
  onUse: (template: Template) => void;
}

export const TemplateDetail: React.FC<TemplateDetailProps> = ({
  template,
  onClose,
  onUse,
}) => {
  return (
    <AnimatePresence>
      {template && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden max-w-4xl w-full max-h-[85vh] flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left: Preview */}
            <div className="md:w-3/5 h-64 md:h-auto relative">
              <div
                className="w-full h-full"
                style={{
                  background: `linear-gradient(135deg, ${template.previewColors[0]}, ${template.previewColors[1] || template.previewColors[0]})`,
                }}
              >
                <div className="w-full h-full flex items-center justify-center p-8">
                  <div className="w-full max-w-sm aspect-video bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 flex items-center justify-center">
                    <span className="text-white/40 text-sm font-mono">Preview</span>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Right: Info */}
            <div className="md:w-2/5 p-8 flex flex-col">
              <button
                onClick={onClose}
                className="self-end text-zinc-500 hover:text-white transition-colors mb-4"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-2">
                {template.category}
              </span>
              <h2 className="text-2xl font-bold text-white mb-2">{template.name}</h2>
              <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
                {template.description || '专业设计的演示文稿模板，适用于各类商业和教育场景。'}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-zinc-800/50 rounded-lg p-3 text-center">
                  <div className="text-lg font-bold text-white">{template.slideCount}</div>
                  <div className="text-[10px] text-zinc-500 uppercase">幻灯片</div>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-3 text-center">
                  <div className="text-lg font-bold text-white">
                    {template.usageCount ? template.usageCount.toLocaleString() : '1.2K'}
                  </div>
                  <div className="text-[10px] text-zinc-500 uppercase">使用次数</div>
                </div>
              </div>

              {/* Preview Color Dots */}
              <div className="flex gap-2 mb-8">
                {(template.previewColors || ['#3B82F6', '#8B5CF6']).map((color, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full border border-white/20"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              <button
                onClick={() => onUse(template)}
                className="mt-auto w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/20"
              >
                使用此模板
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};