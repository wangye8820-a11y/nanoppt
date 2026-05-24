import React, { useEffect, useState } from 'react';
import { LoginModal } from './LoginModal';

interface HeroProps {
  onStart: () => void;
}

// --- SUB-COMPONENTS FOR LANDING PAGE SECTIONS ---

const Logo = () => (
  <div className="flex items-center gap-3 select-none">
    <div className="relative w-8 h-8 flex items-center justify-center">
      {/* The Singularity Logo */}
      <div className="absolute inset-0 bg-white blur-md opacity-50 rounded-full animate-pulse"></div>
      <div className="w-2 h-2 bg-white rounded-full z-10 relative shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>
      <svg className="absolute w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100">
        <path d="M50,10 A40,40 0 0,1 90,50" fill="none" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M50,90 A40,40 0 0,1 10,50" fill="none" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
      </svg>
    </div>
    <span className="text-xl font-bold tracking-tighter text-white">NanoPPT</span>
  </div>
);

const SectionTitle = ({ children, sub }: { children?: React.ReactNode, sub: string }) => (
  <div className="mb-12 text-center">
    <span className="text-[10px] font-mono text-blue-400 uppercase tracking-[0.3em] mb-3 block">{sub}</span>
    <h2 className="text-3xl md:text-5xl font-serif-playfair text-white">{children}</h2>
  </div>
);

const CaseCard = ({ title, metric, desc, img }: { title: string, metric: string, desc: string, img: string }) => (
  <div className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-sm border border-white/10 bg-black/40 backdrop-blur-sm transition-all duration-500 hover:border-white/30">
    <div className="absolute inset-0">
      <img src={img} alt={title} className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700 grayscale group-hover:grayscale-0" />
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"></div>
    <div className="absolute bottom-0 left-0 w-full p-8">
      <div className="text-4xl font-light text-white mb-2">{metric}</div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-xs text-zinc-400 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">{desc}</p>
    </div>
  </div>
);

// --- MAIN HERO COMPONENT ---

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const [typedText, setTypedText] = useState('');
  const fullText = "重塑演示体验";
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full bg-black text-white selection:bg-white selection:text-black font-sans overflow-x-hidden">
      
      {/* --- FIXED BACKGROUND CORE (GROK STYLE) --- */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
        {/* The Void Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black opacity-80"></div>
        
        {/* The Singularity */}
        <div className="relative w-[600px] h-[600px] md:w-[800px] md:h-[800px]">
            {/* Accretion Disk */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/5 blur-[100px] rounded-full animate-pulse"></div>
            {/* Event Horizon Ring 1 */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-[0.5px] border-white/10 rounded-full animate-[spin_60s_linear_infinite]"></div>
            {/* Event Horizon Ring 2 */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border-[0.5px] border-white/5 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
            {/* Particle Dust */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] w-[200%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-[1px]"></div>
        </div>
        
        {/* Noise Texture Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full p-6 md:p-8 flex justify-between items-center z-50 mix-blend-difference bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]">
        <Logo />
        <div className="hidden md:flex gap-12 text-xs text-zinc-400 font-medium tracking-widest uppercase">
          <a href="#philosophy" className="hover:text-white transition-colors duration-300">理念</a>
          <a href="#portfolio" className="hover:text-white transition-colors duration-300">成功案例</a>
          <a href="#contact" className="hover:text-white transition-colors duration-300">联系我们</a>
        </div>
        <button 
            onClick={() => setShowLogin(true)}
            className="text-xs font-mono border border-zinc-800 px-6 py-2 bg-black/50 hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest backdrop-blur-md">
          登录 / 注册
        </button>
      </nav>

      {/* --- SCROLLABLE CONTENT WRAPPER --- */}
      <div className="relative z-10">

        {/* SECTION 1: HERO LANDING */}
        <section className="h-screen flex flex-col items-center justify-center text-center px-6">
            <div className="mb-8 flex items-center gap-2 animate-fade-in-up">
               <div className="h-[1px] w-8 bg-zinc-700"></div>
               <span className="text-[10px] font-mono tracking-[0.3em] text-zinc-400 uppercase">
                Nano Banana Pro™ Engine
               </span>
               <div className="h-[1px] w-8 bg-zinc-700"></div>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[1] mb-8 h-auto min-h-[1.1em] mix-blend-screen animate-fade-in-up animation-delay-200">
              {typedText}<span className="animate-pulse text-white inline-block w-3 md:w-6 h-10 md:h-16 bg-white ml-2 align-middle rounded-sm"></span>
            </h1>

            <p className="text-sm md:text-lg text-zinc-400 max-w-xl font-light leading-loose mb-16 tracking-wide animate-fade-in-up animation-delay-400">
              融合瑞士设计美学与生成式 AI 的极致演示工具。<br/>
              <span className="text-zinc-500">让每一次演示都成为艺术品。</span>
            </p>

            <button 
              onClick={onStart}
              className="group relative px-12 py-4 bg-white text-black font-bold tracking-widest uppercase overflow-hidden hover:scale-105 transition-transform duration-300 animate-fade-in-up animation-delay-500"
            >
              <div className="absolute inset-0 bg-blue-50 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out"></div>
              <span className="relative z-10 flex items-center gap-3 text-xs md:text-sm">
                立即开始创建
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </button>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-12 animate-bounce">
                <svg className="w-6 h-6 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </div>
        </section>

        {/* SECTION 2: PHILOSOPHY */}
        <section id="philosophy" className="min-h-[80vh] flex items-center justify-center py-24 px-6 border-t border-white/5 bg-black/40 backdrop-blur-sm">
            <div className="max-w-4xl mx-auto text-center">
                <SectionTitle sub="PHILOSOPHY">设计理念</SectionTitle>
                <div className="grid md:grid-cols-3 gap-12 text-left">
                    <div className="space-y-4">
                        <div className="text-4xl text-zinc-800 font-serif-playfair italic">01</div>
                        <h3 className="text-lg font-bold">极简主义</h3>
                        <p className="text-sm text-zinc-500 leading-relaxed">摒弃繁杂装饰，回归内容本质。我们采用瑞士国际主义风格，确保每一像素都服务于信息的清晰传达。</p>
                    </div>
                    <div className="space-y-4">
                        <div className="text-4xl text-zinc-800 font-serif-playfair italic">02</div>
                        <h3 className="text-lg font-bold">智能驱动</h3>
                        <p className="text-sm text-zinc-500 leading-relaxed">Nano Banana Pro™ 引擎不仅仅是生成文本，它理解视觉层级、色彩心理学与排版韵律。</p>
                    </div>
                    <div className="space-y-4">
                        <div className="text-4xl text-zinc-800 font-serif-playfair italic">03</div>
                        <h3 className="text-lg font-bold">商业美学</h3>
                        <p className="text-sm text-zinc-500 leading-relaxed">专为高端商业场景打造。无论是融资路演还是战略发布，都体现出专业与信任感。</p>
                    </div>
                </div>
            </div>
        </section>

        {/* SECTION 3: PORTFOLIO / CASES */}
        <section id="portfolio" className="py-24 px-6 bg-zinc-950 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                <SectionTitle sub="SUCCESS STORIES">成功案例</SectionTitle>
                <div className="grid md:grid-cols-3 gap-6">
                    <CaseCard 
                        title="TechFlow Series A" 
                        metric="$12M" 
                        desc="TechFlow 利用 NanoPPT 生成的路演幻灯片，成功在 3 周内完成了 A 轮融资。"
                        img="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                    />
                    <CaseCard 
                        title="Moda Fashion Q3" 
                        metric="+45%" 
                        desc="Moda 使用我们的「High Editorial」风格重塑了季度报告，获得了董事会的一致好评。"
                        img="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1888&auto=format&fit=crop"
                    />
                    <CaseCard 
                        title="EcoBuild Strategy" 
                        metric="Global" 
                        desc="EcoBuild 在全球战略发布会上，利用 NanoPPT 的数据可视化功能，清晰展示了未来宏图。"
                        img="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                    />
                </div>
            </div>
        </section>

        {/* SECTION 4: CONTACT */}
        <section id="contact" className="py-32 px-6 flex flex-col items-center justify-center border-t border-white/5 bg-gradient-to-b from-black to-zinc-900">
            <SectionTitle sub="GET IN TOUCH">联系我们</SectionTitle>
            <div className="flex flex-col md:flex-row gap-16 text-center md:text-left">
                <div className="space-y-2">
                    <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">General Inquiries</h4>
                    <p className="text-xl font-light hover:text-blue-400 transition-colors cursor-pointer">hello@nanoppt.com</p>
                </div>
                <div className="space-y-2">
                    <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Headquarters</h4>
                    <p className="text-xl font-light">Shanghai, China</p>
                </div>
                <div className="space-y-2">
                    <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Social</h4>
                    <div className="flex gap-4 justify-center md:justify-start">
                        <span className="cursor-pointer hover:text-blue-400">WeChat</span>
                        <span className="cursor-pointer hover:text-blue-400">X (Twitter)</span>
                        <span className="cursor-pointer hover:text-blue-400">LinkedIn</span>
                    </div>
                </div>
            </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8 border-t border-white/10 bg-black text-center text-[10px] text-zinc-600 font-mono uppercase tracking-widest">
            <p>&copy; 2024 NanoPPT Inc. All Rights Reserved.</p>
        </footer>

      </div>

      {/* LOGIN MODAL */}
      {showLogin && (
        <LoginModal 
            onClose={() => setShowLogin(false)} 
            onLogin={() => {
                setShowLogin(false);
                onStart(); // For demo purposes, login starts the app
            }} 
        />
      )}

    </div>
  );
};