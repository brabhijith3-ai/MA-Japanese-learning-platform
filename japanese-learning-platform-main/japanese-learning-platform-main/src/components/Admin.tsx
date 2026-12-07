/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  BookOpen, 
  Sliders, 
  FileCheck, 
  Bell, 
  Trash, 
  Plus, 
  Check, 
  ShieldAlert, 
  Edit, 
  Search, 
  Settings, 
  Globe 
} from 'lucide-react';
import { User, JapaneseLevel, AdminSettings, Module, Lesson } from '../types';
import { modules } from '../data/curriculum';

interface AdminProps {
  user: User;
  adminSettings: AdminSettings;
  onUpdateSettings: (settings: AdminSettings) => void;
  usersList: User[];
  onUpdateUsersList: (list: User[]) => void;
}

export default function Admin({ 
  user, 
  adminSettings, 
  onUpdateSettings, 
  usersList, 
  onUpdateUsersList 
}: AdminProps) {
  const [activeAdminTab, setActiveAdminTab] = useState<'users' | 'content' | 'test' | 'announcements'>('users');
  const [userSearch, setUserSearch] = useState('');
  const [adminNotice, setAdminNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setAdminNotice(msg);
    setTimeout(() => setAdminNotice(null), 4000);
  };

  // Local helper states for adding content
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', content: '' });
  const [announcements, setAnnouncements] = useState<Array<{ id: string; title: string; content: string; active: boolean }>>([
    { id: 'ann_1', title: 'Minna no Nihongo Part 1 Active', content: 'Introduction, Preliminary Lesson, Lessons 1–25, Summary Lesson, and Appendices I–V are live.', active: true }
  ]);

  // Adjust specific user level manually
  const hanldeSetUserLevel = (targetUserId: string, newLevel: JapaneseLevel) => {
    const list = usersList.map((u) => {
      if (u.id === targetUserId) {
        return { ...u, current_level: newLevel };
      }
      return u;
    });
    onUpdateUsersList(list);
  };

  // Adjust user role
  const handleToggleUserRole = (targetUserId: string) => {
    const list = usersList.map((u) => {
      if (u.id === targetUserId) {
        return { ...u, role: (u.role === 'admin' ? 'user' : 'admin') as any };
      }
      return u;
    });
    onUpdateUsersList(list);
  };

  // Delete user account
  const handleDeleteUser = (targetUserId: string) => {
    if (targetUserId === user.id) {
      showNotice('You cannot delete your own active admin account.');
      return;
    }
    const list = usersList.filter(u => u.id !== targetUserId);
    onUpdateUsersList(list);
  };

  // Toggle final test switch
  const handleToggleFinalTest = () => {
    onUpdateSettings({
      ...adminSettings,
      final_test_enabled: !adminSettings.final_test_enabled
    });
  };

  // Update cooldown and thresholds
  const handleMinScoreChange = (score: number) => {
    onUpdateSettings({ ...adminSettings, min_pass_score: score });
  };

  const handleTimeLimitChange = (minutes: number) => {
    onUpdateSettings({ ...adminSettings, time_limit_minutes: minutes });
  };

  const handleIssuanceModeChange = (mode: 'auto' | 'manual' | 'hybrid') => {
    onUpdateSettings({ ...adminSettings, issuance_mode: mode });
  };

  // Post announcement
  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnouncement.title || !newAnnouncement.content) return;
    const item = {
      id: `ann_${Date.now()}`,
      title: newAnnouncement.title,
      content: newAnnouncement.content,
      active: true
    };
    setAnnouncements([item, ...announcements]);
    setNewAnnouncement({ title: '', content: '' });
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
  };

  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  return (
    <div id="admin-viewport" className="space-y-8 pb-12 z-10 relative">
      
      {/* Page Title */}
      <div className="border-b border-gold/10 pb-6">
        <span className="text-[10px] font-grotesk tracking-[0.25em] text-red-400 uppercase">INTERNAL SECURITY PROTOCOL</span>
        <h1 className="text-3xl md:text-4xl font-mincho font-bold text-paper mt-1">
          Admin Control Center · 管理
        </h1>
        <p className="text-xs text-silver mt-2">
          Review candidate enrollments, inspect Minna no Nihongo curriculum modules, adjust certificate requirements, and publish announcements.
        </p>
      </div>

      {adminNotice && (
        <div className="p-3.5 rounded-xl bg-gold/10 border border-gold/30 text-xs text-gold-glow font-mono">
          {adminNotice}
        </div>
      )}

      {/* Roster fast counts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-obsidian border border-gold/5 p-4 rounded-xl text-center">
          <p className="text-[9px] text-[#8A8A9A] uppercase">TOTAL ROSTER</p>
          <p className="text-xl font-mono font-bold text-gold-glow mt-1">{usersList.length}</p>
        </div>
        <div className="bg-obsidian border border-gold/5 p-4 rounded-xl text-center">
          <p className="text-[9px] text-[#8A8A9A] uppercase">ADMIN SEALS</p>
          <p className="text-xl font-mono font-bold text-red-400 mt-1">
            {usersList.filter(u => u.role === 'admin').length}
          </p>
        </div>
        <div className="bg-obsidian border border-gold/5 p-4 rounded-xl text-center">
          <p className="text-[9px] text-[#8A8A9A] uppercase">CERTIFICATES SIGNED</p>
          <p className="text-xl font-mono font-bold text-green-400 mt-1">
            {usersList.reduce((sum, u) => sum + u.certificates.length, 0)}
          </p>
        </div>
        <div className="bg-obsidian border border-gold/5 p-4 rounded-xl text-center">
          <p className="text-[9px] text-[#8A8A9A] uppercase">ANNOUNCEMENTS</p>
          <p className="text-xl font-mono font-bold text-paper mt-1">
            {announcements.filter(a => a.active).length}
          </p>
        </div>
      </div>

      {/* Tab controls */}
      <div className="flex border-b border-gold/5 gap-1.5 overflow-x-auto pb-0.5">
        {[
          { id: 'users', label: 'User Roster 門生', icon: Users },
          { id: 'content', label: 'Curriculum Content 課程', icon: BookOpen },
          { id: 'test', label: 'Final Test Settings 決勝', icon: Sliders },
          { id: 'announcements', label: 'Announcements 告示', icon: Bell },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeAdminTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveAdminTab(tab.id as any)}
              id={`admin-tab-${tab.id}`}
              className={`px-5 py-3 rounded-t-xl text-xs font-grotesk font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap border-t border-x ${
                isActive 
                  ? 'bg-obsidian border-gold/15 text-gold-glow' 
                  : 'bg-transparent border-transparent text-silver hover:text-paper'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div id="admin-tab-panels" className="bg-obsidian/75 border border-gold/15 rounded-2xl p-6 backdrop-blur-md">
        
        {/* USERS TASK */}
        {activeAdminTab === 'users' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center gap-4 flex-wrap">
              <span className="text-sm font-mincho font-bold text-paper">Roster Register Database</span>
              
              <div className="relative w-full max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-silver" />
                <input 
                  type="text" 
                  placeholder="Query student by name, email..." 
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  id="admin-user-search-input"
                  className="w-full bg-ink/65 border border-gold/10 rounded-lg py-2 pl-9 pr-4 text-xs text-paper focus:outline-none focus:border-gold placeholder:text-silver/50"
                />
              </div>
            </div>

            {/* Table layout */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-gold/10 text-[#8A8A9A] font-mono uppercase">
                    <th className="py-3 px-4">FullName</th>
                    <th className="py-3 px-4">Email Address</th>
                    <th className="py-3 px-4">Current Standing</th>
                    <th className="py-3 px-4">Total XP</th>
                    <th className="py-3 px-4">User Authority</th>
                    <th className="py-3 px-4 text-center">Dojo Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/5 font-sans">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-ink/35 transition-colors">
                      <td className="py-4 px-4 font-semibold text-paper truncate max-w-[150px]">{u.name}</td>
                      <td className="py-4 px-4 text-silver">{u.email}</td>
                      <td className="py-4 px-4 font-mono">
                        <select
                          value={u.current_level}
                          onChange={(e) => hanldeSetUserLevel(u.id, e.target.value as JapaneseLevel)}
                          id={`user-level-select-${u.id}`}
                          className="bg-ink border border-gold/10 text-[11px] text-gold rounded px-2.5 py-1 focus:outline-none focus:border-gold cursor-pointer"
                        >
                          <option value="Complete Beginner">Beginner</option>
                          <option value="Elementary (N5)">Elementary (N5)</option>
                          <option value="Pre-Intermediate (N4)">Pre-Intermediate (N4)</option>
                          <option value="Intermediate (N3)">Intermediate (N3)</option>
                          <option value="Upper-Intermediate (N2)">Upper-Intermediate (N2)</option>
                          <option value="Advanced (N1)">Advanced (N1)</option>
                        </select>
                      </td>
                      <td className="py-4 px-4 font-mono text-gold-glow">{u.xp_points} XP</td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => handleToggleUserRole(u.id)}
                          id={`toggle-role-${u.id}`}
                          className={`px-2 py-0.5 rounded font-mono text-[9px] uppercase font-bold ${
                            u.role === 'admin' 
                              ? 'bg-red-950/45 text-red-400 border border-red-500/30' 
                              : 'bg-gold/10 text-gold border border-gold/20'
                          }`}
                        >
                          {u.role}
                        </button>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          id={`delete-user-${u.id}`}
                          className="p-1.5 rounded hover:bg-red-950/40 text-red-400 border border-transparent hover:border-red-500/20 transition-all cursor-pointer"
                          title="Purge student record"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* CONTENT MANAGEMENT */}
        {activeAdminTab === 'content' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-gold/5 pb-3">
              <div>
                <h3 className="text-sm font-mincho font-bold text-paper">Module Lessons Syllabus</h3>
                <p className="text-xs text-silver mt-0.5">Toggle publication flags or monitor exercise indices.</p>
              </div>

              {/* simulated add lesson */}
              <button
                type="button"
                onClick={() => showNotice('Part 2 (Lessons 26–50) will appear here automatically once uploaded.')}
                id="add-lesson-alert-btn"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gold/30 hover:bg-gold/15 text-gold-glow text-xs font-grotesk font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>EXPAND LESSON 添</span>
              </button>
            </div>

            {/* List of active modules */}
            <div className="space-y-4">
              {modules.map((mod) => (
                <div key={mod.id} className="p-4 bg-ink/50 border border-gold/5 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] bg-gold/10 text-gold-glow border border-gold/20 px-2 py-0.5 rounded font-mono">
                        STAGE {mod.stage}
                      </span>
                      <h4 className="text-sm font-bold text-paper mt-1.5 font-mincho">{mod.title}</h4>
                    </div>
                    <span className="text-xs font-mono text-silver">{mod.lessons.length} active units</span>
                  </div>

                  <div className="divide-y divide-gold/5 pt-2">
                    {mod.lessons.map((les) => (
                      <div key={les.id} className="py-2.5 flex justify-between items-center text-xs">
                        <span className="text-silver">{les.title}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-[9px] font-mono text-gold-glow bg-gold/5 border border-gold/10 px-2 py-0.5 rounded">
                            {les.exercises.length} Exercises
                          </span>
                          <span className="text-green-400 font-mono text-[10px]">Active</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TEST AND CERTIFICATE SETTINGS */}
        {activeAdminTab === 'test' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-mincho font-bold text-paper border-b border-gold/5 pb-2">Final Mastery Test Configuration</h3>
              <p className="text-xs text-silver mt-1">Adjust parameters that candidates must comply with.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left sliders */}
              <div className="space-y-6">
                
                {/* Enabled toggle switch */}
                <div className="flex items-center justify-between p-4 bg-ink/40 border border-gold/5 rounded-xl">
                  <div>
                    <span className="text-xs font-bold text-paper block">FINAL MASTERY TEST TIMELINE</span>
                    <p className="text-[11px] text-silver mt-0.5">Allow users to enter final 3-hour credentials match.</p>
                  </div>

                  <button
                    onClick={handleToggleFinalTest}
                    id="toggle-final-test-switch"
                    className={`px-4 py-2 rounded-xl text-xs font-mono tracking-widest font-bold transition-all cursor-pointer border ${
                      adminSettings.final_test_enabled 
                        ? 'bg-green-950/40 border-green-500/30 text-green-400' 
                        : 'bg-red-950/40 border-red-500/30 text-red-400'
                    }`}
                  >
                    {adminSettings.final_test_enabled ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>

                {/* Score slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-silver font-mono">
                    <span>MINIMUM PASSING SCORE</span>
                    <span className="text-gold font-bold">{adminSettings.min_pass_score}% Target</span>
                  </div>
                  <input 
                    type="range" 
                    min="50" 
                    max="100" 
                    value={adminSettings.min_pass_score}
                    onChange={(e) => handleMinScoreChange(parseInt(e.target.value))}
                    id="min-score-slider"
                    className="w-full accent-gold bg-ink/75 border border-gold/5 rounded-xl h-2 select-none"
                  />
                </div>

                {/* Cooldown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-silver font-mono">
                    <span>TIME LIMIT PER ATTEMPT</span>
                    <span className="text-gold font-bold">{adminSettings.time_limit_minutes} Minutes</span>
                  </div>
                  <input 
                    type="range" 
                    min="60" 
                    max="180" 
                    step="10"
                    value={adminSettings.time_limit_minutes}
                    onChange={(e) => handleTimeLimitChange(parseInt(e.target.value))}
                    id="time-limit-slider"
                    className="w-full accent-gold bg-ink/75 border border-gold/5 rounded-xl h-2 select-none"
                  />
                </div>

              </div>

              {/* Right Certificate issuing */}
              <div className="space-y-6">
                
                <div className="space-y-2 p-4 bg-ink/50 border border-gold/10 rounded-xl">
                  <span className="text-xs font-bold text-paper block">CERTIFICATE ISSUANCE SYSTEM</span>
                  <p className="text-[11px] text-silver mt-0.5 leading-relaxed">
                    Auto issues creates credentials automatically upon scoring above target percentage. Manual triggers approval locks until reviewed.
                  </p>

                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {['auto', 'manual', 'hybrid'].map((m) => {
                      const isActive = adminSettings.issuance_mode === m;
                      return (
                        <button
                          key={m}
                          onClick={() => handleIssuanceModeChange(m as any)}
                          id={`issuance-mode-${m}`}
                          className={`py-2 px-1 rounded text-[10px] font-mono uppercase tracking-wider font-bold transition-all cursor-pointer border ${
                            isActive 
                              ? 'bg-gold/15 border-gold text-gold-glow' 
                              : 'bg-obsidian border-gold/5 text-silver hover:bg-obsidian/45'
                          }`}
                        >
                          {m}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ANNOUNCEMENTS TABS */}
        {activeAdminTab === 'announcements' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Create form */}
            <form onSubmit={handlePostAnnouncement} className="md:col-span-1 space-y-4">
              <span className="text-sm font-mincho font-bold text-paper block border-b border-gold/5 pb-2">Publish Bulletin</span>
              
              <div className="space-y-1.5 text-xs text-silver">
                <label className="block font-mono tracking-wider">BULLETIN HEADER</label>
                <input 
                  type="text" 
                  value={newAnnouncement.title}
                  onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                  id="ann-title-input"
                  placeholder="Insert dramatic heading..."
                  className="w-full bg-ink/65 border border-gold/10 rounded-lg py-2.5 px-3 focus:outline-none focus:border-gold placeholder:text-silver/45"
                />
              </div>

              <div className="space-y-1.5 text-xs text-silver">
                <label className="block font-mono tracking-wider">BULLETIN TEXT</label>
                <textarea 
                  rows={4}
                  value={newAnnouncement.content}
                  onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
                  id="ann-content-textarea"
                  placeholder="Type message to roster..."
                  className="w-full bg-ink/65 border border-gold/10 rounded-lg py-2.5 px-3 focus:outline-none focus:border-gold placeholder:text-silver/45"
                />
              </div>

              <button
                type="submit"
                id="post-ann-btn"
                className="w-full py-2.5 rounded-lg gold-btn text-xs font-semibold uppercase tracking-wider font-grotesk cursor-pointer"
              >
                POST BULLETIN 告
              </button>
            </form>

            {/* List and deletes */}
            <div className="md:col-span-2 space-y-4">
              <span className="text-sm font-mincho font-bold text-paper block border-b border-gold/5 pb-2">Active Notifications Pinboards</span>

              {announcements.length > 0 ? (
                <div className="space-y-3">
                  {announcements.map((a) => (
                    <div key={a.id} className="p-4 bg-ink/50 border border-gold/5 rounded-xl flex justify-between gap-4 relative">
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-paper flex items-center gap-2 font-mincho">
                          <Globe className="w-3.5 h-3.5 text-gold-glow" />
                          {a.title}
                        </h4>
                        <p className="text-xs text-silver leading-relaxed">{a.content}</p>
                      </div>

                      <button
                        onClick={() => handleDeleteAnnouncement(a.id)}
                        id={`delete-ann-btn-${a.id}`}
                        className="p-1.5 text-red-400 hover:bg-red-950/30 rounded border border-transparent hover:border-red-500/20 transition-all self-start cursor-pointer"
                        title="Delete announcement"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-silver italic py-8 text-center bg-ink/30 rounded-xl border border-dashed border-gold/10">
                  No active bulletins published in the dojo.
                </p>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
