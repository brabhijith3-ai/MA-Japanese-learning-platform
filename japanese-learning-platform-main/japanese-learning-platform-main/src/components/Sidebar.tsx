/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  ScrollText,
  Layers,
  Library,
  Award,
  FileCheck,
  Gauge,
  Settings,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Flame,
  Sparkles
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  user: User | null;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ user, activeTab, onSelectTab, onLogout }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  const xpRequiredForNextLevel = 1000;
  const currentXPPercent = Math.min(100, (user.xp_points % xpRequiredForNextLevel) / 10);
  const currentTitleLevel = Math.floor(user.xp_points / xpRequiredForNextLevel) + 1;

  const getLevelTitle = (xp: number) => {
    if (xp < 1000) return 'Wanderer';
    if (xp < 2000) return 'Student 門下生';
    if (xp < 3000) return 'Scholar 学者';
    if (xp < 4000) return 'Ronin 浪人';
    if (xp < 5000) return 'Samurai 侍';
    if (xp < 6000) return 'Sensei 先生';
    return 'Shogun 将軍';
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'learn', label: 'Textbook Syllabus', icon: BookOpen },
    { id: 'reference', label: 'Summary & Appendices', icon: ScrollText },
    { id: 'flashcards', label: 'Flashcards', icon: Layers },
    { id: 'library', label: 'Book Library & PDF', icon: Library },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'certificates', label: 'Certificates', icon: FileCheck },
    { id: 'final-test', label: 'Mastery Test', icon: Gauge },
    { id: 'profile', label: 'Profile Settings', icon: Settings }
  ];

  const handleNavClick = (id: string) => {
    onSelectTab(id);
    setIsOpen(false);
  };

  return (
    <>
      <div className="lg:hidden flex items-center justify-between px-6 py-4 bg-obsidian/90 border-b border-gold/10 sticky top-0 z-40 backdrop-blur-md">
        <button
          type="button"
          onClick={() => handleNavClick('dashboard')}
          id="mobile-logo-dashboard-btn"
          title="Go to Dashboard"
          className="flex items-center gap-2 text-left cursor-pointer hover:opacity-85 transition-opacity"
        >
          <span className="text-xl font-mincho font-bold text-gold tracking-widest">間 (Ma)</span>
          <span className="text-[10px] uppercase font-grotesk tracking-widest text-[#8A8A9A]">
            Minna no Nihongo
          </span>
        </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-silver hover:text-gold p-1 cursor-pointer transition-colors"
          aria-label="Toggle Menu"
          id="mobile-menu-toggle"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div
        id="sidebar-container"
        className={`fixed lg:sticky top-0 left-0 h-screen w-72 bg-ink border-r border-gold/10 z-50 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="overflow-y-auto flex-1">
          <div className="px-8 py-7 border-b border-gold/5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              id="desktop-logo-dashboard-btn"
              title="Go to Dashboard"
              className="flex items-center gap-3 text-left w-full cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-full border border-gold/30 group-hover:border-gold flex items-center justify-center bg-obsidian shadow-inner transition-colors">
                <span className="text-xl font-mincho font-bold text-gold">間</span>
              </div>
              <div>
                <h1 className="text-lg font-mincho font-bold text-paper group-hover:text-gold-glow tracking-wider transition-colors">
                  間 (Ma)
                </h1>
                <p className="text-[10px] font-grotesk tracking-[0.2em] text-gold/60 uppercase">
                  Minna no Nihongo
                </p>
              </div>
            </button>
          </div>

          <div className="p-5 mx-4 my-4 rounded-xl bg-obsidian/60 border border-gold/5 flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium text-paper truncate font-sans max-w-[150px]">
                  {user.name}
                </h3>
                <p className="text-[11px] font-grotesk text-gold font-medium mt-0.5 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-gold-glow animate-pulse" />
                  {getLevelTitle(user.xp_points)} (Lvl {currentTitleLevel})
                </p>
                <p className="text-[10px] text-silver font-mono mt-1">{user.current_level}</p>
              </div>

              <div
                className="flex items-center gap-1 bg-gold/10 px-2 py-0.5 rounded-full border border-gold/20"
                title="Daily Streak"
              >
                <Flame className="w-4 h-4 text-[#E8A5B0] fill-[#E8A5B0]" />
                <span className="text-xs font-mono font-bold text-gold">{user.streak_days}</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] font-mono text-silver mb-1">
                <span>XP {user.xp_points}</span>
                <span>Next Lvl: {currentTitleLevel * xpRequiredForNextLevel}</span>
              </div>
              <div className="h-1.5 w-full bg-ink rounded-full overflow-hidden border border-gold/10">
                <div
                  className="h-full bg-gradient-to-r from-gold to-gold-glow rounded-full shadow-[0_0_10px_rgba(201,168,76,0.5)] transition-all duration-500"
                  style={{ width: `${currentXPPercent}%` }}
                />
              </div>
            </div>
          </div>

          <nav className="px-4 space-y-1 pb-4">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive =
                activeTab === item.id || (item.id === 'learn' && activeTab.startsWith('learn:'));
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`w-full flex items-center gap-3.5 px-4 py-2.5 rounded-lg text-sm font-sans font-medium pointer-events-auto cursor-pointer transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-gold/15 to-gold/5 text-gold-glow border-l-2 border-gold font-medium shadow-[inset_1px_0_10px_rgba(201,168,76,0.05)]'
                      : 'text-silver hover:text-paper hover:bg-obsidian/40'
                  }`}
                >
                  <IconComponent className={`w-4 h-4 ${isActive ? 'text-gold' : 'text-silver'}`} />
                  {item.label}
                </button>
              );
            })}

            {user.role === 'admin' && (
              <button
                onClick={() => handleNavClick('admin')}
                id="nav-item-admin"
                className={`w-full flex items-center gap-3.5 px-4 py-2.5 rounded-lg text-sm font-sans font-medium transition-all duration-300 mt-2 cursor-pointer ${
                  activeTab === 'admin'
                    ? 'bg-red-950/20 text-red-400 border-l-2 border-red-500 shadow-inner'
                    : 'text-[#E8A5B0]/80 hover:text-[#E8A5B0] hover:bg-red-950/10'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-red-400" />
                <span>Admin Console 殿</span>
              </button>
            )}
          </nav>
        </div>

        <div className="p-4 border-t border-gold/5 bg-obsidian/20">
          <button
            onClick={onLogout}
            id="nav-item-logout"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-sans font-medium text-silver hover:text-red-400 hover:bg-red-950/10 transition-colors pointer-events-auto cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout 退出</span>
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}
    </>
  );
}
