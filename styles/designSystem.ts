
import { ThemeConfig, ScenarioConfig } from "../types";

// The "Nano Master Series" Style Database
export const THEMES: Record<string, ThemeConfig> = {
  onyx_swiss: {
    id: 'onyx_swiss',
    name: '极简艺术白 (Minimalist Art White)',
    colors: { 
        background: '#050505', 
        textPrimary: '#ffffff', 
        textSecondary: '#a1a1aa', 
        accent: '#ef4444', // Red accent for the swiss bars
        border: '#ffffff',  // White borders for boxes
        // High contrast Monochrome with Red accent
        chartPalette: ['#ffffff', '#ef4444', '#a1a1aa', '#52525b', '#27272a'] 
    },
    fontHeading: 'font-sans-inter', // Needs to be Inter Black/ExtraBold
    fontBody: 'font-sans-inter',    
    borderRadius: 'rounded-none', layoutDensity: 'compact', vibe: 'minimal',
    animation: 'slide', blurStrength: 'none', decoration: 'grid-lines',
    imageStylePrompt: "swiss graphic design style, black and white photography, bold typography, grid layout, minimalist interface, high contrast, editorial design"
  },
  urban_brutalist: {
    id: 'urban_brutalist',
    name: '先锋建筑红 (Avant-Garde Red)',
    colors: { 
        background: '#000000', 
        textPrimary: '#ffffff', 
        textSecondary: '#a3a3a3', 
        accent: '#dc2626', 
        border: '#333333',
        // High contrast, aggressive red against monochrome
        chartPalette: ['#dc2626', '#ffffff', '#737373', '#404040', '#171717'] 
    },
    fontHeading: 'font-serif-playfair',
    fontBody: 'font-tech-space',
    borderRadius: 'rounded-none', layoutDensity: 'compact', vibe: 'industrial',
    animation: 'slide', blurStrength: 'none', decoration: 'grid-lines',
    imageStylePrompt: "black and white urban photography, brutalist architecture, raw concrete textures, high contrast, red accents"
  },
  swiss_bold: {
    id: 'swiss_bold',
    name: '金融黑金 (Financial Black & Gold)',
    colors: { 
        background: '#09090b', 
        textPrimary: '#ffffff', 
        textSecondary: '#d4af37', 
        accent: '#d4af37', 
        border: '#27272a',
        // Pure grayscale precision
        chartPalette: ['#d4af37', '#ffffff', '#a1a1aa', '#52525b', '#27272a']
    },
    fontHeading: 'font-sans-inter',
    fontBody: 'font-sans-inter',
    borderRadius: 'rounded-none', layoutDensity: 'compact', vibe: 'minimal',
    animation: 'fade', blurStrength: 'none', decoration: 'none',
    imageStylePrompt: "swiss graphic design style, luxury gold elements, high-end business meeting, clean studio lighting"
  },
  sport_impact: {
    id: 'sport_impact',
    name: '活力竞技绿 (Vibrant Sports Green)',
    colors: { 
        background: '#050505', 
        textPrimary: '#ffffff', 
        textSecondary: '#525252', 
        accent: '#00ff41', 
        border: '#262626',
        // Neon green energy against dark
        chartPalette: ['#00ff41', '#ffffff', '#22c55e', '#15803d', '#14532d']
    },
    fontHeading: 'font-tech-space', 
    fontBody: 'font-mono-dm',
    borderRadius: 'rounded-sm', layoutDensity: 'compact', vibe: 'cyber',
    animation: 'glitch', blurStrength: 'sm', decoration: 'noise',
    imageStylePrompt: "sports photography, stadium lights, motion blur, high grain texture, dramatic contrast, neon green glitch"
  },
  acid_grid: {
    id: 'acid_grid',
    name: '科技元宇宙 (Metaverse Tech)', 
    colors: { 
        background: '#0c0a09', 
        textPrimary: '#e7e5e4', 
        textSecondary: '#78716c', 
        accent: '#d946ef', 
        border: '#44403c',
        // Y2K vaporwave palette
        chartPalette: ['#d946ef', '#8b5cf6', '#3b82f6', '#06b6d4', '#2dd4bf']
    },
    fontHeading: 'font-tech-space',
    fontBody: 'font-mono-dm',
    borderRadius: 'rounded-md', layoutDensity: 'spacious', vibe: 'tech',
    animation: 'reveal', blurStrength: 'none', decoration: 'grid-lines',
    imageStylePrompt: "3d abstract metallic shapes, iridescent chrome, liquid metal, dark background, retro-futurism, grid patterns, wireframe render, y2k aesthetic"
  },
  velvet_noir: {
    id: 'velvet_noir',
    name: '奢侈品丝绒 (Luxury Velvet Noir)',
    colors: { 
        background: '#0f0a0a', 
        textPrimary: '#eaddcf', 
        textSecondary: '#8d786b', 
        accent: '#9a3412', 
        border: '#291d19',
        // Warm luxury tones: Bronze, Gold, Deep Brown
        chartPalette: ['#9a3412', '#eaddcf', '#c2410c', '#fdba74', '#7c2d12']
    },
    fontHeading: 'font-serif-playfair',
    fontBody: 'font-serif-lora',
    borderRadius: 'rounded-sm', layoutDensity: 'spacious', vibe: 'fashion',
    animation: 'fade', blurStrength: 'xl', decoration: 'ink-wash',
    imageStylePrompt: "luxury perfume commercial, deep shadows, warm spotlight, copper textures, silk fabric, cinematic mystery"
  },
  industrial_zen: {
    id: 'industrial_zen',
    name: '工程重灰 (Engineering Heavy Slate)',
    colors: { 
        background: '#18181b', 
        textPrimary: '#f4f4f5', 
        textSecondary: '#52525b', 
        accent: '#d4d4d8', 
        border: '#27272a',
        // Concrete and Steel tones
        chartPalette: ['#d4d4d8', '#a1a1aa', '#71717a', '#52525b', '#3f3f46']
    },
    fontHeading: 'font-sans-inter', 
    fontBody: 'font-sans-inter',
    borderRadius: 'rounded-none', layoutDensity: 'spacious', vibe: 'minimal',
    animation: 'slide', blurStrength: 'none', decoration: 'geometric',
    imageStylePrompt: "minimalist interior design, dark grey walls, concrete, soft diffused light, architectural photography, symmetry"
  },
  midnight_gradient: {
    id: 'midnight_gradient',
    name: '前沿科技紫 (Frontier Tech Purple)',
    colors: { 
        background: '#020617', 
        textPrimary: '#f8fafc', 
        textSecondary: '#64748b', 
        accent: '#38bdf8', 
        border: '#1e293b', 
        gradient: 'linear-gradient(to bottom right, #020617, #1e1b4b)',
        // Deep Space Aurora
        chartPalette: ['#38bdf8', '#818cf8', '#c084fc', '#e879f9', '#22d3ee']
    },
    fontHeading: 'font-sans-inter',
    fontBody: 'font-sans-inter',
    borderRadius: 'rounded-2xl', layoutDensity: 'spacious', vibe: 'tech',
    animation: 'zoom', blurStrength: 'xl', decoration: 'none',
    imageStylePrompt: "abstract aurora borealis, deep blue and purple gradients, glass texture, ethereal, 8k resolution wallpaper"
  },
  editorial_vogue: {
    id: 'editorial_vogue',
    name: '传媒纪实风 (Media & Editorial)',
    colors: { 
        background: '#1c1917', 
        textPrimary: '#e7e5e4', 
        textSecondary: '#a8a29e', 
        accent: '#d6d3d1', 
        border: '#44403c',
        // Muted earth fashion tones
        chartPalette: ['#d6d3d1', '#a8a29e', '#78716c', '#57534e', '#44403c']
    },
    fontHeading: 'font-serif-playfair',
    fontBody: 'font-sans-inter',
    borderRadius: 'rounded-none', layoutDensity: 'spacious', vibe: 'fashion',
    animation: 'reveal', blurStrength: 'none', decoration: 'none',
    imageStylePrompt: "high fashion photography, model in trench coat, muted earth tones, studio background, grain texture, editorial layout"
  },
  guardian_warm: {
    id: 'guardian_warm',
    name: '教育人文暖白 (Edu Humanist Warmth)',
    colors: { 
        background: '#27272a', 
        textPrimary: '#fff7ed', 
        textSecondary: '#d6d3d1', 
        accent: '#fbbf24', 
        border: '#3f3f46',
        // Amber, Warm Grey, Off-white
        chartPalette: ['#fbbf24', '#d97706', '#fff7ed', '#b45309', '#78350f']
    },
    fontHeading: 'font-sans-inter',
    fontBody: 'font-serif-lora',
    borderRadius: 'rounded-xl', layoutDensity: 'compact', vibe: 'classic',
    animation: 'fade', blurStrength: 'sm', decoration: 'none',
    imageStylePrompt: "documentary photography, warm sunlight, human faces, emotional connection, cinematic lighting, shallow depth of field"
  },
  crimson_minimal: {
    id: 'crimson_minimal',
    name: '快消鲜活红 (FMCG Vivid Red)',
    colors: { 
        background: '#ffffff', 
        textPrimary: '#000000', 
        textSecondary: '#525252', 
        accent: '#dc2626', 
        border: '#e5e5e5',
        // Strong Red on White
        chartPalette: ['#dc2626', '#171717', '#991b1b', '#525252', '#d4d4d4']
    },
    fontHeading: 'font-tech-space',
    fontBody: 'font-sans-inter',
    borderRadius: 'rounded-none', layoutDensity: 'spacious', vibe: 'fashion',
    animation: 'slide', blurStrength: 'none', decoration: 'geometric',
    imageStylePrompt: "minimalist fashion shoot, white background, model wearing red, sharp shadows, avant-garde composition"
  },
  organic_stone: {
    id: 'organic_stone',
    name: '农业生态绿 (Eco Agriculture Green)',
    colors: { 
        background: '#292524', 
        textPrimary: '#fafaf9', 
        textSecondary: '#a8a29e', 
        accent: '#84cc16', 
        border: '#44403c',
        // Moss, Stone, Earth
        chartPalette: ['#84cc16', '#fafaf9', '#65a30d', '#a8a29e', '#57534e']
    },
    fontHeading: 'font-serif-lora',
    fontBody: 'font-sans-inter',
    borderRadius: 'rounded-lg', layoutDensity: 'spacious', vibe: 'nature',
    animation: 'fade', blurStrength: 'md', decoration: 'noise',
    imageStylePrompt: "macro photography of stone texture, moss, dark nature, moody lighting, organic patterns, earth tones"
  },
  deep_ocean: {
    id: 'deep_ocean',
    name: '医疗净化蓝 (Medical Pure Blue)',
    colors: { 
        background: '#082f49', 
        textPrimary: '#f0f9ff', 
        textSecondary: '#7dd3fc', 
        accent: '#38bdf8', 
        border: '#0c4a6e',
        // Oceanic depths
        chartPalette: ['#38bdf8', '#0ea5e9', '#0284c7', '#0369a1', '#075985']
    },
    fontHeading: 'font-sans-inter',
    fontBody: 'font-sans-inter',
    borderRadius: 'rounded-2xl', layoutDensity: 'spacious', vibe: 'nature',
    animation: 'zoom', blurStrength: 'xl', decoration: 'ink-wash',
    imageStylePrompt: "clean laboratory environment, blue lighting, medical equipment, scientific research, professional and sterile"
  },

  // --- NEW SAAS THEMES (Beautiful.ai / Dokie.ai inspired) ---
  nordic_light: {
    id: 'nordic_light',
    name: '北欧极简光 (Nordic Light)',
    colors: { 
        background: '#f5f5f4', 
        textPrimary: '#1c1917', 
        textSecondary: '#78716c', 
        accent: '#2563eb', 
        border: '#e7e5e4',
        chartPalette: ['#2563eb', '#0891b2', '#06b6d4', '#6366f1', '#3b82f6']
    },
    fontHeading: 'font-sans-inter',
    fontBody: 'font-sans-inter',
    borderRadius: 'rounded-xl', layoutDensity: 'spacious', vibe: 'minimal',
    animation: 'fade', blurStrength: 'none', decoration: 'none',
    imageStylePrompt: "scandinavian design, clean white background, soft natural light, minimal furniture, serene workspace, nordic aesthetic"
  },
  tech_blueprint: {
    id: 'tech_blueprint',
    name: '科技蓝图 (Tech Blueprint)',
    colors: { 
        background: '#0f172a', 
        textPrimary: '#e2e8f0', 
        textSecondary: '#94a3b8', 
        accent: '#38bdf8', 
        border: '#1e293b',
        chartPalette: ['#38bdf8', '#3b82f6', '#818cf8', '#0ea5e9', '#0284c7']
    },
    fontHeading: 'font-tech-space',
    fontBody: 'font-mono-dm',
    borderRadius: 'rounded-md', layoutDensity: 'spacious', vibe: 'tech',
    animation: 'reveal', blurStrength: 'md', decoration: 'grid-lines',
    imageStylePrompt: "blueprint technical drawing, wireframe, engineering schematic, glowing blue lines, dark background, isometric 3d diagram"
  },
  warm_minimal: {
    id: 'warm_minimal',
    name: '暖色极简 (Warm Minimal)',
    colors: { 
        background: '#fafaf9', 
        textPrimary: '#292524', 
        textSecondary: '#a8a29e', 
        accent: '#d97706', 
        border: '#e7e5e4',
        chartPalette: ['#d97706', '#f59e0b', '#fbbf24', '#ea580c', '#92400e']
    },
    fontHeading: 'font-serif-playfair',
    fontBody: 'font-serif-lora',
    borderRadius: 'rounded-lg', layoutDensity: 'spacious', vibe: 'classic',
    animation: 'fade', blurStrength: 'sm', decoration: 'none',
    imageStylePrompt: "warm sunset lighting, terracotta textures, linen fabric, artisan workspace, soft shadows, boutique interior"
  },
  bold_gradient: {
    id: 'bold_gradient',
    name: '大胆渐变 (Bold Gradient)',
    colors: { 
        background: '#09090b', 
        textPrimary: '#fafafa', 
        textSecondary: '#a1a1aa', 
        accent: '#a855f7', 
        border: '#27272a',
        gradient: 'linear-gradient(135deg, #09090b 0%, #1e1b4b 50%, #312e81 100%)',
        chartPalette: ['#a855f7', '#ec4899', '#6366f1', '#f43f5e', '#d946ef']
    },
    fontHeading: 'font-tech-space',
    fontBody: 'font-sans-inter',
    borderRadius: 'rounded-2xl', layoutDensity: 'spacious', vibe: 'tech',
    animation: 'zoom', blurStrength: 'xl', decoration: 'none',
    imageStylePrompt: "vibrant gradient, purple to pink, modern abstract, glassmorphism, neon glow, dark cosmic background"
  }
};

/**
 * Returns the theme config for a given style ID.
 * Falls back to Urban Brutalist if not found.
 */
export const getThemeForStyle = (styleId: string): ThemeConfig => {
  return THEMES[styleId] || THEMES['urban_brutalist'];
};

// --- SCENARIO MAPPING (BEAUTIFUL.AI INSPIRED) ---
// High-quality templates with cover thumbnails

export const SCENARIOS: ScenarioConfig[] = [
  // 1. BUSINESS (Commercial & Corporate)
  {
    id: 'pitch_deck_startup',
    label: '创业融资路演 (Pitch Deck)',
    description: '经典的硅谷风格融资演示，包含痛点、解决方案、市场规模与商业模式。',
    thumbnail: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600&auto=format&fit=crop',
    category: 'BUSINESS',
    recommendedThemeId: 'midnight_gradient',
    layoutStrategy: 'visual_heavy',
    visualKeywords: 'rocket launch, future technology, unicorn, innovation'
  },
  {
    id: 'marketing_strategy',
    label: '市场营销策略 (Marketing Plan)',
    description: '涵盖目标受众、SWOT 分析、营销渠道与预算规划的综合方案。',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop',
    category: 'BUSINESS',
    recommendedThemeId: 'acid_grid',
    layoutStrategy: 'data_heavy',
    visualKeywords: 'social media, target audience, megaphone, growth chart'
  },
  {
    id: 'quarterly_business_review',
    label: '季度业务回顾 (QBR)',
    description: '专业的数据驱动型报告，展示KPI达成情况、关键里程碑与下季度目标。',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
    category: 'BUSINESS',
    recommendedThemeId: 'swiss_bold',
    layoutStrategy: 'data_heavy',
    visualKeywords: 'financial growth, bar chart, meeting room, success'
  },
  {
    id: 'sales_proposal_b2b',
    label: 'B2B 销售提案 (Sales Proposal)',
    description: '针对企业客户的解决方案提案，强调价值主张、案例研究与服务承诺。',
    thumbnail: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=600&auto=format&fit=crop',
    category: 'BUSINESS',
    recommendedThemeId: 'onyx_swiss',
    layoutStrategy: 'balanced',
    visualKeywords: 'handshake, partnership, contract, office building'
  },
  {
    id: 'project_status_report',
    label: '项目进度报告 (Status Report)',
    description: '清晰展示项目时间轴、风险评估、资源分配与下一步计划。',
    thumbnail: 'https://images.unsplash.com/photo-1507537297725-24a1c43c5e7e?q=80&w=600&auto=format&fit=crop',
    category: 'BUSINESS',
    recommendedThemeId: 'industrial_zen',
    layoutStrategy: 'text_heavy',
    visualKeywords: 'kanban board, timeline, checklist, engineering'
  },

  // 2. EDUCATION & HR
  {
    id: 'employee_handbook',
    label: '新员工入职手册 (Onboarding)',
    description: '介绍公司文化、价值观、福利政策与团队结构的温馨指南。',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop',
    category: 'EDUCATION',
    recommendedThemeId: 'guardian_warm',
    layoutStrategy: 'balanced',
    visualKeywords: 'diverse team, welcome, high five, office culture'
  },
  {
    id: 'training_workshop',
    label: '培训工作坊 (Workshop)',
    description: '互动性强的培训课件，包含学习目标、核心概念拆解与实战练习。',
    thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b955?q=80&w=600&auto=format&fit=crop',
    category: 'EDUCATION',
    recommendedThemeId: 'sport_impact',
    layoutStrategy: 'creative_grid',
    visualKeywords: 'whiteboard, brainstorming, sticky notes, lightbulb'
  },
  {
    id: 'online_course_edu',
    label: '在线课程课件 (Online Course)',
    description: '适用于网课录制的清晰版式，强调知识点总结与图解说明。',
    thumbnail: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=600&auto=format&fit=crop',
    category: 'EDUCATION',
    recommendedThemeId: 'swiss_bold',
    layoutStrategy: 'visual_heavy',
    visualKeywords: 'laptop learning, coffee, notebook, study'
  },

  // 3. CREATIVE & DESIGN
  {
    id: 'creative_portfolio',
    label: '作品集/案例展示 (Portfolio)',
    description: '以视觉为核心，大图展示设计作品、摄影或艺术项目的画廊风格。',
    thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop',
    category: 'CREATIVE',
    recommendedThemeId: 'editorial_vogue',
    layoutStrategy: 'visual_heavy',
    visualKeywords: 'art gallery, minimalism, magazine spread, aesthetic'
  },
  {
    id: 'brand_guidelines',
    label: '品牌视觉规范 (Brand Guidelines)',
    description: '规范Logo使用、色彩体系、字体排印与品牌调性的专业文档。',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-d09347e0b7a9?q=80&w=600&auto=format&fit=crop',
    category: 'CREATIVE',
    recommendedThemeId: 'swiss_bold',
    layoutStrategy: 'balanced',
    visualKeywords: 'pantone chips, typography, grid system, design tools'
  },
  {
    id: 'social_media_kit',
    label: '社交媒体传播方案 (Social Media)',
    description: '展示社交媒体排期、内容策略、网红合作与视觉风格。',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600&auto=format&fit=crop',
    category: 'CREATIVE',
    recommendedThemeId: 'acid_grid',
    layoutStrategy: 'visual_heavy',
    visualKeywords: 'instagram interface, mobile phone, likes, hashtags'
  },

  // 4. EVENT
  {
    id: 'product_launch_event',
    label: '新品发布会 (Product Launch)',
    description: '极具冲击力的发布演示，聚焦产品亮点、技术革新与市场期待。',
    thumbnail: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=600&auto=format&fit=crop',
    category: 'EVENT',
    recommendedThemeId: 'midnight_gradient',
    layoutStrategy: 'visual_heavy',
    visualKeywords: 'stage spotlight, reveal, futuristic product, audience'
  },
  {
    id: 'conference_keynote',
    label: '行业峰会演讲 (Keynote)',
    description: '适合大型宽屏演示，大字少图，强调演讲者的观点与金句。',
    thumbnail: 'https://images.unsplash.com/photo-1475721027767-4d537d37960b?q=80&w=600&auto=format&fit=crop',
    category: 'EVENT',
    recommendedThemeId: 'onyx_swiss',
    layoutStrategy: 'text_heavy',
    visualKeywords: 'microphone, auditorium, spotlight, ted talk'
  },

  // 5. ACADEMIC
  {
    id: 'thesis_defense_pro',
    label: '毕业论文答辩 (Thesis Defense)',
    description: '严谨学术风格，包含研究背景、方法论、数据分析与结论致谢。',
    thumbnail: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=600&auto=format&fit=crop',
    category: 'ACADEMIC',
    recommendedThemeId: 'urban_brutalist',
    layoutStrategy: 'text_heavy',
    visualKeywords: 'university library, microscope, books, graduation'
  },
  {
    id: 'research_proposal',
    label: '课题开题报告 (Research Proposal)',
    description: '展示研究意义、文献综述与实验设计，逻辑清晰，结构严谨。',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=600&auto=format&fit=crop',
    category: 'ACADEMIC',
    recommendedThemeId: 'swiss_bold',
    layoutStrategy: 'balanced',
    visualKeywords: 'lab equipment, data charts, notebook, scientist'
  },

  // 6. PERSONAL
  {
    id: 'personal_resume_cv',
    label: '个人简历/履历 (Resume)',
    description: '以时间轴展示职业经历、技能树与教育背景，专业且个性化。',
    thumbnail: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=600&auto=format&fit=crop',
    category: 'PERSONAL',
    recommendedThemeId: 'onyx_swiss',
    layoutStrategy: 'text_heavy',
    visualKeywords: 'macbook on desk, glasses, cv, professional headshot'
  },
  {
    id: 'travel_itinerary',
    label: '旅行攻略/游记 (Travel Guide)',
    description: '图文并茂地记录旅行路线、美食推荐与风景打卡点。',
    thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600&auto=format&fit=crop',
    category: 'PERSONAL',
    recommendedThemeId: 'organic_stone',
    layoutStrategy: 'visual_heavy',
    visualKeywords: 'map, passport, airplane window, landscape'
  },

  // --- NEW SAAS SCENARIOS ---
  {
    id: 'product_launch',
    label: '产品发布会 (Product Launch)',
    description: '极具冲击力的科技产品发布模板，聚焦产品亮点与技术革新。',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    category: 'BUSINESS',
    recommendedThemeId: 'tech_blueprint',
    layoutStrategy: 'visual_heavy',
    visualKeywords: 'product launch, sleek technology, stage reveal'
  },
  {
    id: 'brand_identity',
    label: '品牌识别方案 (Brand Identity)',
    description: '大胆渐变的创意品牌视觉，展示Logo、色彩与品牌精神。',
    thumbnail: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=600&auto=format&fit=crop',
    category: 'CREATIVE',
    recommendedThemeId: 'bold_gradient',
    layoutStrategy: 'visual_heavy',
    visualKeywords: 'brand identity, bold creative, neon gradient'
  },
  {
    id: 'annual_review',
    label: '年度回顾报告 (Annual Review)',
    description: '温暖的年度总结，以数据可视化展示关键成果与里程碑。',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=600&auto=format&fit=crop',
    category: 'BUSINESS',
    recommendedThemeId: 'warm_minimal',
    layoutStrategy: 'data_heavy',
    visualKeywords: 'annual review, warm professional, financial report'
  },
  {
    id: 'design_portfolio',
    label: '设计作品集 (Design Portfolio)',
    description: '北欧极简风格的作品展示，大图陈列，留白呼吸感。',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    category: 'CREATIVE',
    recommendedThemeId: 'nordic_light',
    layoutStrategy: 'visual_heavy',
    visualKeywords: 'design portfolio, minimal clean, gallery aesthetic'
  }
];

export const getScenarioConfig = (id: string): ScenarioConfig => {
    return SCENARIOS.find(s => s.id === id) || SCENARIOS[0];
};
