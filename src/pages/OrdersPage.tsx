import { Download, MoreVertical, MessageSquare, CheckCircle } from 'lucide-react';
import { useMain } from '../contexts/MainContext';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function OrdersPage() {
  const { orders, completedTasks, completeOrder } = useMain();

  return (
    <div className="space-y-14">
      {/* Hero Section */}
      <section>
        <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface mb-3">我的订单</h2>
        <p className="text-on-surface-variant font-body leading-relaxed max-w-md">管理您正在进行的智能设计流和最终交付成果。</p>
      </section>

      {/* Active Projects Section */}
      <section>
        <div className="flex items-center justify-between mb-10">
          <h3 className="font-headline text-lg font-bold text-on-surface/80 uppercase tracking-widest">进行中的项目</h3>
          <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            {orders.length} 个正在进行
          </span>
        </div>

        <div className="space-y-10">
          <AnimatePresence mode="popLayout">
            {orders.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-10 bg-surface-container-lowest rounded-2xl border-2 border-dashed border-surface-variant/30"
              >
                <p className="text-on-surface-variant text-sm">暂无进行中的项目，去“任务”或“生成”看看吧！</p>
              </motion.div>
            ) : (
              orders.map((order) => (
                <motion.div
                  key={order.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group bg-surface-container-lowest p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-surface-variant/20 hover:border-primary/20 transition-all duration-500"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
                    <div className="flex-1">
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-2 block">
                        {order.category}
                      </span>
                      <h4 className="text-2xl font-bold font-headline text-on-surface leading-tight group-hover:text-primary transition-colors">
                        {order.title}
                      </h4>
                    </div>
                    <div className="w-20 h-20 rounded-xl overflow-hidden shadow-lg shrink-0">
                      <img
                        className="w-full h-full object-cover"
                        src={order.imageUrl}
                        alt={order.title}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 mb-10">
                    <div className="flex justify-between items-end text-sm">
                      <span className="text-on-surface-variant font-medium">{order.statusText}</span>
                      <span className="font-bold text-primary tabular-nums">{order.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-variant/30 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full shimmer-progress",
                          order.progress < 50 ? "bg-secondary" : "bg-primary"
                        )}
                        style={{ width: `${order.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-xs font-bold text-primary ring-4 ring-primary/5">
                        {order.client.initials}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-on-surface">{order.client.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-medium">
                            截止: {order.client.deadline}
                          </span>
                          <span className="text-[11px] text-secondary font-bold tabular-nums">
                            预估收益: ¥{order.price.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => completeOrder(order.id)}
                        className="px-6 py-3 bg-secondary text-white text-sm font-bold rounded-xl hover:bg-secondary/90 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-secondary/10"
                      >
                        <CheckCircle size={18} />
                        结算并完成
                      </button>
                      <button className="p-3 bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition-all active:scale-95">
                        <MessageSquare size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Completed Jobs Section */}
      <section>
        <div className="flex items-center gap-6 mb-10">
          <h3 className="font-headline text-lg font-bold text-on-surface/80 uppercase tracking-widest whitespace-nowrap">
            已完成的任务
          </h3>
          <div className="h-px w-full bg-surface-variant/30"></div>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {completedTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="group bg-surface-container-low hover:bg-white transition-all duration-300 p-6 rounded-2xl flex items-center justify-between gap-4 border border-transparent hover:border-surface-variant/40 hover:shadow-sm"
              >
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 grayscale group-hover:grayscale-0 transition-all duration-500">
                    <img
                      className="w-full h-full object-cover"
                      src={task.imageUrl}
                      alt={task.title}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h5 className="font-bold text-on-surface font-headline text-lg group-hover:text-primary transition-colors">
                      {task.title}
                    </h5>
                    <p className="text-[11px] text-on-surface-variant uppercase tracking-wide font-medium">
                      {task.company} • 已交付 {task.deliveryDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold text-sm mr-4 tabular-nums">{task.price}</span>
                  <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-highest transition-colors text-on-surface-variant">
                    <Download size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

