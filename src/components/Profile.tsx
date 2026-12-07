/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Settings, User as UserIcon, RefreshCw, Flame, Award, AlertTriangle, LogOut, Mail, Target } from 'lucide-react';
import { User, JapaneseLevel } from '../types';

interface ProfileProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  onRetakePlacementTest: () => void;
}

export default function Profile({ user, onUpdateUser, onRetakePlacementTest }: ProfileProps) {
  const [name, setName] = useState(user.name);
  const [learningGoal, setLearningGoal] = useState('Culture 文化的背景');
  const [showConfirmRetake, setShowConfirmRetake] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onUpdateUser({
      ...user,
      name: name.trim()
    });
    
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const handleConfirmRetake = () => {
    setShowConfirmRetake(false);
    onRetakePlacementTest();
  };

  return (
    <div id="profile-viewport" className="space-y-8 pb-12 z-10 relative">
      
      {/* Title */}
      <div className="border-b border-gold/10 pb-6">
        <span className="text-[10px] font-grotesk tracking-[0.25em] text-gold uppercase">DOJO IDENTITY</span>
        <h1 className="text-3xl md:text-4xl font-mincho font-bold text-paper mt-1">
          Profile Settings · 個人設定
        </h1>
        <p className="text-xs text-silver mt-2">
          Update your student portfolio, declare learning goals, or prompt placement audits.
        </p>
      </div>

      {/* Main double column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column - Edit Details */}
        <div className="lg:col-span-2 bg-obsidian border border-gold/10 rounded-2xl p-6 md:p-8 space-y-6">
          <h3 className="text-sm font-mincho font-bold text-paper border-b border-gold/5 pb-2">Student Particulars</h3>
          
          <form onSubmit={handleSaveProfile} className="space-y-4">
            {/* Name */}
            <div className="space-y-1.5 text-xs text-silver">
              <label className="block font-mono uppercase tracking-wider">FULL NAME</label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 text-silver" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  id="profile-name-input"
                  className="w-full bg-ink/65 border border-gold/10 rounded-xl py-3 pl-11 pr-4 text-xs text-paper focus:outline-none focus:border-gold"
                />
              </div>
            </div>

            {/* Email (Readonly) */}
            <div className="space-y-1.5 text-xs text-silver">
              <label className="block font-mono uppercase tracking-wider text-silver/55">REGISTERED EMAIL (UNMODIFIABLE)</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 text-silver/45" />
                <input 
                  type="email" 
                  value={user.email}
                  readOnly
                  disabled
                  className="w-full bg-ink/20 border border-gold/5 rounded-xl py-3 pl-11 pr-4 text-xs text-silver/60 cursor-not-allowed select-none"
                />
              </div>
            </div>

            {/* Learning Goal */}
            <div className="space-y-1.5 text-xs text-silver">
              <label className="block font-mono uppercase tracking-wider">PRIMARY MOTIVATIVE GOAL</label>
              <div className="relative animate-none">
                <Target className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 text-silver" />
                <select 
                  value={learningGoal}
                  onChange={(e) => setLearningGoal(e.target.value)}
                  id="profile-goal-select"
                  className="w-full bg-ink/65 border border-gold/10 rounded-xl py-3 pl-11 pr-4 text-xs text-silver focus:outline-none focus:border-gold cursor-pointer"
                >
                  <option value="Travel 旅行">Travel & Exploration (旅行)</option>
                  <option value="Anime/Manga アニメ文化">Anime, Manga & Leisure (アニメ・漫画)</option>
                  <option value="Business ビジネス">Business & Careers (ビジネス)</option>
                  <option value="Culture 文化的背景">Heritage, Literature & Culture (歴史・文学)</option>
                  <option value="Other その他">Other (その他)</option>
                </select>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4 flex items-center justify-between flex-wrap gap-4">
              <button
                type="submit"
                id="submit-profile-btn"
                className="py-3 px-8 rounded-full gold-btn text-xs font-semibold uppercase tracking-wider font-grotesk cursor-pointer"
              >
                SAVE PORTFOLIO 保存
              </button>

              {showSaveSuccess && (
                <span className="text-xs font-mono text-green-400">
                  ✓ Student particulars saved successfully!
                </span>
              )}
            </div>

          </form>
        </div>

        {/* Right column - Placement reset & fast credentials */}
        <div className="space-y-6">
          
          {/* Placement test trigger box */}
          <div className="p-6 bg-obsidian border border-gold/10 rounded-2xl space-y-4">
            <h4 className="text-xs font-grotesk uppercase tracking-wider text-[#8A8A9A] font-bold border-b border-gold/5 pb-2">Placement Auditing</h4>
            
            <p className="text-xs text-silver leading-relaxed">
              If your current curriculum level standing feels too elementary or too advanced, you can reset your credentials progress and retake the cinema placement test list.
            </p>

            <button
              onClick={() => setShowConfirmRetake(true)}
              id="retake-test-modal-btn"
              className="w-full py-3 rounded-xl border border-gold/25 hover:border-[#E8A5B0] hover:bg-gold/5 text-xs font-mono tracking-widest text-[#E8A5B0] hover:text-[#E8A5B0] font-bold transition-all flex items-center justify-center gap-2 cursor-pointer pointer-events-auto"
            >
              <RefreshCw className="w-4 h-4" />
              <span>RETAKE TRIAL TEST</span>
            </button>
          </div>

          <div className="p-6 bg-gradient-to-br from-obsidian to-ink border border-gold/10 rounded-2xl text-center">
            <Award className="w-8 h-8 text-gold-glow mx-auto mb-2" />
            <h5 className="text-xs font-mincho text-silver">Credential Standing</h5>
            <p className="text-lg font-serif-jp text-gold mt-1 uppercase select-all">{user.current_level}</p>
          </div>

        </div>

      </div>

      {/* Retake placement test Warning confirmation Modal */}
      {showConfirmRetake && (
        <div id="retake-test-dialog" className="fixed inset-0 bg-black/60 backdrop-blur-sm z-55 flex items-center justify-center p-4">
          <div className="bg-obsidian border border-gold/25 max-w-md w-full p-6 rounded-2xl relative shadow-[0_0_50px_rgba(0,0,0,0.8)]">
            
            <div className="w-12 h-12 rounded-full bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-400 mb-4 mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-base font-mincho font-bold text-center text-paper">
              Reset Student Progress?
            </h3>

            <p className="text-xs text-silver text-center mt-3 leading-relaxed">
              WARNING: This action is destructive and irreversible. Continuing will permanently purge your completed modules log, XP standing registers, and certificates draft histories.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={() => setShowConfirmRetake(false)}
                id="cancel-retake-btn"
                className="py-2.5 rounded-xl border border-gold/10 text-xs font-mono hover:bg-obsidian hover:text-paper cursor-pointer"
              >
                CANCEL 閉
              </button>

              <button
                onClick={handleConfirmRetake}
                id="confirm-retake-btn"
                className="py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 text-xs font-mono font-bold cursor-pointer"
              >
                PROCEED RESET
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
