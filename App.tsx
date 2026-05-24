
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Hero } from './components/Hero';
import { SlideRenderer } from './components/SlideRenderer';
import { Pricing } from './components/Pricing';
import { ChartEditor } from './components/ChartEditor';
import { OutlineEditor } from './components/OutlineEditor';
import { ImagePromptEditor } from './components/ImagePromptEditor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TrustBar } from './components/TrustBar';
import { CTASection } from './components/CTASection';
import { FeatureShowcase } from './components/FeatureShowcase';
import { TemplateGallery } from './components/TemplateGallery';
import { TemplateDetail } from './components/TemplateDetail';
import { BrandPanel } from './components/BrandPanel';
import { Dashboard } from './components/Dashboard';
import { generateOutline, generateFastPresets, generateNanoImage, regenerateSlide, generateResearchArticle } from './services/geminiService';
import { SlideData, UserTier, Language, OutlineNode, SlideLayout, ContentLanguage, AspectRatio, ContentBlock, ScenarioCategory, FontFamily, Template, BrandSettings } from './types';
import { THEMES, SCENARIOS, getScenarioConfig } from './styles/designSystem';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'framer-motion';

const LAYOUT_NAMES_CN: Record<SlideLayout, string> = {
  [SlideLayout.TITLE_HERO]: '封面/标题页 (Hero)',
  [SlideLayout.SPLIT_CONTENT]: '图文分栏 (Split)',
  [SlideLayout.CARD_GRID]: '卡片矩阵 (Cards)',
  [SlideLayout.BENTO_BOX]: 'Bento 拼图 (Bento)',
  [SlideLayout.TIMELINE_FLOW]: '时间/流程 (Flow)',
  [SlideLayout.NUMBER_FOCUS]: '关键数据 (Stats)',
  [SlideLayout.GALLERY_WALL]: '多图画廊 (Gallery)',
  [SlideLayout.QUOTE_EMPHASIS]: '金句强调 (Quote)',
  [SlideLayout.CHART_FOCUS]: '图表分析 (Chart)',
  [SlideLayout.TEAM_ROW]: '团队成员 (Team)',
  [SlideLayout.COMPARISON_COLUMNS]: '对比分栏 (Compare)',
  [SlideLayout.IMAGE_OVERLAY]: '全图蒙版 (Overlay)',
  [SlideLayout.SWOT_ANALYSIS]: 'SWOT 分析 (Matrix)',
  [SlideLayout.PROCESS_STEPS]: '步骤流程 (Steps)',
  [SlideLayout.FEATURE_LIST]: '特性列表 (Features)',
};

const VARIANTS_CN: Record<string, string> = {
    'default': '标准布局 (Default)',
    'alternate': '镜像反转 (Alternate)',
    'minimal': '极简留白 (Minimal)',
    'cinematic': '全景沉浸 (Cinematic)',
    'boxed_title': '悬浮强调 (Boxed)',
    'boxed_contrast': '高反差卡片 (Contrast)',
};

const getAvailableVariants = (layout: SlideLayout) => {
    switch (layout) {
        case SlideLayout.TITLE_HERO: return ['default', 'boxed_title'];
        case SlideLayout.SPLIT_CONTENT: return ['default', 'alternate'];
        case SlideLayout.CARD_GRID: return ['default', 'cinematic', 'boxed_contrast'];
        default: return ['default'];
    }
}

const FONT_OPTIONS: { label: string; value: FontFamily }[] = [
  { label: '国际无衬线体系 (Inter & 思源黑)', value: 'font-sans-inter' },
  { label: '高定经典衬线 (Playfair & 思源宋)', value: 'font-serif-playfair' },
  { label: '先锋几何无衬线 (Space Grotesk)', value: 'font-tech-space' },
  { label: '人文书卷雅致 (Lora & 书宋)', value: 'font-serif-lora' },
  { label: '实验性极客等宽 (DM Mono)', value: 'font-mono-dm' }
];

const THEME_PREVIEWS: Record<string, string> = {
    'onyx_swiss': 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=600&auto=format&fit=crop', 
    'urban_brutalist': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop', 
    'swiss_bold': 'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?q=80&w=600&auto=format&fit=crop', 
    'sport_impact': 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600&auto=format&fit=crop', 
    'acid_grid': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop', 
    'velvet_noir': 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop', 
    'industrial_zen': 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop', 
    'midnight_gradient': 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop', 
    'editorial_vogue': 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop', 
    'guardian_warm': 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=600&auto=format&fit=crop', 
    'crimson_minimal': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop', 
    'organic_stone': 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=600&auto=format&fit=crop', 
    'deep_ocean': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop'
};

const LAYOUT_OPTIONS = Object.values(SlideLayout);

const SCENARIO_CATEGORIES: { id: ScenarioCategory; label: string }[] = [
    { id: 'BUSINESS', label: '商业职场' },
    { id: 'EDUCATION', label: '教育培训' },
    { id: 'ACADEMIC', label: '学术科研' },
    { id: 'EVENT', label: '活动策划' },
    { id: 'CREATIVE', label: '创意设计' },
    { id: 'PERSONAL', label: '个人生活' },
];

interface WizardStepProps {
  isActive: boolean;
  title: string;
  children: React.ReactNode;
  onNext?: () => void;
  onBack?: () => void;
  nextLabel?: string;
  isNextDisabled?: boolean;
  fullWidth?: boolean;
}

const WizardStep: React.FC<WizardStepProps> = ({ isActive, title, children, onNext, onBack, nextLabel = "下一步", isNextDisabled = false, fullWidth = false }) => {
  if (!isActive) return null;
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col h-full w-full">
      <div className="mb-4 flex items-center justify-between">
        <div><h2 className="text-2xl font-bold text-white mb-1">{title}</h2><div className="h-1 w-12 bg-blue-600 rounded"></div></div>
        {fullWidth && (<div className="flex gap-4">{onBack && <button onClick={onBack} className="text-zinc-400 hover:text-white text-sm">返回</button>}{onNext && (<button onClick={onNext} disabled={isNextDisabled} className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-zinc-200 disabled:opacity-50">{nextLabel} →</button>)}</div>)}
      </div>
      <div className={clsx("flex-1 overflow-y-auto custom-scrollbar", !fullWidth && "px-1 -mx-1")}>{children}</div>
      {!fullWidth && (<div className="mt-8 flex justify-between pt-6 border-t border-white/10">{onBack ? (<button onClick={onBack} className="text-zinc-400 hover:text-white px-4 py-2 text-sm">← 返回</button>) : <div></div>}{onNext && (<button onClick={onNext} disabled={isNextDisabled} className="bg-white text-black px-8 py-2 rounded-full font-bold text-sm hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">{nextLabel}<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></button>)}</div>)}
    </motion.div>
  );
};

function App() {
  const [view, setView] = useState<'landing' | 'app' | 'templates' | 'dashboard' | 'brand'>('landing');
  const [inWizard, setInWizard] = useState(true);
  const [wizardStep, setWizardStep] = useState<0 | 1 | 2 | 3>(0);
  const [creationMode, setCreationMode] = useState<'new' | 'import'>('new');
  const [topic, setTopic] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [slideCount, setSlideCount] = useState<number>(8);
  const [language, setLanguage] = useState<Language>('zh'); 
  const [contentLanguage, setContentLanguage] = useState<ContentLanguage>('zh'); 
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('pitch_deck_startup'); 
  const [activeCategory, setActiveCategory] = useState<ScenarioCategory>('BUSINESS');
  const [searchQuery, setSearchQuery] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [researchContent, setResearchContent] = useState<string>('');
  const [outline, setOutline] = useState<OutlineNode[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [isBrandPanelOpen, setIsBrandPanelOpen] = useState(false);
  const [brandSettings, setBrandSettings] = useState<BrandSettings | null>(null);
  
  // --- HISTORY STATE MANAGEMENT (UNDO/REDO) ---
  const [history, setHistory] = useState<SlideData[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  
  // Derived state for current slides
  const slides = history[historyIndex] || [];
  
  const setSlides = useCallback((action: SlideData[] | ((prev: SlideData[]) => SlideData[])) => {
      setHistory(prevHistory => {
          const currentSlides = prevHistory[historyIndex];
          const newSlides = typeof action === 'function' ? action(currentSlides) : action;
          
          // Don't push if nothing changed (shallow comparison for performance)
          if (currentSlides === newSlides) return prevHistory;

          const newHistory = prevHistory.slice(0, historyIndex + 1);
          newHistory.push(newSlides);
          
          // Limit history size to prevent memory leaks
          if (newHistory.length > 50) newHistory.shift();
          
          return newHistory;
      });
      // Need to update index after history updates. 
      // Using a functional update for setHistoryIndex to ensure it syncs with the new history length
      setHistoryIndex(prev => Math.min(prev + 1, 50)); 
  }, [historyIndex]);

  // Fix for setHistoryIndex syncing issue: actually we should calculate new index based on new history length.
  // Rewriting setSlides for safer synchronous-like behavior
  const handleSetSlides = (action: SlideData[] | ((prev: SlideData[]) => SlideData[])) => {
      const currentSlides = history[historyIndex];
      const newSlides = typeof action === 'function' ? action(currentSlides) : action;
      
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newSlides);
      if (newHistory.length > 50) newHistory.shift();
      
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
  };

  const undoSlides = () => {
      if (historyIndex > 0) setHistoryIndex(historyIndex - 1);
  };

  const redoSlides = () => {
      if (historyIndex < history.length - 1) setHistoryIndex(historyIndex + 1);
  };
  
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  // ---------------------------------------------

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [globalBackground, setGlobalBackground] = useState<string | null>(null);
  const [activeThemeId, setActiveThemeId] = useState<string>('swiss_bold');
  const [activeFont, setActiveFont] = useState<FontFamily | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [userTier, setUserTier] = useState<UserTier>(UserTier.FREE);
  const [showPricing, setShowPricing] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [credits, setCredits] = useState(100);
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);
  const [imagePromptEditor, setImagePromptEditor] = useState<{ isOpen: boolean, slideId: string, blockId?: string, currentPrompt: string } | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const onFullscreenChange = () => {
        if (!document.fullscreenElement) {
            setIsPresenting(false);
        }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isPresenting) return;
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
            e.preventDefault();
            setActiveSlideIndex(prev => Math.min(prev + 1, slides.length - 1));
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveSlideIndex(prev => Math.max(prev - 1, 0));
        } else if (e.key === 'Escape') {
            setIsPresenting(false);
            if (document.fullscreenElement) {
                document.exitFullscreen().catch(console.error);
            }
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPresenting, slides.length]);

  useEffect(() => { const config = getScenarioConfig(selectedScenarioId); if (config) setActiveThemeId(config.recommendedThemeId); }, [selectedScenarioId]);
  useEffect(() => { if (slides.length > 0 && slideRefs.current[activeSlideIndex]) slideRefs.current[activeSlideIndex]?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, [activeSlideIndex]);

  const filteredScenarios = useMemo(() => {
      let result = SCENARIOS;
      if (searchQuery) result = result.filter(s => s.label.toLowerCase().includes(searchQuery.toLowerCase()));
      else result = result.filter(s => s.category === activeCategory);
      return result;
  }, [activeCategory, searchQuery]);

  const handleStart = () => { setView('app'); setWizardStep(0); };
  const handleTemplates = () => { setView('templates'); };
  const handlePricing = () => { setShowPricing(true); };
  const handleDashboard = () => { setView('dashboard'); };
  const handleBrand = () => { setIsBrandPanelOpen(true); };
  const handleUseTemplate = (template: Template) => { setSelectedTemplate(template); };
  const handleTemplateDetail = (template: Template) => { setSelectedTemplate(template); };
  const handleApplyBrand = (settings: BrandSettings) => { setBrandSettings(settings); setIsBrandPanelOpen(false); };
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (!file) return; setUploadedFileName(file.name); setTopic(file.name.replace(/\.(pptx|pdf|key)$/i, '')); setLoadingStep('解析结构...'); setIsGenerating(true); setTimeout(() => { setIsGenerating(false); setLoadingStep(''); }, 1500); };
  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (file) { const reader = new FileReader(); reader.onload = (event) => setGlobalBackground(event.target?.result as string); reader.readAsDataURL(file); } };

  const handleGenerateResearch = async () => {
      if (!topic.trim()) return;
      setIsGenerating(true); setLoadingStep('正在进行深度研究...');
      try { const content = await generateResearchArticle(topic, language); setResearchContent(content); setWizardStep(1); } 
      catch (e) { console.error(e); alert('生成失败'); } finally { setIsGenerating(false); }
  };

  const handleGenerateOutline = async () => {
    if (!researchContent.trim()) return;
    setIsGenerating(true); setLoadingStep('构建逻辑大纲...');
    try { const outlineData = await generateOutline(topic, researchContent, slideCount, language, creationMode === 'import'); setOutline(outlineData); setWizardStep(2); }
    catch (e) { console.error(e); alert('生成失败'); } finally { setIsGenerating(false); }
  };

  const handleGenerateSlides = async () => {
    setInWizard(false); setIsGenerating(true); handleSetSlides([]); setLoadingStep('应用智能场景模版...');
    setTimeout(() => {
        try { const fastSlides = generateFastPresets(outline, selectedScenarioId, contentLanguage, topic, creationMode === 'import'); handleSetSlides(fastSlides); setActiveSlideIndex(0); setLoadingStep(''); }
        catch (error) { console.error(error); alert("生成失败"); setInWizard(true); } finally { setIsGenerating(false); }
    }, 800);
  };

  const handleRegenerateLayout = async () => {
    if (activeSlideIndex === -1) return;
    const slide = slides[activeSlideIndex];
    if (credits < 20) return alert("金币不足");
    setCredits(prev => prev - 20); setIsGenerating(true); setLoadingStep("AI 重绘版式...");
    try { const newSlideData = await regenerateSlide(slide, activeThemeId, topic); handleSetSlides(prev => prev.map((s, i) => i === activeSlideIndex ? newSlideData : s)); }
    catch (e) { console.error(e); alert("重绘失败"); } finally { setIsGenerating(false); }
  };

  const generateSingleImage = async (slideIndex: number, prompt: string, targetId: string, isBlock: boolean = false) => {
      if (credits < 10) return alert("金币不足");
      setCredits(prev => prev - 10); setIsGenerating(true); setLoadingStep("渲染中...");
      try {
        const newUrl = await generateNanoImage(prompt, activeThemeId, aspectRatio);
        handleSetSlides(prev => prev.map((slide, idx) => {
            if (idx !== slideIndex) return slide;
            if (isBlock && slide.contentBlocks) {
                const newBlocks = slide.contentBlocks.map(block => block.id === targetId ? { ...block, imageUrl: newUrl, visualPrompt: prompt } : block);
                return { ...slide, contentBlocks: newBlocks };
            }
            return { ...slide, imageUrl: newUrl, visualPrompt: prompt };
        }));
      } catch (e) { alert("生成失败"); } finally { setIsGenerating(false); }
  };

  const handleGenerateImage = async (index: number, blockId?: string, specificPrompt?: string) => {
      const slide = slides[index];
      if (blockId) await generateSingleImage(index, specificPrompt || slide.visualPrompt, blockId, true);
      else { if (slide.imageUrl && !window.confirm(`重新生成?`)) return; await generateSingleImage(index, specificPrompt || slide.visualPrompt, slide.id, false); }
  };

  const handleBatchGenerateImages = async () => {
      const cost = 50; if (credits < cost) return alert("积分不足"); if (!window.confirm(`全套渲染需 ${cost} 积分?`)) return;
      setCredits(prev => prev - cost); setIsGenerating(true); setLoadingStep("批量渲染中...");
      setTimeout(() => { setIsGenerating(false); alert("任务已提交"); }, 2000);
  };

  const unlockVip = () => { setIsGenerating(true); setTimeout(() => { setIsGenerating(false); setUserTier(UserTier.VIP); setShowPricing(false); setCredits(prev => prev + 3000); alert("欢迎加入 NanoPPT 专业版！"); }, 1500); };
  const handleUpdateChartData = (newData: NonNullable<SlideData['chartData']>) => { if (!editingSlideId) return; handleSetSlides(prev => prev.map(slide => slide.id === editingSlideId ? { ...slide, chartData: newData } : slide)); setEditingSlideId(null); };
  
  const handleLayoutChange = (newLayout: SlideLayout) => {
    if (activeSlideIndex === -1) return;
    handleSetSlides(prev => prev.map((s, i) => {
        if (i !== activeSlideIndex) return s;
        const needsBlocks = [SlideLayout.CARD_GRID, SlideLayout.BENTO_BOX, SlideLayout.GALLERY_WALL].includes(newLayout);
        let updatedContentBlocks = s.contentBlocks;
        if (needsBlocks && (!updatedContentBlocks || updatedContentBlocks.length === 0)) {
            const sourcePoints = (s.bulletPoints && s.bulletPoints.length > 0) ? s.bulletPoints : [s.subtitle || "Key 1", "Key 2", "Key 3", "Key 4"];
            updatedContentBlocks = sourcePoints.slice(0, 4).map((pt, idx) => ({ id: `auto-${Date.now()}-${idx}`, title: `Point ${idx + 1}`, body: pt, visualPrompt: s.visualPrompt, imageUrl: s.imageUrl }));
        }
        return { ...s, layout: newLayout, contentBlocks: updatedContentBlocks };
    }));
  };
  
  const handleSlideUpdate = (updatedSlide: SlideData) => {
      handleSetSlides(prev => prev.map(s => s.id === updatedSlide.id ? updatedSlide : s));
  };
  
  const handleUpdateSlideText = (field: 'title' | 'subtitle', value: string) => { if (activeSlideIndex === -1) return; handleSetSlides(prev => prev.map((s, i) => i === activeSlideIndex ? { ...s, [field]: value } : s)); };
  
  const handleUpdateBulletPoint = (index: number, value: string) => {
    if (activeSlideIndex === -1) return;
    handleSetSlides(prev => prev.map((s, i) => {
      if (i !== activeSlideIndex) return s;
      const newPoints = [...(s.bulletPoints || [])];
      newPoints[index] = value;
      return { ...s, bulletPoints: newPoints };
    }));
  };

  const handleUpdateContentBlock = (blockId: string, field: 'title' | 'body', value: string) => {
    if (activeSlideIndex === -1) return;
    handleSetSlides(prev => prev.map((s, i) => {
        if (i !== activeSlideIndex) return s;
        const newBlocks = (s.contentBlocks || []).map(b => 
            b.id === blockId ? { ...b, [field]: value } : b
        );
        return { ...s, contentBlocks: newBlocks };
    }));
  };

  const handleToggleDataAnalysis = () => {
      if (activeSlideIndex === -1) return;
      const slide = slides[activeSlideIndex];
      if (slide.chartData) handleSetSlides(prev => prev.map((s, i) => i === activeSlideIndex ? { ...s, chartData: undefined } : s));
      else {
          const isTrend = (slide.title + (slide.bulletPoints?.join('') || '')).match(/(增长|趋势|growth)/i);
          const newChartData = { type: isTrend ? 'area' : 'bar', keys: ['value'], data: [ { name: 'Q1', value: 30 }, { name: 'Q2', value: 45 }, { name: 'Q3', value: 60 }, { name: 'Q4', value: 80 } ] };
          let newLayout = slide.layout;
          if (![SlideLayout.SPLIT_CONTENT, SlideLayout.CARD_GRID, SlideLayout.BENTO_BOX, SlideLayout.CHART_FOCUS].includes(slide.layout)) newLayout = SlideLayout.CHART_FOCUS;
          handleSetSlides(prev => prev.map((s, i) => i === activeSlideIndex ? { ...s, chartData: newChartData as any, layout: newLayout } : s));
      }
  };

  const openImagePromptEditor = (index: number, blockId?: string, currentPrompt?: string) => {
      const slide = slides[index];
      let initialValue = currentPrompt;
      if (!initialValue) {
          if (blockId && slide.contentBlocks) { const block = slide.contentBlocks.find(b => b.id === blockId); if (block) initialValue = `${block.title} ${block.body}`; } 
          else initialValue = `${slide.title} ${slide.subtitle || ''}`; 
      }
      setImagePromptEditor({ isOpen: true, slideId: slide.id, blockId, currentPrompt: initialValue || "" });
  };

  const handleSaveImagePrompt = async (newPrompt: string, shouldRegenerate: boolean) => {
      if (!imagePromptEditor) return;
      const { blockId, slideId } = imagePromptEditor;
      const slideIndex = slides.findIndex(s => s.id === slideId);
      handleSetSlides(prev => prev.map((slide, idx) => {
          if (idx !== slideIndex) return slide;
          if (blockId && slide.contentBlocks) {
              const newBlocks = slide.contentBlocks.map(block => block.id === blockId ? { ...block, visualPrompt: newPrompt } : block);
              return { ...slide, contentBlocks: newBlocks };
          }
          return { ...slide, visualPrompt: newPrompt };
      }));
      setImagePromptEditor(null);
      if (shouldRegenerate) { if (blockId) await generateSingleImage(slideIndex, newPrompt, blockId, true); else await generateSingleImage(slideIndex, newPrompt, slides[slideIndex].id, false); }
  };

  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-black">
        <Navbar onStart={handleStart} onTemplates={handleTemplates} onPricing={handlePricing} />
        <Hero onStart={handleStart} />
        <TrustBar />
        <FeatureShowcase />
        <CTASection onStart={handleStart} />
        <Footer onTemplates={handleTemplates} onPricing={handlePricing} />
      </div>
    );
  }

  if (view === 'templates') {
    return (
      <div className="min-h-screen bg-black">
        <Navbar onStart={handleStart} onTemplates={handleTemplates} onPricing={handlePricing} />
        <div className="pt-20">
          <TemplateGallery 
            onUseTemplate={handleUseTemplate} 
            onTemplateDetail={handleTemplateDetail}
            onBack={() => setView('landing')}
          />
        </div>
        <Footer onTemplates={handleTemplates} onPricing={handlePricing} />
      </div>
    );
  }

  if (view === 'dashboard') {
    return (
      <div className="min-h-screen bg-black">
        <Navbar onStart={handleStart} onTemplates={handleTemplates} onPricing={handlePricing} />
        <div className="pt-20">
          <Dashboard 
            onCreateBlank={handleStart}
            onUseTemplate={handleTemplates}
            onImportPPT={() => setView('app')}
          />
        </div>
        <Footer onTemplates={handleTemplates} onPricing={handlePricing} />
      </div>
    );
  }

  return (
    <div className="h-screen bg-nano-black text-white flex flex-col font-sans overflow-hidden">
      <header className="h-14 border-b border-nano-border flex items-center justify-between px-6 bg-zinc-950 z-50 shrink-0">
         <div className="flex items-center gap-4 cursor-pointer" onClick={() => setInWizard(true)}><h1 className="font-bold tracking-tight text-lg">NanoPPT</h1><span className="text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider bg-zinc-800 text-zinc-400">{userTier === UserTier.VIP ? '专业版' : '免费版'}</span></div>
         <div className="flex items-center gap-6">
             <div className="flex items-center bg-zinc-900 rounded-md p-0.5 border border-zinc-800">
                 <button onClick={() => setLanguage('zh')} className={clsx("px-2 py-0.5 text-[10px] font-bold rounded transition-all", language === 'zh' ? "bg-zinc-700 text-white" : "text-zinc-500")}>中</button>
                 <button onClick={() => setLanguage('en')} className={clsx("px-2 py-0.5 text-[10px] font-bold rounded transition-all", language === 'en' ? "bg-zinc-700 text-white" : "text-zinc-500")}>EN</button>
             </div>
             <div className="flex items-center gap-1.5 text-xs text-zinc-300 bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800"><span className="text-amber-500">🪙</span><span className="font-mono font-bold">{credits}</span></div>
             <div className="flex gap-2">
                 <button onClick={async () => {
                     setIsPresenting(true);
                     try {
                         await document.getElementById('presentation-fullscreen-mode')?.requestFullscreen();
                     } catch(e) {}
                 }} className="text-xs font-bold text-white bg-emerald-600 px-3 py-1.5 rounded hover:bg-emerald-500 flex items-center gap-1">
                     <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                     演示 (Present)
                 </button>
                 <button onClick={() => {
                     import('./services/exportToPptx').then(({ exportToPptx }) => {
                         exportToPptx(slides, topic);
                     });
                 }} className="text-xs font-bold text-white bg-blue-600 px-3 py-1.5 rounded hover:bg-blue-500 flex items-center gap-1" title="导出 PPTX">
                     <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                     PPTX
                 </button>
                 <button onClick={() => {
                     import('./services/exportToPdf').then(({ exportToPdf }) => {
                         exportToPdf(slideRefs.current, topic);
                     });
                 }} className="text-xs font-bold text-white bg-red-600 px-3 py-1.5 rounded hover:bg-red-500 flex items-center gap-1" title="导出 PDF">
                     PDF
                 </button>
             </div>
             {userTier !== UserTier.VIP && (<button onClick={() => setShowPricing(true)} className="text-xs font-bold text-black bg-white px-3 py-1.5 rounded hover:bg-zinc-200">升级会员</button>)}
         </div>
      </header>

      <div className="flex-1 relative overflow-hidden flex">
          {inWizard && (
             <div className="absolute inset-0 z-40 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6">
                <div className={clsx("w-full h-[90vh] flex overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 shadow-2xl relative transition-all duration-500", (wizardStep === 1 || wizardStep === 2) ? "max-w-[95vw]" : "max-w-5xl")}>
                    <div className="w-64 bg-zinc-950 p-8 border-r border-zinc-800 flex flex-col shrink-0">
                        <div className="space-y-6">
                            <div className={clsx("flex items-center gap-3", wizardStep >= 0 ? "text-white" : "text-zinc-600")}><div className="w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold">{wizardStep > 0 ? '✓' : '1'}</div><span className="text-sm font-bold">策划</span></div>
                            <div className={clsx("flex items-center gap-3", wizardStep >= 1 ? "text-white" : "text-zinc-600")}><div className="w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold">{wizardStep > 1 ? '✓' : '2'}</div><span className="text-sm font-bold">研究</span></div>
                            <div className={clsx("flex items-center gap-3", wizardStep >= 2 ? "text-white" : "text-zinc-600")}><div className="w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold">{wizardStep > 2 ? '✓' : '3'}</div><span className="text-sm font-bold">大纲</span></div>
                            <div className={clsx("flex items-center gap-3", wizardStep >= 3 ? "text-white" : "text-zinc-600")}><div className="w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold">4</div><span className="text-sm font-bold">模版</span></div>
                        </div>
                    </div>
                    <div className="flex-1 p-8 md:p-12 relative overflow-hidden bg-gradient-to-b from-zinc-900 to-zinc-950 flex flex-col">
                        <AnimatePresence mode="wait">
                            {wizardStep === 0 && (
                                <WizardStep key="step1" isActive={true} title="新建演示" onNext={handleGenerateResearch} isNextDisabled={!topic} nextLabel="开始研究">
                                    <div className="space-y-6 max-w-3xl">
                                        <div className="flex gap-4 mb-4"><button onClick={() => setCreationMode('new')} className={clsx("flex-1 py-3 border rounded-lg text-sm font-bold", creationMode === 'new' ? "bg-white text-black" : "text-zinc-400 border-zinc-700")}>✨ 全新创建</button><button onClick={() => setCreationMode('import')} className={clsx("flex-1 py-3 border rounded-lg text-sm font-bold", creationMode === 'import' ? "bg-white text-black" : "text-zinc-400 border-zinc-700")}>📂 导入文件解析</button></div>
                                        {creationMode === 'new' ? (
                                            <textarea value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="输入主题，例如：为一家初创AI公司制作商业计划书，突出核心团队和技术护城河..." className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl p-6 text-xl text-white min-h-[120px] resize-none" />
                                        ) : (
                                            <div className="w-full border-2 border-dashed border-zinc-700 rounded-xl p-8 flex flex-col items-center justify-center text-zinc-500 hover:border-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer bg-zinc-900/50 relative overflow-hidden">
                                                <svg className="w-8 h-8 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                                                <p className="text-sm font-medium">点击上传或拖拽文件到这里</p>
                                                <p className="text-xs mt-2 opacity-50">支持 .txt, .md 原生解析</p>
                                                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept=".txt,.md" onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        const reader = new FileReader();
                                                        reader.onload = (event) => {
                                                            const text = event.target?.result as string;
                                                            setTopic('基于文档：' + file.name + ' 生成演示');
                                                            setResearchContent(text.substring(0, 15000));
                                                            setTimeout(() => setWizardStep(1), 500); // jump to research
                                                        };
                                                        reader.readAsText(file);
                                                    }
                                                }} />
                                                {topic && topic.includes('基于文档') && <p className="text-emerald-500 text-xs mt-4 font-bold bg-emerald-900/40 px-3 py-1 rounded">✓ 已读取: {topic.split('：')[1]?.split(' ')[0]}</p>}
                                            </div>
                                        )}
                                    </div>
                                </WizardStep>
                            )}
                            {wizardStep === 1 && (<WizardStep key="stepResearch" isActive={true} title="AI 深度研究" onBack={() => setWizardStep(0)} onNext={handleGenerateOutline} nextLabel="生成大纲" fullWidth={true}><textarea value={researchContent} onChange={(e) => setResearchContent(e.target.value)} className="w-full h-full bg-transparent p-8 text-sm font-mono-dm text-zinc-300 resize-none focus:outline-none" /></WizardStep>)}
                            {wizardStep === 2 && (<WizardStep key="stepOutline" isActive={true} title="大纲优化" onBack={() => setWizardStep(1)} onNext={() => setWizardStep(3)} nextLabel="选模版" fullWidth={true}><OutlineEditor outline={outline} onUpdate={setOutline} language={language === 'zh' ? 'zh' : 'en'} /></WizardStep>)}
                            {wizardStep === 3 && (
                                <WizardStep key="step3" isActive={true} title="选择模版" onBack={() => setWizardStep(2)} onNext={handleGenerateSlides} nextLabel="生成">
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pb-12">
                                        {filteredScenarios.map(s => (
                                            <div key={s.id} onClick={() => setSelectedScenarioId(s.id)} className={clsx("cursor-pointer group relative flex flex-col gap-3 transition-all")}>
                                                <div className={clsx("relative aspect-video rounded-xl overflow-hidden border-2 transition-all shadow-sm group-hover:shadow-lg", selectedScenarioId === s.id ? "border-blue-500 ring-2 ring-blue-500/20" : "border-zinc-800 hover:border-zinc-600")}>
                                                    {s.thumbnail ? (
                                                        <img src={s.thumbnail} alt={s.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                                    ) : (
                                                        <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                                                            <span className="text-xs text-zinc-500">No Preview</span>
                                                        </div>
                                                    )}
                                                    {/* Selection Overlay */}
                                                    {selectedScenarioId === s.id && (
                                                        <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center backdrop-blur-[1px]">
                                                            <div className="bg-blue-600 text-white rounded-full p-2 shadow-lg"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg></div>
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <h3 className={clsx("text-sm font-bold transition-colors mb-1", selectedScenarioId === s.id ? "text-blue-400" : "text-zinc-200")}>{s.label}</h3>
                                                    <p className="text-[10px] text-zinc-500 line-clamp-2 leading-relaxed">{s.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </WizardStep>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
             </div>
          )}

          {!inWizard && (
              <div className="flex-1 flex w-full relative">
                  {isGenerating && (<div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80"><div className="w-16 h-16 border-4 border-blue-500 rounded-full animate-spin mb-6"></div><p>{loadingStep}</p></div>)}
                  <div className="flex-1 bg-zinc-900 flex flex-col relative overflow-hidden">
                      <div className="h-12 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-6 shrink-0 relative z-30 bg-opacity-95 backdrop-blur">
                          <div className="flex gap-3 items-center">
                              <button onClick={handleRegenerateLayout} className="text-xs text-blue-400 font-medium hover:text-blue-300 transition-colors flex items-center gap-1">
                                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                                  AI 重绘
                              </button>
                              <div className="h-4 w-px bg-zinc-800"></div>
                              <div className="flex bg-zinc-800 rounded p-0.5">
                                  <button onClick={undoSlides} disabled={!canUndo} className="p-1 hover:bg-zinc-700 rounded text-zinc-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors" title="撤销 (Undo)">
                                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" /></svg>
                                  </button>
                                  <div className="w-px bg-zinc-700 mx-0.5"></div>
                                  <button onClick={redoSlides} disabled={!canRedo} className="p-1 hover:bg-zinc-700 rounded text-zinc-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors" title="重做 (Redo)">
                                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6" /></svg>
                                  </button>
                              </div>
                              <div className="h-4 w-px bg-zinc-800"></div>
                              <button onClick={() => setInWizard(true)} className="text-xs text-zinc-400 hover:text-zinc-200">回到向导</button>
                              <div className="h-4 w-px bg-zinc-800"></div>
                              <button onClick={() => alert("目前运行于 AI Studio 云端，预设接入 Gemini 无服务器 API。未来将支持通过浏览器直接连接本地 http://localhost:11434 Ollama 实例和自定义 OpenAI Key 接入。")} className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                  大模型接入
                              </button>
                          </div>
                      </div>
                      <div className="flex-1 overflow-y-auto custom-scrollbar p-8 bg-nano-charcoal/50 flex flex-col items-center gap-12">
                          {slides.map((slide, index) => (
                             <div key={slide.id} ref={(el) => { slideRefs.current[index] = el; }} onClick={() => setActiveSlideIndex(index)} className={clsx("w-full max-w-6xl relative bg-black transition-all shrink-0 cursor-pointer", aspectRatio === '9:16' ? "aspect-[9/16] h-[80vh]" : "aspect-video", activeSlideIndex === index ? "ring-2 ring-blue-500" : "opacity-80")}>
                                 <SlideRenderer 
                                    slide={slide} 
                                    index={index} 
                                    total={slides.length} 
                                    isVip={userTier === UserTier.VIP} 
                                    brandStyle={activeThemeId} 
                                    aspectRatio={aspectRatio} 
                                    onEditChart={setEditingSlideId} 
                                    onGenerateImage={(blockId, prompt) => handleGenerateImage(index, blockId, prompt)} 
                                    onEditImagePrompt={(blockId, prompt) => openImagePromptEditor(index, blockId, prompt)} 
                                    globalBackground={globalBackground} 
                                    customFont={activeFont}
                                    onUpdate={handleSlideUpdate} 
                                />
                             </div>
                          ))}
                      </div>
                  </div>
                  <div className="w-80 bg-zinc-950 border-l border-nano-border flex flex-col shrink-0">
                      <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
                          <h2 className="text-sm font-bold text-white flex items-center gap-2">
                              <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                              全局设计设定
                          </h2>
                      </div>

                      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
                          {/* 一键优化 */}
                          <div className="mb-8">
                              <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                                  一键全局优化
                              </h3>
                              <div className="space-y-4">
                                  <div>
                                      <label className="text-[11px] text-zinc-400 mb-1.5 block">统一色彩主题 (Global Theme)</label>
                                      <select value={activeThemeId} onChange={(e) => setActiveThemeId(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-md p-2 text-xs focus:border-blue-500 outline-none text-zinc-200">
                                          {Object.values(THEMES).map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                      </select>
                                  </div>
                                  <div>
                                      <label className="text-[11px] text-zinc-400 mb-1.5 block">统一核心字体 (Global Typography)</label>
                                      <select value={activeFont || ''} onChange={(e) => setActiveFont(e.target.value as FontFamily)} className="w-full bg-zinc-900 border border-zinc-800 rounded-md p-2 text-xs focus:border-blue-500 outline-none text-zinc-200">
                                          {FONT_OPTIONS.map(f => <option key={f.label} value={f.value}>{f.label}</option>)}
                                      </select>
                                  </div>
                                  <button onClick={handleToggleDataAnalysis} className={clsx("w-full py-2.5 text-xs rounded-md border transition-colors flex items-center justify-center gap-2", slides[activeSlideIndex]?.chartData ? "bg-blue-600/20 border-blue-500 text-blue-400" : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800")}>
                                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                                      智能图表转换
                                  </button>
                              </div>
                          </div>
                          
                          {/* 智能排版库 */}
                          <div className="mb-8">
                              <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                                  智能版式库 (Smart Layouts)
                              </h3>
                              <div className="grid grid-cols-2 gap-2 mb-4">
                                  {LAYOUT_OPTIONS.map(l => (
                                      <button key={l} onClick={() => handleLayoutChange(l)} className={clsx("p-2.5 text-[10px] border rounded-md truncate transition-all text-left", slides[activeSlideIndex]?.layout === l ? "border-blue-500 bg-blue-900/20 text-blue-300" : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:bg-zinc-800/50 hover:text-zinc-200")}>
                                          {LAYOUT_NAMES_CN[l]}
                                      </button>
                                  ))}
                              </div>

                              {/* Variants Picker */}
                              {slides[activeSlideIndex] && (
                                  <div>
                                      <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                          排版变体 (Style Variants)
                                      </h3>
                                      <div className="grid grid-cols-2 gap-2">
                                          {getAvailableVariants(slides[activeSlideIndex].layout).map(v => (
                                              <button key={v} onClick={() => handleSetSlides(prev => prev.map((s, i) => i === activeSlideIndex ? { ...s, variant: v as any } : s))} className={clsx("p-2.5 text-[10px] border rounded-md truncate transition-all text-left", slides[activeSlideIndex]?.variant === v || (!slides[activeSlideIndex]?.variant && v === 'default') ? "border-blue-500 bg-blue-900/20 text-blue-300" : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:bg-zinc-800/50 hover:text-zinc-200")}>
                                                  {VARIANTS_CN[v] || v}
                                              </button>
                                          ))}
                                      </div>
                                  </div>
                              )}
                          </div>

                          {/* --- CONTENT EDITING SECTION --- */}
                          {slides[activeSlideIndex] && (
                              <div className="mb-6">
                                  <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                      当前页内容调整
                                  </h3>
                                  
                                  <div className="space-y-5">
                                    {/* Title & Subtitle */}
                                    <div className="space-y-2">
                                      <label className="text-[11px] text-zinc-400">标题 & 副标题</label>
                                      <input 
                                        value={slides[activeSlideIndex].title} 
                                        onChange={(e) => handleUpdateSlideText('title', e.target.value)} 
                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-md p-2.5 text-xs focus:border-blue-500 outline-none transition-colors border-l-2 border-l-blue-500"
                                        placeholder="标题" 
                                      />
                                      <textarea 
                                        value={slides[activeSlideIndex].subtitle || ''} 
                                        onChange={(e) => handleUpdateSlideText('subtitle', e.target.value)} 
                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-md p-2.5 text-xs h-16 resize-none focus:border-blue-500 outline-none transition-colors" 
                                        placeholder="副标题 / 描述"
                                      />
                                    </div>

                                    {/* Bullet Points (if any) */}
                                    {slides[activeSlideIndex].bulletPoints && slides[activeSlideIndex].bulletPoints.length > 0 && (
                                        <div className="space-y-2">
                                            <label className="text-[11px] text-zinc-400">列表项 ({slides[activeSlideIndex].bulletPoints.length})</label>
                                            {slides[activeSlideIndex].bulletPoints.map((bp, idx) => (
                                                <div key={idx} className="flex gap-2">
                                                    <span className="text-zinc-500 text-[10px] pt-3 font-mono">{idx + 1}.</span>
                                                    <textarea 
                                                        value={bp}
                                                        onChange={(e) => handleUpdateBulletPoint(idx, e.target.value)}
                                                        className="flex-1 bg-zinc-900 border border-zinc-800 rounded-md p-2.5 text-xs h-16 resize-none focus:border-blue-500 outline-none transition-colors"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Content Blocks (if any) */}
                                    {slides[activeSlideIndex].contentBlocks && slides[activeSlideIndex].contentBlocks.length > 0 && (
                                        <div className="space-y-2">
                                            <label className="text-[11px] text-zinc-400">内容卡片 ({slides[activeSlideIndex].contentBlocks.length})</label>
                                            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
                                                {slides[activeSlideIndex].contentBlocks.map((block) => (
                                                    <div key={block.id} className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg space-y-2 shadow-sm">
                                                        <div className="flex justify-between items-center mb-1">
                                                            <span className="text-[9px] text-zinc-500 font-mono uppercase bg-black/50 px-1.5 py-0.5 rounded">Block {block.id.split('-').pop()?.slice(0, 4)}</span>
                                                        </div>
                                                        <input 
                                                            value={block.title}
                                                            onChange={(e) => handleUpdateContentBlock(block.id, 'title', e.target.value)}
                                                            className="w-full bg-black/40 border border-zinc-700/50 rounded-md p-2 text-[11px] font-bold focus:border-blue-500 outline-none"
                                                            placeholder="卡片标题"
                                                        />
                                                        <textarea 
                                                            value={block.body}
                                                            onChange={(e) => handleUpdateContentBlock(block.id, 'body', e.target.value)}
                                                            className="w-full bg-black/40 border border-zinc-700/50 rounded-md p-2 text-xs h-20 resize-none focus:border-blue-500 outline-none leading-relaxed"
                                                            placeholder="卡片正文"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                  </div>
                              </div>
                          )}
                      </div>

                      <div className="p-4 border-t border-zinc-800 flex gap-3 flex-col bg-zinc-900/50">
                           <button onClick={() => {
                               import('./services/exportToImage').then(({ exportToLongImage }) => {
                                   exportToLongImage(slideRefs.current, topic);
                               });
                           }} className="w-full text-xs font-bold text-white bg-indigo-600/90 py-2.5 rounded-md hover:bg-indigo-500 flex justify-center items-center gap-2 transition-colors border border-indigo-500">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                              拼长图导出 (iSlide Mode)
                           </button>
                      </div>
                  </div>
              </div>
          )}
      </div>
      {imagePromptEditor && <ImagePromptEditor initialPrompt={imagePromptEditor.currentPrompt} onSave={handleSaveImagePrompt} onCancel={() => setImagePromptEditor(null)} />}
      {editingSlideId && <ChartEditor initialData={slides.find(s => s.id === editingSlideId)?.chartData!} onSave={handleUpdateChartData} onCancel={() => setEditingSlideId(null)} />}
      {showPricing && <Pricing currentTier={userTier} onUpgrade={unlockVip} onClose={() => setShowPricing(false)} />}
      
      {/* Fullscreen Presentation Mode */}
      {isPresenting && slides.length > 0 && (
          <div id="presentation-fullscreen-mode" className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
              <div className={clsx("w-full relative shadow-2xl shadow-black", aspectRatio === '9:16' ? "max-h-[100vh] aspect-[9/16]" : "max-w-[100vw] aspect-video")}>
                  <SlideRenderer 
                      slide={slides[activeSlideIndex]} 
                      index={activeSlideIndex} 
                      total={slides.length} 
                      isVip={true} 
                      brandStyle={activeThemeId} 
                      aspectRatio={aspectRatio} 
                      onEditChart={() => {}} 
                      globalBackground={globalBackground} 
                      customFont={activeFont}
                      onUpdate={() => {}} 
                  />
                  
                  {/* Presentation Controls HUD (auto-hides in true fullscreen by pointer-events-none but let's keep it minimal) */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 opacity-0 hover:opacity-100 transition-opacity">
                      <button onClick={(e) => { e.stopPropagation(); setActiveSlideIndex(prev => Math.max(prev - 1, 0)); }} className="bg-black/50 backdrop-blur text-white px-4 py-2 rounded-full border border-white/10 hover:bg-black/80">
                          &larr; Prev
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); setIsPresenting(false); if(document.fullscreenElement) document.exitFullscreen(); }} className="bg-red-500/80 backdrop-blur text-white px-4 py-2 rounded-full hover:bg-red-500">
                          Exit
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); setActiveSlideIndex(prev => Math.min(prev + 1, slides.length - 1)); }} className="bg-black/50 backdrop-blur text-white px-4 py-2 rounded-full border border-white/10 hover:bg-black/80">
                          Next &rarr;
                      </button>
                  </div>
              </div>
          </div>
      )}
      {selectedTemplate && (
        <TemplateDetail 
          template={selectedTemplate}
          onClose={() => setSelectedTemplate(null)}
          onUse={() => { setSelectedTemplate(null); handleStart(); }}
        />
      )}
      <BrandPanel
        isOpen={isBrandPanelOpen}
        onClose={() => setIsBrandPanelOpen(false)}
        onApply={handleApplyBrand}
        initialSettings={brandSettings || undefined}
      />
    </div>
  );
}
export default App;
