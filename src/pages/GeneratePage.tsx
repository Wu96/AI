import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Box, Cpu, Palette, Zap } from 'lucide-react';
import { useMain } from '../contexts/MainContext';
import { cn } from '@/src/lib/utils';

const STYLES = [
  { id: 'minimal', name: '极简主义', icon: <Box size={18} /> },
  { id: 'cyberpunk', name: '赛博朋克', icon: <Cpu size={18} /> },
  { id: 'artistic', name: '艺术重构', icon: <Palette size={18} /> },
  { id: 'hyper', name: '超写实', icon: <Zap size={18} /> },
];

export default function GeneratePage() {
  const { generateProject } = useMain();
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('minimal');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    
    // Simulate generation time
    setTimeout(() => {
      const styleName = STYLES.find(s => s.id === selectedStyle)?.name || '默认';
      generateProject(prompt.slice(0, 15) + '...', styleName, prompt);
      setIsGenerating(false);
      setShowSuccess(true);
      setPrompt('');
      
      setTimeout(() => setShowSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="space-y-10 pb-10">
      <section className="text-center space-y-4">
        <h2 className="text-4xl font-headline font-bold text-primary tracking-tight">AI 生成中心</h2>
        <p className="text-on-surface-variant max-w-sm mx-auto">
          描述您的构思，让 AI 引擎将其转化为可落地的设计方案。
        </p>
      </section>

      <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-surface-variant/20 space-y-6">
        <div className="space-y-3">
          <label className="text-xs font-bold text-primary uppercase tracking-widest px-1">您的创意 Prompt</label>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="例如：为一个可持续能源公司设计一个极简主义的 3D 标志..."
              className="w-full h-32 bg-surface p-4 rounded-xl border border-surface-variant/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none text-sm leading-relaxed"
            />
            <div className="absolute bottom-3 right-3 text-on-surface-variant/40">
              <Sparkles size={16} />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold text-primary uppercase tracking-widest px-1">预设风格</label>
          <div className="grid grid-cols-2 gap-3">
            {STYLES.map((style) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl border transition-all duration-300",
                  selectedStyle === style.id
                    ? "bg-primary/5 border-primary text-primary"
                    : "bg-surface border-surface-variant/20 text-on-surface-variant hover:border-surface-variant"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center",
                  selectedStyle === style.id ? "bg-primary text-white" : "bg-surface-variant/30"
                )}>
                  {style.icon}
                </div>
                <span className="text-sm font-bold">{style.name}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className={cn(
            "w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-sm transition-all relative overflow-hidden",
            !prompt.trim() || isGenerating
              ? "bg-surface-variant text-on-surface-variant/50 cursor-not-allowed"
              : "bg-primary text-white shadow-lg shadow-primary/20 hover:shadow-xl active:scale-95"
          )}
        >
          {isGenerating ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              >
                <Cpu size={20} />
              </motion.div>
              <span>正在算力生成中...</span>
              <div className="absolute inset-0 bg-white/10 shimmer-progress"></div>
            </>
          ) : (
            <>
              <Send size={18} />
              <span>立即生成项目</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-secondary text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-xl z-50 font-bold"
          >
            <Zap size={18} />
            项目已成功添加至“进行中”
          </motion.div>
        )}
      </AnimatePresence>

      <section className="bg-primary/5 rounded-3xl p-8 border border-primary/10 overflow-hidden relative">
        <div className="relative z-10 space-y-4">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <Sparkles size={24} />
          </div>
          <h3 className="text-xl font-headline font-bold text-primary">算力状态</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            当前 AI 服务器负载较低，您可以快速生成高质量 3D 模型和品牌方案。
          </p>
          <div className="flex items-center gap-2">
            <div className="h-2 flex-1 bg-surface-variant/30 rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-1/3 rounded-full"></div>
            </div>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">32% 占用</span>
          </div>
        </div>
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
      </section>
    </div>
  );
}
