export type Language = 'en' | 'zh';

// New: Explicitly define content generation languages including Bilingual
export type ContentLanguage = 'zh' | 'en' | 'bi';

export type BrandStyle = string;

export type AspectRatio = '16:9' | '4:3' | '16:10' | '9:16';

export enum UserTier {
  FREE = 'FREE',
  VIP = 'VIP'
}

// --- NEW GAMMA-STYLE LAYOUT ENGINE ---
export enum SlideLayout {
  TITLE_HERO = 'TITLE_HERO',
  SPLIT_CONTENT = 'SPLIT_CONTENT',
  CARD_GRID = 'CARD_GRID',
  BENTO_BOX = 'BENTO_BOX',
  TIMELINE_FLOW = 'TIMELINE_FLOW',
  NUMBER_FOCUS = 'NUMBER_FOCUS',
  GALLERY_WALL = 'GALLERY_WALL',
  QUOTE_EMPHASIS = 'QUOTE_EMPHASIS',
  CHART_FOCUS = 'CHART_FOCUS',
  TEAM_ROW = 'TEAM_ROW',
  COMPARISON_COLUMNS = 'COMPARISON_COLUMNS',
  IMAGE_OVERLAY = 'IMAGE_OVERLAY',
  SWOT_ANALYSIS = 'SWOT_ANALYSIS',
  PROCESS_STEPS = 'PROCESS_STEPS',
  FEATURE_LIST = 'FEATURE_LIST'
}

// --- STYLE ENGINE TYPES ---

export type FontFamily =
  | 'font-sans-inter'
  | 'font-serif-playfair'
  | 'font-tech-space'
  | 'font-serif-lora'
  | 'font-mono-dm'
  | 'font-cyber'
  | 'font-fashion';

export type AnimationType = 'fade' | 'slide' | 'glitch' | 'reveal' | 'zoom';

export interface ThemeColors {
  background: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  border: string;
  surface?: string;
  gradient?: string;
  chartPalette: string[];
}

export interface ThemeConfig {
  id: string;
  name: string;
  colors: ThemeColors;
  fontHeading: FontFamily;
  fontBody: FontFamily;
  borderRadius: string;
  layoutDensity: 'compact' | 'spacious';
  vibe: 'minimal' | 'tech' | 'cyber' | 'fashion' | 'nature' | 'industrial' | 'classic';
  animation: AnimationType;
  blurStrength: 'none' | 'sm' | 'md' | 'xl';
  decoration: 'none' | 'grid-lines' | 'hud' | 'noise' | 'ink-wash' | 'geometric';
  imageStylePrompt: string;
}

// --- TEMPLATE SYSTEM TYPES ---

export type ScenarioCategory = 'BUSINESS' | 'EDUCATION' | 'CREATIVE' | 'PERSONAL' | 'ACADEMIC' | 'EVENT';

export interface ScenarioConfig {
  id: string;
  label: string;
  description?: string;
  thumbnail?: string;
  category: ScenarioCategory;
  recommendedThemeId: string;
  layoutStrategy: 'visual_heavy' | 'data_heavy' | 'text_heavy' | 'balanced' | 'creative_grid';
  visualKeywords: string;
}

// --- APP DATA TYPES ---

export interface Reference {
  title: string;
  url: string;
}

export interface PageDraft {
  id: string;
  title: string;
  contentPoints: string[];
  references?: Reference[];
}

export interface OutlineNode {
  id: string;
  title: string;
  description: string;
  estimatedSlides: number;
  pages?: PageDraft[];
  chapterReferences?: Reference[];
}

export interface ContentBlock {
  id: string;
  title: string;
  body: string;
  visualPrompt: string;
  imageUrl?: string;
  icon?: string;
}

export type ChartType =
  | 'bar' | 'bar_horizontal' | 'radar'
  | 'line' | 'area'
  | 'scatter'
  | 'pie' | 'donut' | 'bar_stacked' | 'treemap'
  | 'funnel';

export interface SlideData {
  id: string;
  layout: SlideLayout;
  title: string;
  subtitle?: string;
  bulletPoints?: string[];
  contentBlocks?: ContentBlock[];
  visualPrompt: string;
  imageUrl?: string;
  chartData?: {
    type: ChartType;
    data: any[];
    keys: string[];
  };
  references?: Reference[];
  variant?: 'default' | 'minimal' | 'magazine' | 'cinematic' | 'tech' | 'swiss_layer' | 'boxed_contrast';
  textVariant?: 'standard' | 'swiss_stack' | 'boxed_title' | 'justified';
}

export interface Presentation {
  topic: string;
  style: 'minimalist' | 'luxury' | 'tech';
  slides: SlideData[];
}

export interface UserState {
  tier: UserTier;
  credits: number;
  isLoggedIn: boolean;
}

// --- NEW SAAS TYPES ---

export type TemplateCategory = 'all' | 'business' | 'education' | 'marketing' | 'creative' | 'tech' | 'minimal' | 'academic';

export interface Template {
  id: string;
  name: string;
  category: TemplateCategory;
  description: string;
  slideCount: number;
  usageCount: number;
  previewColors: string[];
  themeId: string;
}

export interface BrandSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  headingFont: string;
  bodyFont: string;
  logoUrl: string;
  themeId: string;
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  slideCount: number;
  status: 'draft' | 'completed' | 'in_progress';
  thumbnailUrl?: string;
}