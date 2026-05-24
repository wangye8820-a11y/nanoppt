
import React, { useState, useEffect, useCallback } from 'react';
import clsx from 'clsx';
import { OutlineNode, PageDraft, Reference } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface OutlineEditorProps {
  outline: OutlineNode[];
  onUpdate: (newOutline: OutlineNode[]) => void;
  language: 'zh' | 'en';
}

// --- HISTORY HOOK ---
function useHistory<T>(initialState: T) {
  const [history, setHistory] = useState<T[]>([initialState]);
  const [index, setIndex] = useState(0);

  const pushState = (newState: T) => {
    // If we are in the middle of history, cut off the future
    const newHistory = history.slice(0, index + 1);
    newHistory.push(newState);
    // Limit history size to 50
    if (newHistory.length > 50) newHistory.shift();
    
    setHistory(newHistory);
    setIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (index > 0) {
      setIndex(prev => prev - 1);
      return history[index - 1];
    }
    return null;
  };

  const redo = () => {
    if (index < history.length - 1) {
      setIndex(prev => prev + 1);
      return history[index + 1];
    }
    return null;
  };

  return {
    state: history[index],
    pushState,
    undo,
    redo,
    canUndo: index > 0,
    canRedo: index < history.length - 1
  };
}

export const OutlineEditor: React.FC<OutlineEditorProps> = ({ outline: initialOutline, onUpdate, language }) => {
  // Use local history for Undo/Redo
  const { state: outline, pushState, undo, redo, canUndo, canRedo } = useHistory(initialOutline);
  
  // Sync history state back to parent whenever it changes
  useEffect(() => {
    onUpdate(outline);
  }, [outline, onUpdate]);

  const [activeChapterId, setActiveChapterId] = useState<string>(outline[0]?.id);
  const [activePageId, setActivePageId] = useState<string>(outline[0]?.pages?.[0]?.id || '');
  
  // Update active selection when outline structure changes significantly (e.g. deletion)
  useEffect(() => {
    const chapterExists = outline.find(c => c.id === activeChapterId);
    if (!chapterExists && outline.length > 0) {
        setActiveChapterId(outline[0].id);
        if (outline[0].pages?.[0]) setActivePageId(outline[0].pages[0].id);
    } else if (chapterExists) {
        // If active page deleted, select first available
        const pageExists = chapterExists.pages?.find(p => p.id === activePageId);
        if (!pageExists && chapterExists.pages && chapterExists.pages.length > 0) {
            setActivePageId(chapterExists.pages[0].id);
        }
    }
  }, [outline, activeChapterId, activePageId]);

  // Find active data for rendering
  const activeChapterIndex = outline.findIndex(n => n.id === activeChapterId);
  const activeChapter = outline[activeChapterIndex];
  const activePageIndex = activeChapter?.pages?.findIndex(p => p.id === activePageId) ?? -1;
  const activePage = activeChapter?.pages?.[activePageIndex];

  // --- ACTIONS ---

  const handleUndo = () => undo();
  const handleRedo = () => redo();

  // Helper to commit change to history
  const commitChange = (newOutline: OutlineNode[]) => {
      pushState(newOutline);
  };

  const handleUpdatePage = (field: keyof PageDraft, value: any) => {
    if (!activeChapter || !activePage) return;
    const newOutline = JSON.parse(JSON.stringify(outline)); // Deep clone
    const targetChapter = newOutline[activeChapterIndex];
    targetChapter.pages[activePageIndex][field] = value;
    commitChange(newOutline);
  };

  const handleUpdateContentPoint = (idx: number, text: string) => {
      if (!activePage) return;
      const newPoints = [...activePage.contentPoints];
      newPoints[idx] = text;
      handleUpdatePage('contentPoints', newPoints);
  };

  const handleAddContentPoint = () => {
      if (!activePage) return;
      handleUpdatePage('contentPoints', [...activePage.contentPoints, "新观点..."]);
  };

  const handleAddReference = () => {
      if (!activePage) return;
      const newRefs = [...(activePage.references || []), { title: "New Source", url: "https://" }];
      handleUpdatePage('references', newRefs);
  };

  const handleUpdateRef = (idx: number, field: keyof Reference, val: string) => {
      if (!activePage?.references) return;
      const newRefs = [...activePage.references];
      newRefs[idx] = { ...newRefs[idx], [field]: val };
      handleUpdatePage('references', newRefs);
  };

  const handleMovePage = (direction: -1 | 1) => {
      if (!activeChapter || !activeChapter.pages) return;
      const newOutline = JSON.parse(JSON.stringify(outline));
      const pages = newOutline[activeChapterIndex].pages;
      
      const newIndex = activePageIndex + direction;
      if (newIndex < 0 || newIndex >= pages.length) return;
      
      [pages[activePageIndex], pages[newIndex]] = [pages[newIndex], pages[activePageIndex]];
      commitChange(newOutline);
  };

  const handleAddPage = () => {
      if (!activeChapter) return;
      const newPage: PageDraft = {
          id: `draft-${Date.now()}`,
          title: "新页面",
          contentPoints: ["新论点"],
          references: []
      };
      
      const newOutline = JSON.parse(JSON.stringify(outline));
      newOutline[activeChapterIndex].pages.push(newPage);
      commitChange(newOutline);
      setActivePageId(newPage.id);
  };

  const handleDeletePage = () => {
      if (!activeChapter || !activePage) return;
      if (!window.confirm("确定删除此页面吗？")) return;

      const newOutline = JSON.parse(JSON.stringify(outline));
      newOutline[activeChapterIndex].pages.splice(activePageIndex, 1);
      commitChange(newOutline);
  };

  return (
    <div className="flex w-full h-full bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
      
      {/* COLUMN 1: LEFT SIDEBAR (TREE STRUCTURE) */}
      <div className="w-72 border-r border-zinc-800 bg-zinc-950 flex flex-col">
          <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">研究报告目录</h3>
              <div className="flex gap-1">
                 <button onClick={handleAddPage} className="p-1 hover:bg-zinc-800 rounded text-zinc-400" title="添加页面">+</button>
              </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
              {outline.map((chapter) => (
                  <div key={chapter.id} className="mb-2">
                      <div 
                        onClick={() => setActiveChapterId(chapter.id)}
                        className={clsx(
                            "px-3 py-2 rounded text-xs font-bold truncate cursor-pointer transition-colors flex items-center gap-2",
                            activeChapterId === chapter.id ? "text-white bg-zinc-800" : "text-zinc-500 hover:text-zinc-300"
                        )}
                      >
                          <span className="opacity-50 font-mono">CH.</span>
                          {chapter.title}
                      </div>
                      
                      {/* Nested Pages Tree */}
                      {activeChapterId === chapter.id && (
                          <div className="ml-4 mt-1 border-l border-zinc-800 pl-2 space-y-1">
                              {chapter.pages?.map((page, pIdx) => (
                                  <div 
                                    key={page.id}
                                    onClick={() => setActivePageId(page.id)}
                                    className={clsx(
                                        "px-3 py-1.5 rounded text-[11px] truncate cursor-pointer transition-all border border-transparent flex justify-between group",
                                        activePageId === page.id ? "bg-blue-900/20 text-blue-400 border-blue-900/50" : "text-zinc-600 hover:text-zinc-400 hover:bg-zinc-900"
                                    )}
                                  >
                                      <span>{pIdx + 1}. {page.title}</span>
                                  </div>
                              ))}
                              <div 
                                onClick={handleAddPage}
                                className="px-3 py-1.5 text-[10px] text-zinc-700 hover:text-blue-400 cursor-pointer flex items-center gap-2 border border-dashed border-zinc-800 rounded mt-2 hover:border-zinc-700"
                              >
                                  + 新增小节
                              </div>
                          </div>
                      )}
                  </div>
              ))}
          </div>
      </div>

      {/* COLUMN 2: CENTER (MAIN EDITOR) */}
      <div className="flex-1 bg-zinc-900 flex flex-col relative">
          
          {/* EDITOR TOOLBAR (NEW) */}
          <div className="h-12 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-950">
              <div className="flex items-center gap-3">
                  <div className="flex bg-zinc-900 rounded-md border border-zinc-800 p-0.5">
                      <button 
                        onClick={handleUndo} 
                        disabled={!canUndo} 
                        className="p-1.5 hover:bg-zinc-800 rounded text-zinc-400 disabled:opacity-30 disabled:cursor-not-allowed" 
                        title="撤销 (Undo)"
                      >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" /></svg>
                      </button>
                      <div className="w-px bg-zinc-800 mx-0.5"></div>
                      <button 
                        onClick={handleRedo} 
                        disabled={!canRedo} 
                        className="p-1.5 hover:bg-zinc-800 rounded text-zinc-400 disabled:opacity-30 disabled:cursor-not-allowed" 
                        title="重做 (Redo)"
                      >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6" /></svg>
                      </button>
                  </div>
                  <div className="h-4 w-px bg-zinc-800"></div>
                  <div className="text-xs text-zinc-500 font-mono">深度研究模式 (Deep Research)</div>
              </div>
              
              <div className="flex gap-2">
                  <button onClick={() => handleMovePage(-1)} className="p-1.5 hover:bg-zinc-800 rounded text-zinc-400" title="上移页面">↑</button>
                  <button onClick={() => handleMovePage(1)} className="p-1.5 hover:bg-zinc-800 rounded text-zinc-400" title="下移页面">↓</button>
                  <button onClick={handleDeletePage} className="p-1.5 hover:bg-red-900/30 text-zinc-400 hover:text-red-400 rounded transition-colors ml-2" title="删除页面">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
              </div>
          </div>

          {activePage ? (
              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-zinc-900">
                  <div className="max-w-3xl mx-auto space-y-8 animate-fade-in-up">
                      {/* Title Input */}
                      <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest text-blue-500 font-bold">页面标题 (Title)</label>
                          <input 
                              value={activePage.title}
                              onChange={(e) => handleUpdatePage('title', e.target.value)}
                              className="w-full bg-transparent text-3xl font-bold text-white border-b border-zinc-700 pb-2 focus:border-blue-500 focus:outline-none placeholder:text-zinc-700"
                              placeholder="输入页面标题"
                          />
                      </div>

                      {/* Content Points */}
                      <div className="space-y-4">
                          <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold flex justify-between">
                              <span>深度报告正文 (AI 生成)</span>
                              <span className="text-zinc-600">支持多图布局解析</span>
                          </label>
                          {activePage.contentPoints.map((point, idx) => (
                              <div key={idx} className="flex gap-3 group">
                                  <div className="mt-3 w-1.5 h-1.5 rounded-full bg-zinc-700 shrink-0 group-focus-within:bg-blue-500 transition-colors"></div>
                                  <textarea 
                                      value={point}
                                      onChange={(e) => handleUpdateContentPoint(idx, e.target.value)}
                                      className="flex-1 bg-zinc-950/50 border border-zinc-800 rounded p-4 text-sm text-zinc-300 focus:border-blue-500 focus:outline-none focus:bg-zinc-950 transition-all resize-none min-h-[100px] leading-relaxed"
                                      placeholder="输入核心论点或描述..."
                                  />
                                  <button 
                                    onClick={() => handleUpdatePage('contentPoints', activePage.contentPoints.filter((_, i) => i !== idx))}
                                    className="text-zinc-700 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity self-center px-2"
                                  >
                                      ×
                                  </button>
                              </div>
                          ))}
                          <button 
                              onClick={handleAddContentPoint}
                              className="w-full py-3 border border-dashed border-zinc-800 rounded text-xs text-zinc-500 hover:border-zinc-600 hover:text-zinc-400 transition-all"
                          >
                              + 添加论点
                          </button>
                      </div>
                  </div>
              </div>
          ) : (
              <div className="flex-1 flex items-center justify-center text-zinc-600 text-sm flex-col gap-2">
                  <div className="text-4xl opacity-20">📝</div>
                  请在左侧目录选择一个页面进行编辑
              </div>
          )}
      </div>

      {/* COLUMN 3: RIGHT SIDEBAR (REFERENCES) */}
      <div className="w-64 border-l border-zinc-800 bg-zinc-950 flex flex-col">
          <div className="p-4 border-b border-zinc-800 bg-zinc-900/50">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">引用与来源</h3>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
              {activePage?.references && activePage.references.length > 0 ? (
                  activePage.references.map((ref, idx) => (
                      <div key={idx} className="bg-zinc-900 border border-zinc-800 rounded p-3 space-y-2 group hover:border-zinc-700 transition-colors">
                          <input 
                              value={ref.title}
                              onChange={(e) => handleUpdateRef(idx, 'title', e.target.value)}
                              className="w-full bg-transparent text-xs font-bold text-white focus:outline-none placeholder:text-zinc-700"
                              placeholder="来源名称"
                          />
                          <input 
                              value={ref.url}
                              onChange={(e) => handleUpdateRef(idx, 'url', e.target.value)}
                              className="w-full bg-transparent text-[10px] text-blue-400 focus:outline-none truncate placeholder:text-zinc-700"
                              placeholder="https://..."
                          />
                          <div className="flex justify-end pt-1 border-t border-zinc-800/50 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => {
                                  const newRefs = activePage.references?.filter((_, i) => i !== idx);
                                  handleUpdatePage('references', newRefs);
                              }} className="text-[9px] text-red-500 hover:underline">删除</button>
                          </div>
                      </div>
                  ))
              ) : (
                  <div className="text-[10px] text-zinc-600 text-center py-4">无引用数据</div>
              )}
              
              {activePage && (
                  <button onClick={handleAddReference} className="w-full py-2 bg-zinc-900 border border-zinc-800 rounded text-[10px] text-zinc-400 hover:text-white transition-colors">
                      + 添加引用链接
                  </button>
              )}

              {/* AI Suggestions Mock */}
              <div className="mt-8 pt-4 border-t border-zinc-800">
                  <h4 className="text-[9px] font-bold text-zinc-600 uppercase mb-2">AI 推荐来源</h4>
                  <div className="space-y-2">
                      <div className="flex items-center gap-2 p-2 rounded hover:bg-zinc-900 cursor-pointer transition-colors group">
                          <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                          <span className="text-[10px] text-zinc-500 group-hover:text-zinc-300 truncate">Statista: 2024 全球趋势</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded hover:bg-zinc-900 cursor-pointer transition-colors group">
                          <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                          <span className="text-[10px] text-zinc-500 group-hover:text-zinc-300 truncate">麦肯锡 Q3 季度报告</span>
                      </div>
                  </div>
              </div>
          </div>
      </div>

    </div>
  );
};
