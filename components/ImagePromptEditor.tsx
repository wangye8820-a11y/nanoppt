
import React, { useState } from 'react';

interface ImagePromptEditorProps {
  initialPrompt: string;
  onSave: (newPrompt: string, shouldRegenerate: boolean) => void;
  onCancel: () => void;
}

export const ImagePromptEditor: React.FC<ImagePromptEditorProps> = ({ initialPrompt, onSave, onCancel }) => {
  const [prompt, setPrompt] = useState(initialPrompt);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in-up">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden">
        
        <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-950">
          <h3 className="text-white font-medium text-sm">编辑图片描述词 (Image Prompt)</h3>
          <button onClick={onCancel} className="text-zinc-500 hover:text-white">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-6">
          <p className="text-xs text-zinc-400 mb-2">
            AI 自动匹配的关键词。您可以修改它来控制画面内容。
          </p>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-32 bg-black/20 border border-zinc-700 rounded-lg p-3 text-sm text-zinc-200 focus:border-blue-500 focus:outline-none resize-none leading-relaxed"
            placeholder="输入画面描述，例如：futuristic city, blue neon lights..."
          />
        </div>

        <div className="p-4 border-t border-zinc-800 bg-zinc-950 flex justify-end gap-3">
          <button 
            onClick={() => onSave(prompt, false)}
            className="px-4 py-2 text-xs text-zinc-400 hover:text-white transition-colors"
          >
            仅保存描述
          </button>
          <button 
            onClick={() => onSave(prompt, true)}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded shadow-lg shadow-blue-900/20 transition-all flex items-center gap-2"
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            保存并重绘 (10🪙)
          </button>
        </div>

      </div>
    </div>
  );
};
