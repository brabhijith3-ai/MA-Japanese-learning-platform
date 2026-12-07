/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Trophy, Flame, BookOpen, Sparkles, Lock, CheckCircle, GraduationCap, Compass, HelpCircle } from 'lucide-react';
import { User } from '../types';

interface AchievementsProps {
  user: User;
}

interface AchievementTemplate {
  id: string;
  icon: string | React.ElementType;
  title: string;
  description: string;
  criterion: string;
  checkUnlocked: (u: User) => boolean;
}

export default function Achievements({ user }: AchievementsProps) {

  const achievementsList: AchievementTemplate[] = [
    {
      id: 'ach_1',
      icon: Flame,
      title: 'First Flame · 初心',
      description: 'Step into the Dojo. Successfully complete your very first lesson module.',
      criterion: 'Completed at least 1 lesson.',
      checkUnlocked: (u) => u.completed_lessons.length >= 1
    },
    {
      id: 'ach_2',
      icon: Compass,
      title: 'Placed Spirit · 道徳',
      description: 'Complete the cinema-style initial Japanese placement test.',
      criterion: 'Completed placement test.',
      checkUnlocked: (u) => u.placement_level !== null
    },
    {
      id: 'ach_3',
      icon: Trophy,
      title: 'Tenacious Warrior · 忍耐',
      description: 'Host and sustain a daily study burning fire streak of 5 days or more.',
      criterion: 'Sustained 5+ day streak.',
      checkUnlocked: (u) => u.streak_days >= 5
    },
    {
      id: 'ach_4',
      icon: Sparkles,
      title: 'Swordless Samurai · 無刀侍',
      description: 'Reach a level standing beyond normal beginners. Acquire total points of 1,500 XP.',
      criterion: 'Accumulate 1,500+ XP.',
      checkUnlocked: (u) => u.xp_points >= 1500
    },
    {
      id: 'ach_5',
      icon: BookOpen,
      title: 'The Bibliophile · 書家',
      description: 'Catalog your reading bookshelf. Add 2 or more professional handbooks to your dashboard.',
      criterion: 'Collect 2+ library books.',
      checkUnlocked: (u) => u.reading_list.length >= 2
    },
    {
      id: 'ach_6',
      icon: GraduationCap,
      title: 'Summit Seeker · 頂点',
      description: 'Acquire prestigious advanced credentials. Pass the Final Mastery Test under strict parameters.',
      criterion: 'Completed final test attempt.',
      checkUnlocked: (u) => u.test_attempts.some(attempt => attempt.test_type === 'final')
    },
    {
      id: 'ach_7',
      icon: HelpCircle,
      title: 'Dojo Grandmaster · 家元',
      description: 'Successfully pass the supreme curriculum map. Master fully high-grade Japanese language formats.',
      criterion: 'Complete 4+ lessons.',
      checkUnlocked: (u) => u.completed_lessons.length >= 4
    }
  ];

  // Title level algorithm matching sidebar
  const getLevelStanding = (xp: number) => {
    if (xp < 1000) return 'Wanderer';
    if (xp < 2000) return 'Student 門下生';
    if (xp < 3000) return 'Scholar 学者';
    if (xp < 4000) return 'Ronin 浪人';
    if (xp < 5000) return 'Samurai 侍';
    return 'Sensei 先生';
  };

  const currentTitle = getLevelStanding(user.xp_points);
  const nextTargetXp = Math.floor(user.xp_points / 1000) * 1000 + 1000;
  const xpProgressPercent = Math.min(100, (user.xp_points % 1000) / 10);

  const unlockedCount = achievementsList.filter(a => a.checkUnlocked(user)).length;

  return (
    <div id="achievements-viewport" className="space-y-8 pb-12">
      
      {/* Title */}
      <div className="border-b border-gold/10 pb-6">
        <span className="text-[10px] font-grotesk tracking-[0.25em] text-gold uppercase">DOJO TOURNAMENT</span>
        <h1 className="text-3xl md:text-4xl font-mincho font-bold text-paper mt-1">
          Achievements & Badges · 栄誉
        </h1>
        <p className="text-xs text-silver mt-2">
          Earn professional badges of status, unlock dynamic titles, and display your standing as you climb the ranks.
        </p>
      </div>

      {/* Main summary row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Progress box */}
        <div className="md:col-span-2 bg-obsidian border border-gold/10 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono text-gold-glow">CURRENT TITLE</span>
                <h3 className="text-2xl font-serif-jp font-bold text-paper mt-1">{currentTitle}</h3>
              </div>
              <span className="text-xs font-mono text-silver uppercase bg-ink/75 border border-gold/5 px-3 py-1 rounded">
                Level {Math.floor(user.xp_points / 1000) + 1}
              </span>
            </div>
            
            <p className="text-xs text-silver mt-3 max-w-md">
              Earn another **{nextTargetXp - user.xp_points} XP** to reach the next status level and unlock more advanced features.
            </p>
          </div>

          <div className="mt-6">
            <div className="flex justify-between text-xs text-silver font-mono mb-1.5">
              <span>{user.xp_points} XP COMPLETED</span>
              <span>{nextTargetXp} XP FOR LEVEL UP</span>
            </div>
            <div className="w-full h-2.5 bg-ink rounded-full overflow-hidden border border-gold/10 shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-gold to-gold-glow rounded-full shadow-[0_0_10px_rgba(201,168,76,0.3)] transition-all duration-500"
                style={{ width: `${xpProgressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Badges ratio widget */}
        <div className="bg-gradient-to-br from-obsidian to-ink border border-gold/10 rounded-2xl p-6 text-center flex flex-col justify-center items-center">
          <Trophy className="w-10 h-10 text-gold-glow mb-3 animate-pulse" />
          <h4 className="text-sm font-mincho text-paper">Unlock standing ratio</h4>
          <p className="text-3xl font-mono font-bold text-gold mt-1">
            {unlockedCount} / {achievementsList.length}
          </p>
          <p className="text-xs text-[#8A8A9A] mt-2 leading-relaxed">
            Acquire all {achievementsList.length} badges to receive the legendary **Grand Master Certificate of Honor**.
          </p>
        </div>

      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievementsList.map((ach) => {
          const isUnlocked = ach.checkUnlocked(user);
          const Icon = ach.icon;

          return (
            <div 
              key={ach.id} 
              className={`rounded-2xl border transition-all duration-300 p-6 flex gap-4 backdrop-blur-md relative overflow-hidden ${
                isUnlocked 
                  ? 'bg-obsidian border-gold/20 shadow-lg' 
                  : 'bg-obsidian/45 border-gold/5 opacity-55'
              }`}
              id={`achievement-card-${ach.id}`}
            >
              {/* Unlocked background watermark seal */}
              {isUnlocked && (
                <div className="absolute right-3 bottom-0 text-[8rem] font-serif-jp text-gold/2 pointer-events-none select-none">
                  勝
                </div>
              )}

              {/* Leading Icon design */}
              <div className="shrink-0">
                <div className={`w-14 h-14 rounded-full border flex items-center justify-center transition-transform ${
                  isUnlocked 
                    ? 'border-gold bg-gold/10 text-gold-glow rotate-12 scale-110 shadow-[0_0_12px_rgba(201,168,76,0.2)]' 
                    : 'border-gold/5 bg-ink text-silver/30'
                }`}>
                  {typeof Icon === 'string' ? (
                    <span className="text-2xl font-serif-jp">{Icon}</span>
                  ) : (
                    <Icon className="w-6 h-6" />
                  )}
                </div>
              </div>

              {/* Data block */}
              <div className="space-y-1.5 min-w-0 pr-3 z-10">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-base font-mincho font-bold text-paper">
                    {ach.title}
                  </h4>
                  {isUnlocked && (
                    <span className="bg-gold/15 text-gold-glow text-[9px] font-mono font-black border border-gold/30 px-2 py-0.5 rounded uppercase">
                      UNLOCKED
                    </span>
                  )}
                </div>
                
                <p className="text-xs text-silver mt-1 leading-relaxed">
                  {ach.description}
                </p>

                <div className="pt-2 border-t border-gold/5 flex justify-between items-center text-[10px] text-silver font-mono">
                  <span>CRITERION: {ach.criterion}</span>
                  {isUnlocked ? (
                    <span className="flex items-center gap-1 text-gold"><CheckCircle className="w-3.5 h-3.5 text-gold" /> Cleared</span>
                  ) : (
                    <span className="flex items-center gap-1 text-silver/60"><Lock className="w-3.5 h-3.5" /> Locked</span>
                  )}
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
