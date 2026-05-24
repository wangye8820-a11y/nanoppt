
import React, { useMemo, useState, useEffect, useRef } from 'react';
import clsx from 'clsx';
import { SlideData, SlideLayout, ThemeConfig, AspectRatio } from '../types';
import { getThemeForStyle } from '../styles/designSystem'; 
import { ChartRenderer } from './ChartRenderer';

// --- ATOMIC COMPONENTS ---

// New: Inline Input for direct editing on the slide
const InlineInput = ({ 
  value, 
  onChange, 
  className, 
  placeholder,
  multiline = false 
}: { 
  value: string, 
  onChange: (val: string) => void, 
  className?: string, 
  placeholder?: string,
  multiline?: boolean
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const ref = useRef<HTMLElement>(null);

    // Sync value if changed externally (e.g. from sidebar) while not focused
    useEffect(() => {
        if (!isFocused && ref.current && ref.current.innerText !== value) {
            ref.current.innerText = value || '';
        }
    }, [value, isFocused]);

    const handleBlur = () => {
        setIsFocused(false);
        if (ref.current) {
            const newValue = ref.current.innerText;
            if (newValue !== value) {
                onChange(newValue);
            }
        }
    };

    return React.createElement('span', {
        ref,
        contentEditable: true,
        suppressContentEditableWarning: true,
        className: clsx(
            className, 
            "outline-none min-w-[20px] inline-block transition-all duration-200 border border-transparent hover:border-white/20 rounded px-1 -mx-1 relative z-50",
            isFocused ? "bg-black/40 border-blue-500/50 shadow-lg text-white" : "",
            !value && "min-h-[1em] opacity-30" 
        ),
        onFocus: () => setIsFocused(true),
        onBlur: handleBlur,
        onKeyDown: (e: React.KeyboardEvent) => {
            if (!multiline && e.key === 'Enter') {
                e.preventDefault();
                ref.current?.blur();
            }
        },
        dangerouslySetInnerHTML: { __html: value || '' }, // Initial render
        'data-placeholder': placeholder
    });
};

const SmartImage = ({ url, className, theme, mode = 'cover' }: { url?: string, className?: string, theme: ThemeConfig, mode?: 'cover'|'contain' }) => {
    return (
        <div className={clsx("relative overflow-hidden bg-zinc-800 group", className)}>
            {url ? (
                <img src={url} alt="visual" className={clsx("w-full h-full relative z-0", mode === 'cover' ? "object-cover" : "object-contain p-4")} />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs p-4 text-center">
                    Visual Placeholder
                </div>
            )}
            {/* Subtle Overlay based on theme */}
            <div className={clsx("absolute inset-0 pointer-events-none mix-blend-overlay opacity-20 z-10", theme.vibe === 'cyber' ? "bg-blue-500" : "bg-black")}></div>
            
            {/* Hover Effect for regeneration hint */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none z-20">
                 <div className="flex gap-2">
                    <span className="text-[10px] text-white border border-white/30 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur flex items-center gap-2">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        点击 AI 编辑
                    </span>
                 </div>
            </div>
        </div>
    );
};

interface CardProps {
  children?: React.ReactNode;
  theme: ThemeConfig;
  className?: string;
  glass?: boolean;
}

const Card: React.FC<CardProps> = ({ children, theme, className, glass = false }) => {
    return (
        <div className={clsx(
            "rounded-xl overflow-hidden relative transition-all duration-300 z-10",
            glass ? "bg-white/5 backdrop-blur-md border border-white/10" : "bg-zinc-900 border border-zinc-800",
            className
        )}>
            {children}
        </div>
    );
};

// --- LAYOUT RENDERERS (GAMMA STYLE) ---

interface LayoutProps {
  slide: SlideData;
  theme: ThemeConfig;
  onUpdate: (s: SlideData) => void;
  onImageClick?: (blockId?: string) => void;
  onChartClick?: () => void;
}

const LayoutTitleHero = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className="w-full h-full relative flex items-center justify-center p-12 overflow-hidden">
        {/* Full Background Image - Force Z-0 */}
        <div className="absolute inset-0 z-0 cursor-pointer" onClick={() => onImageClick && onImageClick()}>
             <SmartImage url={slide.imageUrl} theme={theme} className="w-full h-full text-zinc-900" />
             <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-10 pointer-events-none"></div>
             {slide.variant !== 'boxed_title' && <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 z-10 pointer-events-none"></div>}
        </div>
        
        {/* Content - Force Z-30 */}
        <div className={clsx("relative z-30 max-w-4xl animate-fade-in-up pointer-events-none text-center", slide.variant === 'boxed_title' && "bg-black/50 backdrop-blur-xl border border-white/20 p-12 rounded-2xl shadow-2xl")}>
            <div className="pointer-events-auto flex flex-col items-center">
                {slide.subtitle && (
                    <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-xs font-bold tracking-[0.2em] uppercase text-white/90">
                        <InlineInput value={slide.subtitle} onChange={(val) => onUpdate({...slide, subtitle: val})} />
                    </div>
                )}
                <h1 className={clsx(theme.fontHeading, "text-5xl md:text-7xl font-bold leading-tight mb-8 text-white drop-shadow-lg")}>
                    <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} multiline />
                </h1>
                <div className="w-24 h-1 bg-blue-500 rounded-full"></div>
            </div>
        </div>
    </div>
);

const LayoutSplitContent = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className={clsx("w-full h-full flex", slide.variant === 'alternate' ? "flex-row-reverse" : "flex-row")}>
        {/* Text Area */}
        <div className="w-1/2 p-12 md:p-16 flex flex-col justify-center bg-zinc-950 px-16 relative z-30 pointer-events-none">
            <div className="pointer-events-auto">
                <h2 className={clsx(theme.fontHeading, "text-4xl font-bold mb-6 text-white leading-tight")}>
                    <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} multiline />
                </h2>
                <div className="space-y-6">
                    {(slide.bulletPoints || []).map((point, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 shrink-0"></div>
                            <p className={clsx(theme.fontBody, "text-zinc-300 text-sm md:text-base leading-relaxed flex-1")}>
                                <InlineInput 
                                    value={point} 
                                    onChange={(val) => {
                                        const newPoints = [...(slide.bulletPoints || [])];
                                        newPoints[i] = val;
                                        onUpdate({...slide, bulletPoints: newPoints});
                                    }} 
                                    multiline 
                                />
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        
        {/* Visual Area */}
        <div className="w-1/2 relative h-full z-0 cursor-pointer" onClick={() => onImageClick && onImageClick()}>
            <SmartImage url={slide.imageUrl} theme={theme} className="w-full h-full absolute inset-0" />
            <div className={clsx("absolute inset-y-0 w-32 z-10 pointer-events-none bg-gradient-to-r from-zinc-950 to-transparent", slide.variant === 'alternate' ? "right-0 rotate-180" : "left-0")}></div>
        </div>
    </div>
);

const LayoutCardGrid = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className="w-full h-full flex flex-col p-12 relative overflow-hidden">
        {slide.variant === 'cinematic' && (
             <div className="absolute inset-0 z-0">
                  <SmartImage url={slide.imageUrl} theme={theme} className="w-full h-full opacity-30" />
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-3xl"></div>
             </div>
        )}
        <div className="mb-10 text-center relative z-30">
             <h2 className={clsx(theme.fontHeading, "text-3xl md:text-4xl font-bold mb-2 text-white")}>
                 <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} />
             </h2>
             {slide.subtitle && (
                <p className="text-zinc-400 text-sm">
                    <InlineInput value={slide.subtitle} onChange={(val) => onUpdate({...slide, subtitle: val})} />
                </p>
             )}
        </div>
        
        <div className={clsx("flex-1 grid gap-6 relative z-20", 
            (slide.contentBlocks?.length || 0) <= 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"
        )}>
            {(slide.contentBlocks || []).map((block, i) => (
                <Card key={i} glass={slide.variant === 'cinematic'} theme={theme} className={clsx("flex flex-col hover:-translate-y-1 hover:border-blue-500/30", slide.variant === 'boxed_contrast' && "bg-zinc-800 border-none")}>
                    <div className="h-40 w-full relative z-0 cursor-pointer" onClick={() => onImageClick && onImageClick(block.id)}>
                        <SmartImage url={block.imageUrl} theme={theme} className="w-full h-full" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col relative z-10">
                        <h3 className="text-lg font-bold text-white mb-2">
                            <InlineInput 
                                value={block.title} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    newBlocks[i] = { ...newBlocks[i], title: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                            />
                        </h3>
                        <p className={clsx("text-xs leading-relaxed line-clamp-4 flex-1", slide.variant === 'boxed_contrast' ? "text-zinc-300" : "text-zinc-400")}>
                            <InlineInput 
                                value={block.body} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    newBlocks[i] = { ...newBlocks[i], body: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                                multiline
                            />
                        </p>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);

const LayoutBentoBox = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className="w-full h-full flex flex-col p-8 md:p-12">
        <h2 className={clsx(theme.fontHeading, "text-3xl font-bold mb-8 text-white relative z-30")}>
             <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} />
        </h2>
        
        <div className="flex-1 grid grid-cols-4 grid-rows-2 gap-4 relative z-20">
            {/* Main Feature - Large */}
            <Card theme={theme} className="col-span-2 row-span-2 relative group">
                <div className="absolute inset-0 z-0 cursor-pointer" onClick={() => onImageClick && onImageClick()}>
                    <SmartImage url={slide.imageUrl} theme={theme} className="w-full h-full" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent p-6 flex flex-col justify-end z-10 pointer-events-none">
                    <div className="pointer-events-auto">
                        <h3 className="text-xl font-bold text-white mb-1">
                            <InlineInput value={slide.subtitle || ""} onChange={(val) => onUpdate({...slide, subtitle: val})} />
                        </h3>
                        <p className="text-sm text-zinc-300 line-clamp-2">
                            <InlineInput 
                                value={slide.bulletPoints?.[0] || ""} 
                                onChange={(val) => {
                                    const newPoints = [...(slide.bulletPoints || [])];
                                    newPoints[0] = val;
                                    onUpdate({...slide, bulletPoints: newPoints});
                                }} 
                                multiline 
                            />
                        </p>
                    </div>
                </div>
            </Card>
            
            {/* Smaller Blocks */}
            {(slide.contentBlocks || []).slice(0, 4).map((block, i) => (
                <Card key={i} theme={theme} glass className={clsx("p-4 flex flex-col justify-between hover:bg-white/10 z-10", i === 0 ? "col-span-2" : "col-span-1")}>
                    <div className="w-8 h-8 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold mb-2">
                        {i + 1}
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-white mb-1 truncate">
                            <InlineInput 
                                value={block.title} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    newBlocks[i] = { ...newBlocks[i], title: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                            />
                        </h4>
                        <p className="text-[10px] text-zinc-400 line-clamp-2">
                            <InlineInput 
                                value={block.body} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    newBlocks[i] = { ...newBlocks[i], body: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                                multiline
                            />
                        </p>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);

const LayoutTimelineFlow = ({ slide, theme, onUpdate }: LayoutProps) => (
    <div className="w-full h-full flex flex-col p-12 justify-center">
        <h2 className={clsx(theme.fontHeading, "text-3xl font-bold mb-12 text-center text-white relative z-30")}>
            <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} />
        </h2>
        
        <div className="relative flex justify-between items-start gap-4 z-20">
            {/* Connecting Line */}
            <div className="absolute top-4 left-0 w-full h-0.5 bg-zinc-800 -z-10"></div>
            
            {(slide.contentBlocks || []).slice(0, 5).map((block, i) => (
                <div key={i} className="flex-1 flex flex-col items-center text-center group">
                    <div className="w-8 h-8 rounded-full bg-zinc-900 border-2 border-zinc-700 group-hover:border-blue-500 group-hover:scale-110 transition-all z-10 flex items-center justify-center text-xs font-mono mb-4 bg-zinc-950">
                        {i + 1}
                    </div>
                    <Card theme={theme} glass className="p-4 w-full h-40 flex flex-col items-center">
                        <h4 className="font-bold text-sm text-blue-400 mb-2 w-full">
                            <InlineInput 
                                value={block.title} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    newBlocks[i] = { ...newBlocks[i], title: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                            />
                        </h4>
                        <p className="text-xs text-zinc-400 leading-snug w-full">
                            <InlineInput 
                                value={block.body} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    newBlocks[i] = { ...newBlocks[i], body: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                                multiline
                            />
                        </p>
                    </Card>
                </div>
            ))}
        </div>
    </div>
);

const LayoutNumberFocus = ({ slide, theme, onUpdate, onChartClick, onImageClick }: LayoutProps) => (
    <div className="w-full h-full grid grid-cols-2">
         {/* Left: Stats */}
         <div className="p-12 flex flex-col justify-center gap-8 bg-zinc-950 relative z-30">
             <h2 className={clsx(theme.fontHeading, "text-3xl font-bold mb-4 text-white")}>
                <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} multiline />
             </h2>
             
             {/* Big Number Display - Hardcoded logic for demo */}
             <div className="grid grid-cols-2 gap-8">
                 <div className="border-l-2 border-blue-500 pl-4">
                     <div className="text-5xl font-mono font-bold text-white mb-1">85%</div>
                     <div className="text-xs text-zinc-500 uppercase tracking-widest">Growth Rate</div>
                 </div>
                 <div className="border-l-2 border-zinc-800 pl-4">
                     <div className="text-5xl font-mono font-bold text-white mb-1">12K</div>
                     <div className="text-xs text-zinc-500 uppercase tracking-widest">Active Users</div>
                 </div>
             </div>
             
             {/* Chart Slot */}
             {slide.chartData && (
                 <div className="h-48 w-full mt-4 bg-zinc-900/50 rounded-lg p-2 border border-zinc-800 relative group cursor-pointer" onClick={onChartClick}>
                     <div className="absolute inset-0 z-20 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-lg">
                         <span className="text-xs font-bold bg-white text-black px-3 py-1 rounded-full">Edit Chart Data</span>
                     </div>
                     <ChartRenderer chartData={slide.chartData} theme={theme} onClick={() => {}} />
                 </div>
             )}
         </div>
         
         {/* Right: Context Image */}
         <div className="relative z-0 cursor-pointer" onClick={() => onImageClick && onImageClick()}>
             <SmartImage url={slide.imageUrl} theme={theme} className="w-full h-full" />
             <div className="absolute inset-0 bg-gradient-to-l from-zinc-950 via-transparent to-transparent z-10 pointer-events-none"></div>
         </div>
    </div>
);

const LayoutGalleryWall = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className="w-full h-full p-8 flex flex-col">
        <h2 className={clsx(theme.fontHeading, "text-2xl font-bold mb-6 text-white relative z-30")}>
             <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} />
        </h2>
        <div className="flex-1 grid grid-cols-3 gap-4 relative z-20">
            {(slide.contentBlocks || []).slice(0, 3).map((block, i) => (
                <div key={i} className="relative group overflow-hidden rounded-xl bg-zinc-900">
                    <div className="w-full h-full absolute inset-0 z-0 cursor-pointer" onClick={() => onImageClick && onImageClick(block.id)}>
                        <SmartImage url={block.imageUrl} theme={theme} className="w-full h-full transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6 text-center z-10 pointer-events-none">
                        <div className="w-full pointer-events-auto">
                            <h4 className="text-white font-bold mb-2">
                                <InlineInput 
                                    value={block.title} 
                                    onChange={(val) => {
                                        const newBlocks = [...(slide.contentBlocks || [])];
                                        newBlocks[i] = { ...newBlocks[i], title: val };
                                        onUpdate({...slide, contentBlocks: newBlocks});
                                    }} 
                                />
                            </h4>
                            <p className="text-xs text-zinc-300">
                                <InlineInput 
                                    value={block.body} 
                                    onChange={(val) => {
                                        const newBlocks = [...(slide.contentBlocks || [])];
                                        newBlocks[i] = { ...newBlocks[i], body: val };
                                        onUpdate({...slide, contentBlocks: newBlocks});
                                    }} 
                                    multiline
                                />
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const LayoutQuoteEmphasis = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className="w-full h-full flex flex-col items-center justify-center p-20 text-center relative overflow-hidden">
        {/* Background Blur */}
        <div className="absolute inset-0 opacity-20 blur-xl scale-110 z-0 cursor-pointer" onClick={() => onImageClick && onImageClick()}>
            <SmartImage url={slide.imageUrl} theme={theme} className="w-full h-full" />
        </div>
        
        <div className="relative z-30 max-w-3xl pointer-events-none">
            <div className="pointer-events-auto">
                <div className="text-6xl text-blue-500 font-serif mb-6 opacity-50">“</div>
                <h2 className={clsx(theme.fontHeading, "text-4xl md:text-5xl font-medium leading-tight text-white mb-8")}>
                    <InlineInput 
                        value={slide.bulletPoints?.[0] || slide.subtitle || "The future belongs to those who build it."} 
                        onChange={(val) => {
                            const newPoints = [...(slide.bulletPoints || [])];
                            newPoints[0] = val;
                            onUpdate({...slide, bulletPoints: newPoints});
                        }} 
                        multiline 
                    />
                </h2>
                <div className="flex items-center justify-center gap-4">
                    <div className="h-px w-12 bg-zinc-600"></div>
                    <span className="text-sm font-bold tracking-widest uppercase text-zinc-400">
                        <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} />
                    </span>
                    <div className="h-px w-12 bg-zinc-600"></div>
                </div>
            </div>
        </div>
    </div>
);

// --- BEAUTIFUL.AI INSPIRED LAYOUTS ---

// 1. TEAM ROW
const LayoutTeamRow = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className="w-full h-full flex flex-col p-12">
        <div className="text-center mb-16 relative z-30">
            <h2 className={clsx(theme.fontHeading, "text-4xl font-bold mb-4 text-white")}>
                 <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} />
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
                <InlineInput value={slide.subtitle || "Meet the experts behind the vision."} onChange={(val) => onUpdate({...slide, subtitle: val})} />
            </p>
        </div>

        <div className="flex-1 flex items-center justify-center gap-8 relative z-20">
            {(slide.contentBlocks || []).slice(0, 4).map((block, i) => (
                <div key={i} className="flex-1 flex flex-col items-center text-center group">
                    <div className="w-40 h-40 rounded-full overflow-hidden mb-6 border-2 border-transparent group-hover:border-blue-500 transition-all relative z-10 cursor-pointer" onClick={() => onImageClick && onImageClick(block.id)}>
                         <SmartImage url={block.imageUrl} theme={theme} className="w-full h-full" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1 z-20 relative">
                        <InlineInput 
                            value={block.title} 
                            onChange={(val) => {
                                const newBlocks = [...(slide.contentBlocks || [])];
                                newBlocks[i] = { ...newBlocks[i], title: val };
                                onUpdate({...slide, contentBlocks: newBlocks});
                            }} 
                        />
                    </h3>
                    <p className="text-xs text-zinc-500 font-mono uppercase tracking-wider z-20 relative">
                         <InlineInput 
                            value={block.body} 
                            onChange={(val) => {
                                const newBlocks = [...(slide.contentBlocks || [])];
                                newBlocks[i] = { ...newBlocks[i], body: val };
                                onUpdate({...slide, contentBlocks: newBlocks});
                            }} 
                        />
                    </p>
                </div>
            ))}
        </div>
    </div>
);

// 2. COMPARISON COLUMNS
const LayoutComparisonColumns = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className="w-full h-full flex flex-col p-12">
        <h2 className={clsx(theme.fontHeading, "text-3xl font-bold mb-10 text-center text-white relative z-30")}>
             <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} />
        </h2>

        <div className="flex-1 grid grid-cols-3 gap-6 relative z-20">
             {(slide.contentBlocks || []).slice(0, 3).map((block, i) => (
                 <div key={i} className={clsx(
                     "flex flex-col rounded-xl border p-6 transition-all hover:-translate-y-2",
                     i === 1 ? "bg-zinc-900 border-blue-500/50 shadow-2xl relative z-20 scale-105" : "bg-black border-zinc-800 z-10"
                 )}>
                     {i === 1 && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase z-30">Recommended</div>}
                     <div className="h-32 mb-6 rounded-lg overflow-hidden bg-zinc-800 z-0 cursor-pointer" onClick={() => onImageClick && onImageClick(block.id)}>
                         <SmartImage url={block.imageUrl} theme={theme} className="w-full h-full" />
                     </div>
                     <h3 className="text-xl font-bold text-white mb-4 text-center z-10 relative">
                        <InlineInput 
                            value={block.title} 
                            onChange={(val) => {
                                const newBlocks = [...(slide.contentBlocks || [])];
                                newBlocks[i] = { ...newBlocks[i], title: val };
                                onUpdate({...slide, contentBlocks: newBlocks});
                            }} 
                        />
                     </h3>
                     <div className="flex-1 space-y-3 z-10 relative">
                        <p className="text-sm text-zinc-400 text-center leading-relaxed">
                            <InlineInput 
                                value={block.body} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    newBlocks[i] = { ...newBlocks[i], body: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                                multiline
                            />
                        </p>
                     </div>
                 </div>
             ))}
        </div>
    </div>
);

// 3. IMAGE OVERLAY
const LayoutImageOverlay = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className="w-full h-full relative">
        <div className="absolute inset-0 z-0 cursor-pointer" onClick={() => onImageClick && onImageClick()}>
            <SmartImage url={slide.imageUrl} theme={theme} className="w-full h-full" />
        </div>
        <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none"></div>
        
        <div className="absolute bottom-12 left-12 max-w-lg z-30 pointer-events-none">
            <Card theme={theme} glass className="p-8 backdrop-blur-xl bg-black/60 border-white/10 pointer-events-auto">
                <h2 className={clsx(theme.fontHeading, "text-3xl font-bold mb-4 text-white drop-shadow-md")}>
                    <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} multiline />
                </h2>
                <div className="w-12 h-1 bg-white mb-6"></div>
                <p className={clsx(theme.fontBody, "text-zinc-200 text-sm leading-relaxed mb-6")}>
                    <InlineInput value={slide.subtitle || ""} onChange={(val) => onUpdate({...slide, subtitle: val})} multiline />
                </p>
                <div className="grid grid-cols-2 gap-4">
                     {(slide.bulletPoints || []).slice(0, 2).map((point, i) => (
                         <div key={i} className="flex items-center gap-2">
                             <div className="w-1 h-1 bg-white rounded-full"></div>
                             <span className="text-xs text-zinc-300">
                                 <InlineInput 
                                    value={point} 
                                    onChange={(val) => {
                                        const newPoints = [...(slide.bulletPoints || [])];
                                        newPoints[i] = val;
                                        onUpdate({...slide, bulletPoints: newPoints});
                                    }} 
                                 />
                             </span>
                         </div>
                     ))}
                </div>
            </Card>
        </div>
    </div>
);

// --- NEW LAYOUTS BATCH 2 ---

// 4. SWOT ANALYSIS: 2x2 Grid
const LayoutSWOT = ({ slide, theme, onUpdate }: LayoutProps) => (
    <div className="w-full h-full p-12 flex flex-col">
        <h2 className={clsx(theme.fontHeading, "text-3xl font-bold mb-8 text-center text-white relative z-30")}>
             <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} />
        </h2>
        
        <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-4 relative z-20">
            {['Strengths', 'Weaknesses', 'Opportunities', 'Threats'].map((label, i) => {
                const block = (slide.contentBlocks || [])[i] || { title: label, body: "Content here..." };
                return (
                    <Card key={i} theme={theme} className="p-6 relative overflow-hidden group hover:border-blue-500/50 transition-colors z-10">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-transparent opacity-50 z-0"></div>
                        <h3 className="text-xl font-bold text-blue-400 mb-2 uppercase tracking-wider opacity-80 relative z-10">
                            <InlineInput 
                                value={block.title} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    if(!newBlocks[i]) newBlocks[i] = { id: `swot-${i}`, title: label, body: "", visualPrompt: "" };
                                    newBlocks[i] = { ...newBlocks[i], title: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                            />
                        </h3>
                        <p className="text-sm text-zinc-300 leading-relaxed relative z-10">
                            <InlineInput 
                                value={block.body} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    if(!newBlocks[i]) newBlocks[i] = { id: `swot-${i}`, title: label, body: "", visualPrompt: "" };
                                    newBlocks[i] = { ...newBlocks[i], body: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                                multiline
                            />
                        </p>
                    </Card>
                );
            })}
        </div>
    </div>
);

// 5. PROCESS STEPS: Linear Arrow Flow
const LayoutProcessSteps = ({ slide, theme, onUpdate }: LayoutProps) => (
    <div className="w-full h-full flex flex-col p-12 justify-center">
        <h2 className={clsx(theme.fontHeading, "text-3xl font-bold mb-16 text-center text-white relative z-30")}>
             <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} />
        </h2>
        
        <div className="flex gap-2 relative z-20">
            {(slide.contentBlocks || []).slice(0, 4).map((block, i) => (
                <div key={i} className="flex-1 relative group">
                    <div className="h-40 bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-center relative z-10 clip-arrow transition-all group-hover:bg-blue-900/20 group-hover:border-blue-500/50">
                        <div className="absolute top-4 left-6 text-2xl font-bold text-zinc-700 group-hover:text-blue-500 transition-colors z-20">0{i+1}</div>
                        <h4 className="text-lg font-bold text-white mb-2 pl-8 relative z-30">
                            <InlineInput 
                                value={block.title} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    newBlocks[i] = { ...newBlocks[i], title: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                            />
                        </h4>
                        <p className="text-xs text-zinc-400 pl-8 relative z-30">
                            <InlineInput 
                                value={block.body} 
                                onChange={(val) => {
                                    const newBlocks = [...(slide.contentBlocks || [])];
                                    newBlocks[i] = { ...newBlocks[i], body: val };
                                    onUpdate({...slide, contentBlocks: newBlocks});
                                }} 
                                multiline
                            />
                        </p>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

// 6. FEATURE LIST: Vertical List with Icons
const LayoutFeatureList = ({ slide, theme, onUpdate, onImageClick }: LayoutProps) => (
    <div className="w-full h-full grid grid-cols-2">
        <div className="relative h-full bg-zinc-900 z-0 cursor-pointer" onClick={() => onImageClick && onImageClick()}>
             <SmartImage url={slide.imageUrl} theme={theme} className="w-full h-full opacity-60 mix-blend-overlay" />
             <div className="absolute inset-0 flex items-center justify-center p-12 z-10 pointer-events-none">
                 <div className="pointer-events-auto">
                    <h2 className={clsx(theme.fontHeading, "text-5xl font-bold text-white leading-tight drop-shadow-lg text-center")}>
                        <InlineInput value={slide.title} onChange={(val) => onUpdate({...slide, title: val})} multiline />
                    </h2>
                 </div>
             </div>
        </div>
        <div className="p-12 flex flex-col justify-center bg-black z-30 relative">
            <div className="space-y-8">
                {(slide.contentBlocks || []).slice(0, 4).map((block, i) => (
                    <div key={i} className="flex gap-6 group">
                        <div className="w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xl shrink-0 group-hover:border-blue-500 group-hover:text-blue-400 transition-all">
                            {['★', '⚡', '🛡️', '💎'][i % 4]}
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                <InlineInput 
                                    value={block.title} 
                                    onChange={(val) => {
                                        const newBlocks = [...(slide.contentBlocks || [])];
                                        newBlocks[i] = { ...newBlocks[i], title: val };
                                        onUpdate({...slide, contentBlocks: newBlocks});
                                    }} 
                                />
                            </h4>
                            <p className="text-sm text-zinc-500 leading-relaxed">
                                <InlineInput 
                                    value={block.body} 
                                    onChange={(val) => {
                                        const newBlocks = [...(slide.contentBlocks || [])];
                                        newBlocks[i] = { ...newBlocks[i], body: val };
                                        onUpdate({...slide, contentBlocks: newBlocks});
                                    }} 
                                    multiline
                                />
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

// --- MAIN CONTAINER ---

interface SlideRendererProps {
  slide: SlideData;
  theme?: ThemeConfig;
  brandStyle: string;
  index: number;
  total: number;
  aspectRatio: string;
  globalBackground?: string | null;
  customFont?: any;
  onEditChart: (id: string) => void;
  onGenerateImage: (id: string, prompt: string) => void;
  onEditImagePrompt: (id: string, prompt: string) => void;
  onUpdate: (updatedSlide: SlideData) => void; // New prop for inline editing
  isVip?: boolean;
}

const SlideContainer = ({ children, className, theme, index, ratio, bgImage }: any) => {
    const Aspect = { '16:9': 'aspect-video', '4:3': 'aspect-[4/3]', '16:10': 'aspect-[16/10]', '9:16': 'aspect-[9/16]' };
    
    // Safety check for theme
    if (!theme || !theme.colors) {
        return <div className="w-full h-full bg-black text-white flex items-center justify-center">Loading Theme...</div>;
    }

    return (
        <div 
            className={clsx("w-full h-full relative overflow-hidden shadow-2xl bg-zinc-950 text-white", Aspect[ratio as AspectRatio], className)} 
            style={{ 
                backgroundColor: theme.colors.background,
                backgroundImage: bgImage ? `url(${bgImage})` : theme.colors.gradient,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div className="relative z-10 w-full h-full">{children}</div>
            
            {/* Slide Number (Gamma style: minimal) */}
            {index > 0 && (
                <div className="absolute bottom-4 right-6 text-[10px] font-mono opacity-30 z-50 mix-blend-difference">
                    {index + 1}
                </div>
            )}
        </div>
    );
};

export const SlideRenderer: React.FC<SlideRendererProps> = (props) => {
  const { slide, theme: customTheme, brandStyle, aspectRatio, onUpdate, onEditChart, onGenerateImage, onEditImagePrompt } = props;
  const theme = useMemo(() => customTheme || getThemeForStyle(brandStyle), [brandStyle, customTheme]);
  
  // Wrapper for onUpdate to be passed to children if they need to update the slide
  const handleUpdate = (s: SlideData) => {
      if (onUpdate) onUpdate(s);
  };

  // Wrapper for Chart clicking to open the sidebar editor
  const handleChartClick = () => {
      if (onEditChart) onEditChart(slide.id);
  };

  // Wrapper for Image clicking to open prompt editor
  const handleLayoutImageClick = (blockId?: string) => {
      if (onEditImagePrompt) {
           onEditImagePrompt(blockId || slide.id, blockId ? slide.contentBlocks?.find(b => b.id === blockId)?.visualPrompt || "" : slide.visualPrompt);
      }
  };
  
  const layoutProps: LayoutProps = { 
      slide, 
      theme, 
      onUpdate: handleUpdate,
      onImageClick: handleLayoutImageClick,
      onChartClick: handleChartClick 
  };

  let Content;
  switch (slide.layout) {
    case SlideLayout.TITLE_HERO:
        Content = <LayoutTitleHero {...layoutProps} />;
        break;
    case SlideLayout.SPLIT_CONTENT:
        Content = <LayoutSplitContent {...layoutProps} />;
        break;
    case SlideLayout.CARD_GRID:
        Content = <LayoutCardGrid {...layoutProps} />;
        break;
    case SlideLayout.BENTO_BOX:
        Content = <LayoutBentoBox {...layoutProps} />;
        break;
    case SlideLayout.TIMELINE_FLOW:
        Content = <LayoutTimelineFlow {...layoutProps} />;
        break;
    case SlideLayout.NUMBER_FOCUS:
    case SlideLayout.CHART_FOCUS:
        Content = <LayoutNumberFocus {...layoutProps} />;
        break;
    case SlideLayout.GALLERY_WALL:
        Content = <LayoutGalleryWall {...layoutProps} />;
        break;
    case SlideLayout.QUOTE_EMPHASIS:
        Content = <LayoutQuoteEmphasis {...layoutProps} />;
        break;
    case SlideLayout.TEAM_ROW:
        Content = <LayoutTeamRow {...layoutProps} />;
        break;
    case SlideLayout.COMPARISON_COLUMNS:
        Content = <LayoutComparisonColumns {...layoutProps} />;
        break;
    case SlideLayout.IMAGE_OVERLAY:
        Content = <LayoutImageOverlay {...layoutProps} />;
        break;
    case SlideLayout.SWOT_ANALYSIS:
        Content = <LayoutSWOT {...layoutProps} />;
        break;
    case SlideLayout.PROCESS_STEPS:
        Content = <LayoutProcessSteps {...layoutProps} />;
        break;
    case SlideLayout.FEATURE_LIST:
        Content = <LayoutFeatureList {...layoutProps} />;
        break;
    default:
        Content = <LayoutSplitContent {...layoutProps} />;
  }

  return (
    <SlideContainer theme={theme} index={props.index} ratio={aspectRatio} bgImage={props.globalBackground}>
        {Content}
    </SlideContainer>
  );
};
