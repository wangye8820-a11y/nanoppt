
import React, { useState } from 'react';
import clsx from 'clsx';

interface LoginModalProps {
  onClose: () => void;
  onLogin: () => void;
}

type LoginMethod = 'phone' | 'email' | 'wechat';

export const LoginModal: React.FC<LoginModalProps> = ({ onClose, onLogin }) => {
  const [method, setMethod] = useState<LoginMethod>('phone');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in-up">
      <div className="bg-nano-charcoal border border-nano-border w-full max-w-md rounded-2xl overflow-hidden shadow-2xl relative">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="p-8">
          <h2 className="text-2xl font-semibold text-white mb-1 text-center">Welcome Back</h2>
          <p className="text-zinc-500 text-xs text-center mb-8 tracking-widest uppercase">NanoPPT Identity System</p>

          {/* Tabs */}
          <div className="flex p-1 bg-black/40 rounded-lg mb-8">
            {(['phone', 'email', 'wechat'] as LoginMethod[]).map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={clsx(
                  "flex-1 py-2 text-xs font-medium rounded-md transition-all duration-300",
                  method === m ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {m === 'phone' && '手机验证'}
                {m === 'email' && '邮箱密码'}
                {m === 'wechat' && '微信扫码'}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="min-h-[220px]">
            {method === 'phone' && (
              <div className="space-y-4 animate-fade-in-up">
                <div>
                  <label className="block text-xs text-zinc-500 mb-2 uppercase tracking-wider">手机号码</label>
                  <div className="flex bg-black/20 border border-zinc-700 rounded-lg overflow-hidden focus-within:border-blue-500 transition-colors">
                    <span className="px-3 py-3 text-zinc-400 text-sm border-r border-zinc-700">+86</span>
                    <input type="tel" className="flex-1 bg-transparent px-3 text-white text-sm focus:outline-none" placeholder="139 0000 0000" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 mb-2 uppercase tracking-wider">验证码</label>
                  <div className="flex gap-2">
                    <input type="text" className="flex-1 bg-black/20 border border-zinc-700 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-blue-500" placeholder="6位数字" />
                    <button className="px-4 bg-zinc-800 text-zinc-300 text-xs rounded-lg border border-zinc-700 hover:bg-zinc-700 transition-colors whitespace-nowrap">获取验证码</button>
                  </div>
                </div>
              </div>
            )}

            {method === 'email' && (
              <div className="space-y-4 animate-fade-in-up">
                <div>
                  <label className="block text-xs text-zinc-500 mb-2 uppercase tracking-wider">电子邮箱</label>
                  <input type="email" className="w-full bg-black/20 border border-zinc-700 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-blue-500" placeholder="name@company.com" />
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 mb-2 uppercase tracking-wider">密码</label>
                  <input type="password" className="w-full bg-black/20 border border-zinc-700 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-blue-500" placeholder="••••••••" />
                </div>
              </div>
            )}

            {method === 'wechat' && (
              <div className="flex flex-col items-center justify-center animate-fade-in-up py-4">
                <div className="w-32 h-32 bg-white rounded-lg p-2 mb-4 flex items-center justify-center relative overflow-hidden group">
                   {/* QR Placeholder */}
                   <div className="absolute inset-0 bg-[url('https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=NanoPPT_Login')] bg-cover bg-center opacity-90 group-hover:opacity-100 transition-opacity"></div>
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-white/90 transition-opacity">
                      <div className="text-black font-bold text-xs">点击刷新</div>
                   </div>
                </div>
                <p className="text-zinc-500 text-xs">请使用微信扫描二维码登录</p>
              </div>
            )}
          </div>

          {/* Action Button */}
          {method !== 'wechat' && (
            <button 
              onClick={onLogin}
              className="w-full mt-6 py-3 bg-white text-black font-bold text-sm rounded-lg hover:bg-zinc-200 transition-colors tracking-wide"
            >
              登 录
            </button>
          )}
          
          <div className="mt-6 text-center">
             <span className="text-[10px] text-zinc-600">
               登录即代表您同意 <a href="#" className="underline hover:text-zinc-400">服务条款</a> 和 <a href="#" className="underline hover:text-zinc-400">隐私政策</a>
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};
