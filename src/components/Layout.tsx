import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Bell, Sparkles, Briefcase, ShoppingBag, User, X, Check } from 'lucide-react';
import { useMain } from '../contexts/MainContext';
import { cn } from '@/src/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  const { notifications, markAsRead } = useMain();
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Top App Bar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-surface-variant/30 flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-4">
          <button className="text-primary hover:bg-surface-container-high p-2 rounded-full transition-all active:scale-95">
            <Menu size={24} />
          </button>
          <h1 className="text-xl font-bold tracking-tight text-primary font-headline">AI 设计中心</h1>
        </div>
        <div className="flex items-center gap-2 relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="text-primary hover:bg-surface-container-high p-2 rounded-full transition-all active:scale-95 relative"
          >
            <Bell size={24} />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-error text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowNotifications(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-14 right-0 w-80 bg-white rounded-2xl shadow-2xl border border-surface-variant/30 z-50 overflow-hidden"
                >
                  <div className="p-4 border-b border-surface-variant/20 flex justify-between items-center bg-surface-container-lowest">
                    <h3 className="font-bold text-sm text-primary uppercase tracking-widest">最新通知</h3>
                    <button onClick={() => setShowNotifications(false)}>
                      <X size={16} className="text-on-surface-variant" />
                    </button>
                  </div>
                  <div className="max-h-[60vh] overflow-y-auto p-2 space-y-2">
                    {notifications.length === 0 ? (
                      <div className="py-10 text-center text-on-surface-variant text-xs italic">
                        暂无新通知
                      </div>
                    ) : (
                      notifications.map(note => (
                        <div 
                          key={note.id}
                          onClick={() => markAsRead(note.id)}
                          className={cn(
                            "p-3 rounded-xl transition-all cursor-pointer border",
                            note.isRead 
                              ? "bg-surface border-transparent" 
                              : "bg-primary/5 border-primary/10"
                          )}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-bold text-xs text-on-surface">{note.title}</span>
                            <span className="text-[10px] text-on-surface-variant">{note.timestamp}</span>
                          </div>
                          <p className="text-[11px] text-on-surface-variant leading-relaxed">
                            {note.message}
                          </p>
                          {!note.isRead && (
                            <div className="mt-2 flex justify-end">
                              <span className="text-[9px] font-bold text-primary uppercase tracking-tighter flex items-center gap-1">
                                <Check size={10} /> 标记已读
                              </span>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-24 pb-32">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 max-w-3xl mx-auto"
        >
          {children}
        </motion.div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-white/90 backdrop-blur-2xl border-t border-surface-variant/20 z-50">
        <NavItem
          icon={<Sparkles size={26} />}
          label="生成"
          active={activeTab === 'generate'}
          onClick={() => onTabChange('generate')}
        />
        <NavItem
          icon={<Briefcase size={26} />}
          label="任务"
          active={activeTab === 'tasks'}
          onClick={() => onTabChange('tasks')}
        />
        <NavItem
          icon={<ShoppingBag size={26} />}
          label="订单"
          active={activeTab === 'orders'}
          onClick={() => onTabChange('orders')}
          hasDot={unreadCount > 0} // Using unread notes as a hint for orders too if relevant
        />
        <NavItem
          icon={<User size={26} />}
          label="个人"
          active={activeTab === 'profile'}
          onClick={() => onTabChange('profile')}
        />
      </nav>
    </div>
  );
}

function NavItem({
  icon,
  label,
  active,
  onClick,
  hasDot,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  hasDot?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center px-5 py-1 transition-all active:scale-90 relative",
        active ? "text-primary" : "text-on-surface-variant/60 hover:text-primary"
      )}
    >
      <div className={cn(active && "[&>svg]:fill-current")}>
        {icon}
      </div>
      <span className="font-body text-[10px] font-bold uppercase tracking-widest mt-1">{label}</span>
      {hasDot && !active && (
        <div className="absolute -top-1 right-4 w-1.5 h-1.5 bg-error rounded-full"></div>
      )}
    </button>
  );
}
