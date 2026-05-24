import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { Template, TemplateCategory } from '../types';

interface TemplateGalleryProps {
  onUseTemplate: (template: Template) => void;
  onTemplateDetail: (template: Template) => void;
  onBack?: () => void;
}

const MOCK_TEMPLATES: Template[] = [
  { id: '1', name: '企业融资路演', category: '商业', description: '专业融资路演模板，适合向投资人展示商业模式', slideCount: 12, usageCount: 15200, previewColors: ['#1a1a2e', '#16213e', '#0f3460'], themeId: 'tech-blueprint' },
  { id: '2', name: '季度业务报告', category: '商业', description: '结构清晰的季度业务汇报模板', slideCount: 10, usageCount: 12300, previewColors: ['#2d3436', '#636e72', '#b2bec3'], themeId: 'nordic-light' },
  { id: '3', name: '产品发布会', category: '营销', description: '吸睛产品发布演示，打造品牌影响力', slideCount: 15, usageCount: 18900, previewColors: ['#6c5ce7', '#a29bfe', '#dfe6e9'], themeId: 'bold-gradient' },
  { id: '4', name: '在线课程课件', category: '教育', description: '适合在线教育的课件模板，逻辑清晰', slideCount: 18, usageCount: 8700, previewColors: ['#00b894', '#55efc4', '#dfe6e9'], themeId: 'nordic-light' },
  { id: '5', name: '品牌视觉方案', category: '创意', description: '展示品牌视觉设计的创意方案', slideCount: 8, usageCount: 6400, previewColors: ['#fd79a8', '#e84393', '#2d3436'], themeId: 'warm-minimal' },
  { id: '6', name: '技术架构介绍', category: '科技', description: '清晰展示系统架构与技术栈', slideCount: 14, usageCount: 9800, previewColors: ['#0984e3', '#74b9ff', '#dfe6e9'], themeId: 'tech-blueprint' },
  { id: '7', name: '毕业答辩', category: '学术', description: '学术风格毕设答辩模板', slideCount: 20, usageCount: 11200, previewColors: ['#f5f6fa', '#dcdde1', '#2f3640'], themeId: 'nordic-light' },
  { id: '8', name: '创业计划书', category: '商业', description: '完整创业计划书演示模板', slideCount: 16, usageCount: 14500, previewColors: ['#2d3436', '#636e72', '#fdcb6e'], themeId: 'warm-minimal' },
  { id: '9', name: '社交媒体策略', category: '营销', description: '社交媒体营销策略规划演示', slideCount: 11, usageCount: 7600, previewColors: ['#e17055', '#fab1a0', '#2d3436'], themeId: 'bold-gradient' },
  { id: '10', name: '学术论文报告', category: '学术', description: '学术论文汇报与研究展示', slideCount: 22, usageCount: 5200, previewColors: ['#f5f6fa', '#dcdde1', '#192a56'], themeId: 'nordic-light' },
  { id: '11', name: '团队介绍', category: '商业', description: '展示团队成员的介绍模板', slideCount: 6, usageCount: 10100, previewColors: ['#6c5ce7', '#a29bfe', '#ffeaa7'], themeId: 'warm-minimal' },
  { id: '12', name: '产品对比分析', category: '科技', description: '竞品对比与分析报告', slideCount: 13, usageCount: 6800, previewColors: ['#00cec9', '#81ecec', '#2d3436'], themeId: 'tech-blueprint' },
];

const CATEGORIES: { key: TemplateCategory; label: string }[] = [
  { key: '全部', label: '全部' },
  { key: '商业', label: '商业' },
  { key: '教育', label: '教育' },
  { key: '营销', label: '营销' },
  { key: '创意', label: '创意' },
  { key: '科技', label: '科技' },
  { key: '极简', label: '极简' },
  { key: '学术', label: '学术' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const TemplateCard: React.FC<{
  template: Template;
  onUse: () => void;
  onDetail: () => void;
}> = ({ template, onUse, onDetail }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={itemVariants}
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onDetail}
    >
      <div
        className={clsx(
          'relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition-all duration-300',
          isHovered && '-translate-y-1 shadow-2xl shadow-blue-500/10 border-zinc-600'
        )}
      >
        {/* Preview */}
        <div
          className="relative h-48 w-full"
          style={{
            background: `linear-gradient(135deg, ${template.previewColors[0]}, ${template.previewColors[1]}, ${template.previewColors[2]})`,
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4/5 aspect-video rounded bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center">
              <span className="text-white/60 text-xs font-mono">Slide Preview</span>
            </div>
          </div>

          {/* Hover overlay */}
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black/60 flex items-center justify-center"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUse();
              }}
              className="px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              使用此模板
            </button>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="text-white font-semibold text-sm mb-1 truncate">{template.name}</h3>
          <div className="flex items-center justify-between">
            <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">
              {template.category}
            </span>
            <span className="text-xs text-zinc-500">
              {template.usageCount.toLocaleString()} 人使用
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({
  onUseTemplate,
  onTemplateDetail,
  onBack,
}) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<TemplateCategory>('全部');

  const filtered = useMemo(() => {
    return MOCK_TEMPLATES.filter((t) => {
      const matchCategory = activeCategory === '全部' || t.category === activeCategory;
      const matchSearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {onBack && (
              <button
                onClick={onBack}
                className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <h1 className="text-2xl font-bold tracking-tight">模板画廊</h1>
          </div>

          {/* Search */}
          <div className="relative w-80">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索模板..."
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="max-w-7xl mx-auto px-6 pt-6 pb-2 flex gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={clsx(
              'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
              activeCategory === cat.key
                ? 'bg-white text-black'
                : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-800'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + search}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {filtered.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onUse={() => onUseTemplate(template)}
                onDetail={() => onTemplateDetail(template)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-zinc-500 text-lg">未找到匹配的模板</p>
            <p className="text-zinc-600 text-sm mt-2">尝试更换搜索关键词或分类</p>
          </div>
        )}
      </div>
    </div>
  );
};