
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SlideData, SlideLayout, Language, OutlineNode, ContentLanguage, AspectRatio, ContentBlock, PageDraft, ScenarioConfig } from "../types";
import { getThemeForStyle, THEMES, getScenarioConfig } from "../styles/designSystem";

const apiKey = (typeof process !== 'undefined' && process.env && process.env.API_KEY) || '';
const ai = new GoogleGenAI({ apiKey });

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- AESTHETIC FALLBACK SYSTEM (FOR ERRORS) ---
const FALLBACK_IMAGES: Record<string, string> = {
  urban_brutalist: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2560&auto=format&fit=crop",
  swiss_bold: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2560&auto=format&fit=crop",
  sport_impact: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2560&auto=format&fit=crop",
  acid_grid: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=2560&auto=format&fit=crop",
  velvet_noir: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2560&auto=format&fit=crop",
  industrial_zen: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2560&auto=format&fit=crop",
  midnight_gradient: "https://images.unsplash.com/photo-1532952626554-d09653071a5f?q=80&w=2560&auto=format&fit=crop",
  editorial_vogue: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2560&auto=format&fit=crop",
  guardian_warm: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2560&auto=format&fit=crop",
  crimson_minimal: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2560&auto=format&fit=crop",
  organic_stone: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=2560&auto=format&fit=crop",
  deep_ocean: "https://images.unsplash.com/photo-1513553404607-988bf2703777?q=80&w=2560&auto=format&fit=crop",
  onyx_swiss: "https://images.unsplash.com/photo-1507207611509-9807c3779955?q=80&w=2560&auto=format&fit=crop"
};
const DEFAULT_FALLBACK = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2560&auto=format&fit=crop";
const PRESERVED_ASSET_PLACEHOLDER = "https://placehold.co/1920x1080/18181b/52525b?text=Original+Slide+Image+(Preserved)";

// --- EXPANDED CONTENT MATCHING ENGINE ---
const CONTENT_IMAGE_MAP: Record<string, string[]> = {
    'strategy': ['photo-1457369804613-52c61a468e7d', 'photo-1531403009284-440f080d1e12', 'photo-1512418490979-92798cec1380'],
    'growth': ['photo-1507238691740-187a5b1d37b8', 'photo-1460925895917-afdab827c52f', 'photo-1519389950473-47ba0277781c'],
    'target': ['photo-1533227297402-436656f70644', 'photo-1541888946425-d81bb19240f5', 'photo-1579546929518-9e396f3cc809'],
    'meeting': ['photo-1522071820081-009f0129c71c', 'photo-1600880292203-757bb62b4baf', 'photo-1542744173-8e7e53415bb0'],
    'handshake': ['photo-1560520653-9e0e4c89eb11', 'photo-1521791136064-7985c2d11f62'],
    'data': ['photo-1551288049-bebda4e38f71', 'photo-1518186285589-2f7649de83e0', 'photo-1504868584819-f8e8b4b6d7e3'],
    'ai': ['photo-1620712943543-bcc4688e7485', 'photo-1677442136019-21780ecad995', 'photo-1485827404703-89b55fcc595e'],
    'code': ['photo-1555066931-4365d14bab8c', 'photo-1461749280684-dccba630e2f6', 'photo-1587620962725-abab7fe55159'],
    'cloud': ['photo-1451187580459-43490279c0fa', 'photo-1536697246787-1f7ae568d89a'],
    'money': ['photo-1554224155-8d04cb21cd6c', 'photo-1611974765270-ca1258634369', 'photo-1579621970563-ebec7560ff3e'],
    'finance': ['photo-1565514020176-dbf22384914e', 'photo-1590283603385-17ffb3a7f29f'],
    'chart': ['photo-1543286386-713bdd548da4', 'photo-1535320903710-d9cf9894bbb9'],
    'idea': ['photo-1519389950473-47ba0277781c', 'photo-1457369804613-52c61a468e7d'],
    'light': ['photo-1493612276216-9c5901955d43', 'photo-1513530534585-c7b1394c6d51'],
    'team': ['photo-1522202176988-66273c2fd55f', 'photo-1543269865-cbf427effbad', 'photo-1517048676732-d65bc937f952'],
    'profile': ['photo-1500648767791-00dcc994a43e', 'photo-1494790108377-be9c29b29330', 'photo-1560250097-0b93528c311a'],
    'users': ['photo-1531545514256-b1400bc00f31', 'photo-1521737711867-e3b97375f902'],
    'office': ['photo-1497366216548-37526070297c', 'photo-1497215728101-856f4ea42174', 'photo-1524758631624-e2822e304c36'],
    'building': ['photo-1486406146926-c627a92ad1ab', 'photo-1479839672679-a46483c0e7c8'],
    'abstract': ['photo-1541701494587-cb58502866ab', 'photo-1506744038136-46273834b3fb', 'photo-1550684848-fac1c5b4e853'],
    'nature': ['photo-1470071459604-3b5ec3a7fe05', 'photo-1441974231531-c6227db76b6e', 'photo-1501854140884-074bf6b243e7'],
    'global': ['photo-1529400971008-f566de0e6dfc', 'photo-1451187580459-43490279c0fa']
};

const CATEGORY_DEFAULTS: Record<string, string> = {
    'BUSINESS': 'photo-1486406146926-c627a92ad1ab', 
    'EDUCATION': 'photo-1503676260728-1c00da094a0b',
    'ACADEMIC': 'photo-1532094349884-543bc11b234d',
    'EVENT': 'photo-1492684223066-81342ee5ff30',
    'CREATIVE': 'photo-1513364776144-60967b0f800f',
    'PERSONAL': 'photo-1506744038136-46273834b3fb',
};

const findRelevantImage = (text: string, category: string = 'BUSINESS'): string => {
    const lowerText = text.toLowerCase();
    for (const [key, ids] of Object.entries(CONTENT_IMAGE_MAP)) {
        if (lowerText.includes(key)) {
            const randomId = ids[Math.floor(Math.random() * ids.length)];
            return `https://images.unsplash.com/${randomId}?auto=format&fit=crop&w=1600&q=80`;
        }
    }
    if (lowerText.includes('analysis') || lowerText.includes('report') || lowerText.includes('分析')) return `https://images.unsplash.com/${CONTENT_IMAGE_MAP['data'][0]}?auto=format&fit=crop&w=1600&q=80`;
    if (lowerText.includes('plan') || lowerText.includes('future') || lowerText.includes('规划')) return `https://images.unsplash.com/${CONTENT_IMAGE_MAP['strategy'][0]}?auto=format&fit=crop&w=1600&q=80`;
    if (lowerText.includes('profit') || lowerText.includes('revenue') || lowerText.includes('利润')) return `https://images.unsplash.com/${CONTENT_IMAGE_MAP['money'][0]}?auto=format&fit=crop&w=1600&q=80`;
    if (lowerText.includes('world') || lowerText.includes('international') || lowerText.includes('global')) return `https://images.unsplash.com/${CONTENT_IMAGE_MAP['global'][0]}?auto=format&fit=crop&w=1600&q=80`;

    const defaultId = CATEGORY_DEFAULTS[category] || CATEGORY_DEFAULTS['BUSINESS'];
    return `https://images.unsplash.com/${defaultId}?auto=format&fit=crop&w=1600&q=80`;
};

// --- UPDATED LAYOUT SELECTOR (GAMMA STYLE) ---
const selectAestheticLayout = (
    page: PageDraft, 
    scenario: ScenarioConfig, 
    isChapterStart: boolean, 
    index: number,
    previousLayout: SlideLayout | null
): SlideLayout => {
    const content = page.contentPoints;
    const count = content.length;
    const textContent = content.join(' ').toLowerCase();
    const title = page.title.toLowerCase();

    // 1. Semantic matches
    if (isChapterStart) return (Math.random() > 0.5) ? SlideLayout.TITLE_HERO : SlideLayout.IMAGE_OVERLAY;

    if (textContent.includes('swot') || title.includes('swot') || (textContent.includes('优势') && textContent.includes('劣势'))) {
        return SlideLayout.SWOT_ANALYSIS;
    }
    if (textContent.includes('vs') || title.includes('vs') || title.includes('对比') || textContent.includes('比较') || title.includes('compare')) {
        return SlideLayout.COMPARISON_COLUMNS;
    }
    if (title.includes('team') || title.includes('团队') || textContent.includes('ceo') || textContent.includes('founder') || title.includes('about')) {
        return SlideLayout.TEAM_ROW;
    }
    if (title.includes('timeline') || title.includes('step') || title.includes('process') || title.includes('roadmap') || title.includes('流程') || title.includes('步骤')) {
        return (Math.random() > 0.5) ? SlideLayout.TIMELINE_FLOW : SlideLayout.PROCESS_STEPS;
    }
    if (textContent.includes('%') || textContent.includes('$') || textContent.includes('数据') || textContent.includes('data') || title.includes('analysis')) {
        if (title.includes('chart') || title.includes('trend') || title.includes('growth')) return SlideLayout.CHART_FOCUS;
        return SlideLayout.NUMBER_FOCUS;
    }
    if (title.includes('gallery') || title.includes('portfolio') || title.includes('case') || title.includes('案例')) {
        return SlideLayout.GALLERY_WALL;
    }
    if (title.includes('feature') || title.includes('特性') || title.includes('优势')) {
        return SlideLayout.FEATURE_LIST;
    }
    if (count === 1 && content[0].length < 100) return SlideLayout.QUOTE_EMPHASIS;

    // 2. Structural/Block matches
    const possibleLayouts: SlideLayout[] = [];
    if (count >= 3 && count <= 4) {
        possibleLayouts.push(SlideLayout.CARD_GRID);
        possibleLayouts.push(SlideLayout.BENTO_BOX);
    } else if (count > 4) {
        possibleLayouts.push(SlideLayout.BENTO_BOX);
        possibleLayouts.push(SlideLayout.FEATURE_LIST);
    } else {
        possibleLayouts.push(SlideLayout.SPLIT_CONTENT);
        possibleLayouts.push(SlideLayout.IMAGE_OVERLAY);
    }

    // Filter to avoid repeating the exact same layout consecutively
    const nonRepeating = possibleLayouts.filter(l => l !== previousLayout);
    if (nonRepeating.length > 0) {
        return nonRepeating[Math.floor(Math.random() * nonRepeating.length)];
    }
    return possibleLayouts[Math.floor(Math.random() * possibleLayouts.length)];
};

// ... generateResearchArticle and generateOutline (omitted for brevity, assume unchanged logic if not shown) ...
export const generateResearchArticle = async (topic: string, language: Language): Promise<string> => {
    if (!apiKey) throw new Error("API Key is missing.");
    const langStr = language === 'zh' ? 'Simplified Chinese' : 'English';
    const prompt = `ROLE: Lead Research Analyst. TASK: Write deep research report on "${topic}". LANGUAGE: ${langStr}. FORMAT: Markdown. STRUCTURE: 1. Exec Summary 2. Market Analysis 3. Trends 4. Strategy 5. Outlook.`;
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { thinkingConfig: { thinkingBudget: 2048 } }
    });
    return response.text;
};

export const generateOutline = async (topic: string, researchContext: string, totalSlides: number, language: Language, isOptimizationMode: boolean = false): Promise<OutlineNode[]> => {
  if (!apiKey) throw new Error("API Key is missing.");
  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        estimatedSlides: { type: Type.NUMBER },
        pages: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    contentPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                    references: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { title: { type: Type.STRING }, url: { type: Type.STRING } } } }
                },
                required: ['id', 'title', 'contentPoints']
            }
        }
      },
      required: ['id', 'title', 'estimatedSlides', 'pages']
    }
  };
  const langStr = language === 'zh' ? 'Simplified Chinese' : 'English';
  let prompt = `ROLE: Presentation Architect. TASK: Create outline for "${topic}". CONTEXT: ${researchContext.substring(0, 5000)}. LANGUAGE: ${langStr}. TARGET: ${totalSlides} slides. Output JSON.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema: responseSchema }
  });
  const rawNodes = JSON.parse(response.text || "[]") as OutlineNode[];
  return rawNodes.map((node, idx) => ({ ...node, id: node.id || `chapter-${idx}`, pages: node.pages?.map((page, pIdx) => ({ ...page, id: page.id || `draft-${idx}-${pIdx}`, contentPoints: page.contentPoints || ["Generating..."], references: page.references || [] })) }));
};

export const regenerateSlide = async (currentSlide: SlideData, styleId: string, topic: string): Promise<SlideData> => { return { ...currentSlide }; };

export const generateFastPresets = (
  outline: OutlineNode[],
  scenarioId: string,
  contentLang: ContentLanguage = 'zh',
  topic: string = "Presentation",
  preserveAssets: boolean = false
): SlideData[] => {
  const slides: SlideData[] = [];
  const scenario = getScenarioConfig(scenarioId);
  const theme = getThemeForStyle(scenario.recommendedThemeId);
  
  const coverImg = preserveAssets ? PRESERVED_ASSET_PLACEHOLDER : findRelevantImage(topic + " " + scenario.visualKeywords, scenario.category);
  slides.push({
      id: `slide-cover-${Date.now()}`,
      layout: SlideLayout.TITLE_HERO,
      variant: 'default',
      title: topic,
      subtitle: contentLang === 'en' ? "STRATEGIC OVERVIEW" : "深度分析报告",
      bulletPoints: [],
      contentBlocks: [],
      visualPrompt: `${theme.imageStylePrompt}, subject: ${topic}`,
      imageUrl: coverImg
  });

  let globalSlideIndex = 0; 
  let previousLayout: SlideLayout | null = null;

  outline.forEach((node) => {
    const pagesToGenerate = node.pages || [];
    pagesToGenerate.forEach((page, i) => {
      const isChapterStart = i === 0;
      let layout = selectAestheticLayout(page, scenario, isChapterStart, globalSlideIndex, previousLayout);
      previousLayout = layout;
      let slideTitle = page.title;
      let subtitle = isChapterStart ? node.description : "";
      const userContent = page.contentPoints || [];
      let contentBlocks: ContentBlock[] = [];
      let bulletPoints: string[] = userContent;

      if ([SlideLayout.CARD_GRID, SlideLayout.BENTO_BOX, SlideLayout.TIMELINE_FLOW, SlideLayout.NUMBER_FOCUS, SlideLayout.GALLERY_WALL].includes(layout)) {
          const maxBlocks = 4;
          let sourceContent = [...userContent];
          while(sourceContent.length < 3) sourceContent.push(contentLang === 'en' ? `Key Point ${sourceContent.length + 1}` : `核心要点 ${sourceContent.length + 1}`);

          contentBlocks = sourceContent.slice(0, maxBlocks).map((point, k) => {
              const parts = point.split(/[:：-]/);
              let title = parts.length > 1 ? parts[0].trim() : (point.length < 20 ? point : (contentLang === 'en' ? `Insight ${k+1}` : `洞察 ${k+1}`));
              let body = parts.length > 1 ? parts.slice(1).join(':').trim() : point;
              if (body === title) body = "";
              
              const specificPrompt = `${theme.imageStylePrompt}, ${title}, ${body.substring(0, 30)}`;
              const blockImg = preserveAssets ? PRESERVED_ASSET_PLACEHOLDER : findRelevantImage(`${title} ${body}`, scenario.category);
              
              return {
                  id: `blk-${globalSlideIndex}-${k}`,
                  title, body, visualPrompt: specificPrompt, imageUrl: blockImg,
                  icon: ['chart', 'target', 'shield', 'time'][k % 4]
              };
          });
      }

      let chartData = undefined;
      if (layout === SlideLayout.NUMBER_FOCUS || layout === SlideLayout.CHART_FOCUS || (Math.random() < 0.2 && !isChapterStart)) {
         const labelSource = contentBlocks.length > 0 ? contentBlocks : userContent;
         const label1 = (typeof labelSource[0] === 'string' ? labelSource[0] : labelSource[0]?.title)?.substring(0, 10) || "A";
         const label2 = (typeof labelSource[1] === 'string' ? labelSource[1] : labelSource[1]?.title)?.substring(0, 10) || "B";
         chartData = {
            type: 'bar',
            keys: ['value'],
            data: [ { name: label1, value: 85 }, { name: label2, value: 65 }, { name: "Target", value: 45 }, { name: "Base", value: 30 } ]
         } as SlideData['chartData'];
      }

      const slideVisualPrompt = `${theme.imageStylePrompt}, ${slideTitle}, ${subtitle}`;
      const slideImg = preserveAssets ? PRESERVED_ASSET_PLACEHOLDER : findRelevantImage(`${slideTitle} ${subtitle} ${scenario.visualKeywords}`, scenario.category);

      slides.push({
        id: `slide-${Date.now()}-${globalSlideIndex}`,
        layout, title: slideTitle, subtitle, bulletPoints, contentBlocks,
        visualPrompt: slideVisualPrompt, imageUrl: slideImg, chartData, references: page.references || []
      });
      globalSlideIndex++;
    });
  });
  return slides;
};

export const generateNanoImage = async (prompt: string, styleId: string, aspectRatio: AspectRatio = '16:9'): Promise<string> => {
  if (!apiKey) throw new Error("API Key is missing.");
  return DEFAULT_FALLBACK; 
};
