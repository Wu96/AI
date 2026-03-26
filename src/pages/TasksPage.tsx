import { Star, PlusCircle, CheckCircle2 } from 'lucide-react';
import { useMain } from '../contexts/MainContext';
import { cn } from '@/src/lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function TasksPage() {
  const { availableTasks, applyForTask } = useMain();
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);

  const handleApply = (taskId: string) => {
    setApplyingId(taskId);
    setTimeout(() => {
      applyForTask(taskId);
      setApplyingId(null);
      setSuccessId(taskId);
      setTimeout(() => setSuccessId(null), 2000);
    }, 800);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section>
        <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface mb-1">可用任务</h2>
        <p className="text-on-surface-variant text-sm font-medium">发现您的下一个由 AI 驱动的创意挑战。</p>
      </section>

      {/* Category Filter Chips */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
        <button className="whitespace-nowrap bg-primary text-on-primary px-5 py-2 rounded-full font-body text-sm font-semibold transition-all">
          全部
        </button>
        {['UI/UX', '品牌设计', '3D 视觉'].map((cat) => (
          <button
            key={cat}
            className="whitespace-nowrap bg-surface-container text-on-surface-variant px-5 py-2 rounded-full font-body text-sm font-medium hover:bg-surface-container-high transition-all"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Job List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {availableTasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, x: 20 }}
              className="bg-surface-container-lowest rounded-2xl p-5 border border-surface-variant/20 shadow-sm hover:shadow-md transition-shadow relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                    {task.category}
                  </span>
                  <h3 className="text-lg font-bold text-on-surface leading-snug">{task.title}</h3>
                </div>
                <div className="text-primary font-bold text-base bg-primary-container/20 px-3 py-1 rounded-lg">
                  {task.priceRange}
                </div>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-surface-variant/30">
                  <img
                    alt={task.client.name}
                    className="w-full h-full object-cover"
                    src={task.client.avatarUrl}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-sm font-semibold text-on-surface">{task.client.name}</p>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-amber-500 text-amber-500" />
                    <span className="text-xs text-on-surface-variant font-medium">
                      {task.client.rating} ({task.client.reviewsCount} 评价)
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {task.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-surface-container text-on-surface-variant px-2.5 py-1 rounded-md text-[11px] font-semibold"
                  >
                    {tag}
                  </span>
                ))}
                {task.isUrgent && (
                  <span className="bg-error-container/40 text-error px-2.5 py-1 rounded-md text-[11px] font-bold">
                    紧急
                  </span>
                )}
              </div>

              <button
                onClick={() => handleApply(task.id)}
                disabled={applyingId !== null}
                className={cn(
                  "w-full font-bold py-3 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2",
                  successId === task.id
                    ? "bg-secondary text-white"
                    : "bg-surface-container-high text-on-surface hover:bg-primary hover:text-on-primary"
                )}
              >
                {applyingId === task.id ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                    <PlusCircle size={18} />
                  </motion.div>
                ) : successId === task.id ? (
                  <>
                    <CheckCircle2 size={18} />
                    <span>申请成功</span>
                  </>
                ) : (
                  <span>立即申请</span>
                )}
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Publish Call to Action */}
        <div className="bg-primary/5 rounded-2xl p-6 border-2 border-dashed border-primary/20 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
            <PlusCircle size={24} />
          </div>
          <h3 className="font-headline text-lg font-bold text-primary mb-1">发布自定义需求</h3>
          <p className="text-sm text-on-surface-variant mb-4 px-4">没找到合适的？为 AI 专家创建一个自定义简报。</p>
          <button className="text-primary font-bold text-sm underline underline-offset-4 active:text-primary/70">
            开始发布
          </button>
        </div>
      </div>
    </div>
  );
}

