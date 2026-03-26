import { Star } from 'lucide-react';
import { useMain } from '../contexts/MainContext';
import { cn } from '@/src/lib/utils';

export default function ProfilePage() {
  const { userProfile } = useMain();
  const { name, title, bio, avatarUrl, rating, stats, featuredWorks } = userProfile;

  return (
    <div className="space-y-10 pb-10">
      {/* Profile Header */}
      <section className="flex flex-col items-center text-center">
        <div className="relative mb-6">
          <img
            alt={name}
            className="w-28 h-28 rounded-full object-cover ring-2 ring-primary ring-offset-4 ring-offset-surface shadow-2xl"
            src={avatarUrl}
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-lg border border-surface">
            Pro {rating}
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-headline font-bold text-primary tracking-tight">{name}</h2>
          <p className="text-secondary font-semibold text-sm tracking-wide">{title}</p>
          <p className="text-on-surface-variant text-sm leading-relaxed max-w-lg mx-auto mt-2">
            {bio}
          </p>
        </div>
        <div className="flex gap-3 mt-6">
          <button className="bg-primary text-on-primary px-8 py-2 rounded-full font-bold text-sm shadow-sm active:scale-95 transition-all">
            编辑资料
          </button>
          <button className="border border-surface-variant text-on-surface px-8 py-2 rounded-full font-bold text-sm active:scale-95 transition-all">
            设置
          </button>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-surface-container-lowest rounded-2xl border border-surface-variant/30 py-6 px-4 shadow-sm">
        <div className="grid grid-cols-3 divide-x divide-surface-variant/30">
          <div className="text-center px-2">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">总收入</p>
            <p className="text-lg font-headline font-bold text-primary">{stats.totalIncome}</p>
            <p className="text-[10px] text-secondary font-bold mt-1">+12%</p>
          </div>
          <div className="text-center px-2">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">完成任务</p>
            <p className="text-lg font-headline font-bold text-primary">{stats.completedTasks}</p>
            <p className="text-[10px] text-on-surface-variant font-bold mt-1">{stats.onTimeRate} 准时</p>
          </div>
          <div className="text-center px-2">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">满意度</p>
            <p className="text-lg font-headline font-bold text-primary">{stats.satisfaction}</p>
            <div className="flex justify-center text-secondary text-[10px] mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="fill-current" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-headline font-bold text-primary">代表作品</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-[10px] font-bold">精选</button>
            <button className="px-3 py-1 rounded-full text-on-surface-variant text-[10px] font-bold hover:bg-surface-variant">所有</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {featuredWorks.map((work) => (
            <div
              key={work.id}
              className={cn(
                "group relative overflow-hidden rounded-xl border border-surface-variant/20 shadow-sm",
                work.size === 'large' && "col-span-2 aspect-video",
                work.size === 'small' && "aspect-square",
                work.size === 'wide' && "col-span-2 aspect-[21/9]"
              )}
            >
              <img
                alt={work.title}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                src={work.imageUrl}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white text-sm font-bold">{work.title}</p>
                {work.subtitle && <p className="text-white/70 text-[10px]">{work.subtitle}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

