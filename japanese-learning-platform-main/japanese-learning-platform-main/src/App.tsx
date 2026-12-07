/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Flame, 
  Trophy, 
  Compass, 
  Mail, 
  Lock, 
  ArrowRight,
  ShieldAlert,
  Terminal,
  BookOpen,
  Unlock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { User, JapaneseLevel, AdminSettings, Certificate, TestAttempt } from './types';
import Sidebar from './components/Sidebar';
import FloatingKanji from './components/FloatingKanji';
import Confetti from './components/Confetti';
import Dashboard from './components/Dashboard';
import Learn from './components/Learn';
import PlacementTest from './components/PlacementTest';
import Library from './components/Library';
import Flashcards from './components/Flashcards';
import Achievements from './components/Achievements';
import FinalTest from './components/FinalTest';
import Certificates from './components/Certificates';
import Profile from './components/Profile';
import Admin from './components/Admin';
import ActiveLesson from './components/ActiveLesson';
import Reference from './components/Reference';
import { KanjiProvider } from './context/KanjiContext';
import { modules } from './data/curriculum';

// Default Admin settings conforming to spec
const defaultAdminSettings: AdminSettings = {
  final_test_enabled: true,
  min_pass_score: 80,
  retake_cooldown_days: 3,
  time_limit_minutes: 180,
  issuance_mode: 'auto'
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [usersList, setUsersList] = useState<User[]>([]);
  const [adminSettings, setAdminSettings] = useState<AdminSettings>(defaultAdminSettings);
  const [currentView, setCurrentView] = useState<string>('landing'); // landing, login, register, placement-test, dashboard, learn, flashcards, library, achievements, certificates, final-test, profile, admin, active-lesson
  const [activeLessonRef, setActiveLessonRef] = useState<{ moduleId: string; lessonId: string } | null>(null);

  // Micro confetti triggers
  const [confettiActive, setConfettiActive] = useState(false);

  // Load basic configurations from localStorage initially
  useEffect(() => {
    // 1. Admin Settings
    const storedSettings = localStorage.getItem('ma_admin_settings');
    if (storedSettings) {
      setAdminSettings(JSON.parse(storedSettings));
    } else {
      localStorage.setItem('ma_admin_settings', JSON.stringify(defaultAdminSettings));
    }

    // 2. Users Database
    const storedUsers = localStorage.getItem('ma_users_database');
    const defaultRoster: User[] = [
      {
        id: 'user_default',
        name: 'Waring Warrior N5',
        email: 'learner@majp.io',
        role: 'user',
        placement_level: 'Elementary (N5)',
        current_level: 'Elementary (N5)',
        xp_points: 850,
        streak_days: 4,
        last_activity_date: new Date().toISOString(),
        completed_modules: ['minna-intro-module'],
        completed_lessons: ['minna-intro', 'minna-prelim'],
        test_attempts: [],
        certificates: [],
        reading_list: ['minna-part-1', 'book-4'],
        created_at: new Date().toISOString()
      },
      {
        id: 'admin_default',
        name: 'Sensei General Admin',
        email: 'brabhijith3@gmail.com', // matching user metadata email
        role: 'admin',
        placement_level: 'Advanced (N1)',
        current_level: 'Advanced (N1)',
        xp_points: 9900,
        streak_days: 90,
        last_activity_date: new Date().toISOString(),
        completed_modules: ['minna-intro-module', 'minna-unit-1'],
        completed_lessons: ['minna-intro', 'minna-prelim', 'minna-l1', 'minna-l2'],
        test_attempts: [],
        certificates: [
          {
            id: 'admin_cert',
            recipient_name: 'Sensei General Admin',
            tier_name: 'Zero to Hero Certificate',
            criteria: 'Achieved complete absolute mastery of joys, name, rare and classical N1 styles grammar.',
            score: 98,
            issue_date: new Date().toISOString(),
            verification_id: 'CERT-SENSEI-992',
            approved_by: 'Grand Board'
          }
        ],
        reading_list: ['book-1', 'book-4', 'book-5', 'book-6'],
        created_at: new Date().toISOString()
      }
    ];

    if (storedUsers) {
      setUsersList(JSON.parse(storedUsers));
    } else {
      localStorage.setItem('ma_users_database', JSON.stringify(defaultRoster));
      setUsersList(defaultRoster);
    }

    // 3. Current Session
    const storedSession = localStorage.getItem('ma_current_session');
    if (storedSession) {
      const parsedSessionUser = JSON.parse(storedSession) as User;
      setUser(parsedSessionUser);
      setCurrentView('dashboard');
    }
  }, []);

  // Sync users list to localStorage on modifications
  const handleUpdateUsersList = (newRoster: User[]) => {
    setUsersList(newRoster);
    localStorage.setItem('ma_users_database', JSON.stringify(newRoster));
    
    // Also update logged in participant if changed
    if (user) {
      const liveMatch = newRoster.find(u => u.id === user.id);
      if (liveMatch) {
        setUser(liveMatch);
        localStorage.setItem('ma_current_session', JSON.stringify(liveMatch));
      }
    }
  };

  const handleUpdateUser = (updatedUser: User) => {
    const nextRoster = usersList.map(u => u.id === updatedUser.id ? updatedUser : u);
    handleUpdateUsersList(nextRoster);
  };

  const handleUpdateAdminSettings = (settings: AdminSettings) => {
    setAdminSettings(settings);
    localStorage.setItem('ma_admin_settings', JSON.stringify(settings));
  };

  // Auth inputs
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPass, setAuthPass] = useState('');
  const [authConfirmPass, setAuthConfirmPass] = useState('');
  const [authOptionGoal, setAuthOptionGoal] = useState('Culture 文化的背景');
  const [authError, setAuthError] = useState('');

  // Handle register validation
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!authName || !authEmail || !authPass) {
      setAuthError('Please fill in all mandatory credentials.');
      return;
    }
    if (authPass !== authConfirmPass) {
      setAuthError('Confirmation password mismatch.');
      return;
    }

    const emailTaken = usersList.some(u => u.email.toLowerCase() === authEmail.toLowerCase());
    if (emailTaken) {
      setAuthError('Email address already registered inside this dojo.');
      return;
    }

    // Create candidate
    const newStudent: User = {
      id: `std_${Date.now()}`,
      name: authName.trim(),
      email: authEmail.trim(),
      role: 'user',
      placement_level: null,
      current_level: 'Complete Beginner',
      xp_points: 100,
      streak_days: 1,
      last_activity_date: new Date().toISOString(),
      completed_modules: [],
      completed_lessons: [],
      test_attempts: [],
      certificates: [],
      reading_list: [],
      created_at: new Date().toISOString()
    };

    const nextRoster = [...usersList, newStudent];
    handleUpdateUsersList(nextRoster);
    setUser(newStudent);
    localStorage.setItem('ma_current_session', JSON.stringify(newStudent));

    // Redirect to placement test as mandatory first-timer
    setCurrentView('placement-test');
    
    // Clear sign particulars
    setAuthName('');
    setAuthEmail('');
    setAuthPass('');
    setAuthConfirmPass('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!authEmail || !authPass) {
      setAuthError('Email and Password properties are required.');
      return;
    }

    const matched = usersList.find(u => u.email.toLowerCase() === authEmail.toLowerCase());
    if (matched) {
      setUser(matched);
      localStorage.setItem('ma_current_session', JSON.stringify(matched));
      
      // Redirect to dashboard or placement test if never completed
      if (matched.placement_level === null) {
        setCurrentView('placement-test');
      } else {
        setCurrentView('dashboard');
      }

      setAuthEmail('');
      setAuthPass('');
    } else {
      setAuthError('Invalid credentials. Check user email or use a simulator shortcut.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ma_current_session');
    setCurrentView('landing');
  };

  // Placement complete trigger
  const handlePlacementComplete = (level: JapaneseLevel, scorePercent: number, correctCount: number) => {
    if (!user) return;

    const attempt: TestAttempt = {
      id: `att_pl_${Date.now()}`,
      test_type: 'placement',
      score_percentage: scorePercent,
      correct_count: correctCount,
      total_questions: 10,
      assigned_level: level,
      timestamp: new Date().toISOString()
    };

    const updatedUser: User = {
      ...user,
      placement_level: level,
      current_level: level,
      xp_points: user.xp_points + 200, // 200 XP reward for completing audit!
      test_attempts: [...user.test_attempts, attempt]
    };

    handleUpdateUser(updatedUser);
    
    // Confetti celebration
    setConfettiActive(true);
    setTimeout(() => {
      setCurrentView('dashboard');
    }, 4000);
  };

  // Retake test reset
  const handleRetakePlacementTest = () => {
    if (!user) return;

    const updatedUser: User = {
      ...user,
      placement_level: null,
      current_level: 'Complete Beginner',
      completed_lessons: [],
      completed_modules: [],
      certificates: []
    };

    handleUpdateUser(updatedUser);
    setCurrentView('placement-test');
  };

  // Start study action
  const handleStartLesson = (moduleId: string, lessonId: string) => {
    setActiveLessonRef({ moduleId, lessonId });
    setCurrentView('active-lesson');
  };

  // Lesson complete evaluation
  const handleLessonComplete = (xpWeight: number) => {
    if (!user || !activeLessonRef) return;

    const lessonId = activeLessonRef.lessonId;
    let completedL = [...user.completed_lessons];
    if (!completedL.includes(lessonId)) {
      completedL.push(lessonId);
    }

    const updatedUser: User = {
      ...user,
      completed_lessons: completedL,
      xp_points: user.xp_points + xpWeight
    };

    handleUpdateUser(updatedUser);
    setActiveLessonRef(null);
    setConfettiActive(true);

    // Dynamic redirect back to learn indexes
    setCurrentView('learn');
  };

  // Fast developer bypass logins
  const handleGuestLogin = (type: 'user' | 'admin') => {
    const email = type === 'admin' ? 'brabhijith3@gmail.com' : 'learner@majp.io';
    const found = usersList.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setUser(found);
      localStorage.setItem('ma_current_session', JSON.stringify(found));
      setCurrentView('dashboard');
    }
  };

  const currentFocusKanji = (() => {
    if (currentView === 'active-lesson' && activeLessonRef) {
      const activeModule = modules.find(m => m.id === activeLessonRef.moduleId);
      const activeLesson = activeModule?.lessons.find(l => l.id === activeLessonRef.lessonId);
      return activeLesson?.kanji_watermark || '学';
    }
    
    const viewsMap: Record<string, string> = {
      'landing': '間',
      'login': '道',
      'register': '道',
      'placement-test': '査',
      'dashboard': '家',
      'learn': '教',
      'flashcards': '記',
      'library': '籍',
      'achievements': '栄',
      'certificates': '免',
      'final-test': '決',
      'profile': '身',
      'admin': '殿',
    };
    return viewsMap[currentView] || '間';
  })();

  return (
    <KanjiProvider>
    <div id="application-container" className="min-h-screen bg-ink text-paper selection:bg-gold selection:text-ink relative flex flex-col justify-between">
      
      {/* Background oversized Kanji watermark + sakura drifting canvas */}
      <FloatingKanji kanji={currentFocusKanji} />

      {/* Confetti generator and particles */}
      <Confetti active={confettiActive} onComplete={() => setConfettiActive(false)} />

      {/* Primary Grid structure layout */}
      <div className="flex-1 flex flex-col lg:flex-row min-w-0">
        
        {/* Left fixed Sidebar (Visible when logged in, hidden on landing/login/register/test views) */}
        {user && !['landing', 'login', 'register', 'placement-test', 'active-lesson'].includes(currentView) && (
          <Sidebar 
            user={user} 
            activeTab={currentView} 
            onSelectTab={setCurrentView} 
            onLogout={handleLogout} 
          />
        )}

        {/* Dynamic center window frame */}
        <main className="flex-1 px-4 sm:px-8 py-6 overflow-x-hidden min-w-0 z-10 relative">
          
          {/* VIEW: LANDING / MARKETING PAGE */}
          {currentView === 'landing' && (
            <div id="landing-viewport" className="flex flex-col items-center justify-center text-center min-h-[85vh] space-y-6 max-w-4xl mx-auto">
              
              <div className="w-16 h-16 rounded-full border border-gold/30 flex items-center justify-center bg-obsidian text-gold shadow-[0_0_20px_rgba(201,168,76,0.15)] animate-pulse">
                <span className="text-2xl font-mincho font-extrabold">間</span>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-grotesk tracking-[0.4em] text-gold uppercase block">PREMIUM LANGUAGE ARTISTRY</span>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-mincho font-extrabold text-paper tracking-wide">
                  「道は千里に始まる」
                </h1>
                <h2 className="text-lg md:text-2xl font-serif-jp text-gold-glow tracking-widest mt-2 uppercase">
                  Ma Japanese — The Space Between
                </h2>
              </div>

              <p className="text-xs md:text-sm text-silver/80 font-sans leading-relaxed max-w-2xl mx-auto">
                Master Japanese from your first hiragana to fluent N1 mastery. Stepping into our dark luxury digital dojo, you skip the mundane loops, and challenge advanced reading, keigo systems, and the spaced repetition SM-2 matrix. One platform. One path. No shortcuts.
              </p>

              {/* Action Buttons row */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center w-full max-w-xs sm:max-w-md pointer-events-auto">
                <button
                  onClick={() => setCurrentView('register')}
                  id="landing-register-cta"
                  className="flex-1 py-4 rounded-full font-grotesk font-bold text-xs uppercase tracking-widest gold-btn transition-transform cursor-pointer"
                >
                  Begin Your Journey → 入会
                </button>

                <button
                  onClick={() => setCurrentView('login')}
                  id="landing-login-cta"
                  className="flex-1 py-4 rounded-full font-grotesk font-semibold text-xs uppercase tracking-widest gold-outline-btn transition-transform cursor-pointer"
                >
                  Return to Dojo ログイン
                </button>
              </div>

              {/* Features fast grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-16 text-left">
                {[
                  { title: 'Cinema Placement Audit', desc: 'Determine your current pitch and vocabulary standing in our 10-tier adaptive evaluation test.' },
                  { title: 'SuperMemo Spaced Review', desc: 'Auto-memorizing Kanji card flips scheduled based on high-precision cognitive decay math.' },
                  { title: 'Luxury Certification', desc: 'Claim and print verified digital parchment scrolls signed under grandmaster authorities.' },
                ].map((feat, fIdx) => (
                  <div key={fIdx} className="bg-obsidian/45 border border-gold/5 p-5 rounded-2xl">
                    <h4 className="text-xs font-serif-jp text-gold font-bold">{feat.title}</h4>
                    <p className="text-[11px] text-silver mt-2.5 leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* VIEW: REGISTER */}
          {currentView === 'register' && (
            <div id="register-viewport" className="min-h-[80vh] flex items-center justify-center p-4">
              <div className="w-full max-w-lg bg-obsidian border border-gold/15 p-6 md:p-8 rounded-3xl backdrop-blur-md shadow-2xl relative">
                
                <div className="absolute top-0 right-10 text-[9rem] font-serif-jp text-gold/3 pointer-events-none select-none">
                  道
                </div>

                <div className="mb-6 space-y-1">
                  <span className="text-[9px] font-mono text-gold-glow uppercase tracking-widest block">INITIATION TRIAL</span>
                  <h2 className="text-2xl font-mincho font-bold text-paper">Create Student Portfolio</h2>
                  <p className="text-xs text-silver">Embark on the offline-first warrior language program.</p>
                </div>

                {authError && (
                  <div className="p-3 bg-red-950/25 border border-red-500/30 text-red-300 text-xs rounded-xl flex gap-2 mb-4">
                    <AlertTriangle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                    <span>{authError}</span>
                  </div>
                )}

                <form onSubmit={handleRegister} className="space-y-4 pointer-events-auto">
                  <div className="space-y-1 text-xs">
                    <label className="font-mono text-silver uppercase tracking-wider">FULL NAME</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Musashi Miyamoto" 
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      id="reg-name-input"
                      className="w-full bg-ink/75 border border-gold/10 rounded-xl py-3 px-4 text-xs text-paper focus:outline-none focus:border-gold placeholder:text-silver/45"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="font-mono text-silver uppercase tracking-wider">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      placeholder="e.g. swordman@dojo.jp" 
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      id="reg-email-input"
                      className="w-full bg-ink/75 border border-gold/10 rounded-xl py-3 px-4 text-xs text-paper focus:outline-none focus:border-gold placeholder:text-silver/45"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1 text-xs">
                      <label className="font-mono text-silver uppercase tracking-wider">PASSWORD</label>
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        value={authPass}
                        onChange={(e) => setAuthPass(e.target.value)}
                        id="reg-password-input"
                        className="w-full bg-ink/75 border border-gold/10 rounded-xl py-3 px-4 text-xs text-paper focus:outline-none focus:border-gold placeholder:text-silver/45"
                      />
                    </div>
                    <div className="space-y-1 text-xs">
                      <label className="font-mono text-silver uppercase tracking-wider">CONFIRM</label>
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        value={authConfirmPass}
                        onChange={(e) => setAuthConfirmPass(e.target.value)}
                        id="reg-confirm-input"
                        className="w-full bg-ink/75 border border-gold/10 rounded-xl py-3 px-4 text-xs text-paper focus:outline-none focus:border-gold placeholder:text-silver/45"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    id="submit-register"
                    className="w-full py-4 rounded-xl gold-btn text-xs font-grotesk tracking-widest uppercase font-bold mt-4 cursor-pointer"
                  >
                    REGISTER CANDIDATE · 進む
                  </button>
                </form>

                {/* Quick Google-style demo sign-in without window.alert */}
                <div className="mt-6 border-t border-gold/5 pt-4 text-center space-y-4">
                  <button
                    type="button"
                    onClick={() => handleGuestLogin('user')}
                    id="google-oauth-register"
                    className="w-full py-3 rounded-xl border border-gold/20 hover:bg-gold/5 text-xs font-semibold text-gold-glow flex items-center justify-center gap-2 cursor-pointer pointer-events-auto"
                  >
                    <span>CONTINUE AS STUDENT DEMO</span>
                  </button>

                  <p className="text-xs text-silver">
                    Have an active dojo stand before?{' '}
                    <button 
                      onClick={() => setCurrentView('login')} 
                      className="text-gold-glow hover:underline font-bold pointer-events-auto cursor-pointer"
                    >
                      Login here
                    </button>
                  </p>
                </div>

              </div>
            </div>
          )}

          {/* VIEW: LOGIN */}
          {currentView === 'login' && (
            <div id="login-viewport" className="min-h-[80vh] flex items-center justify-center p-4">
              <div className="w-full max-w-lg bg-obsidian border border-gold/15 p-6 md:p-8 rounded-3xl backdrop-blur-md shadow-2xl relative">
                
                <div className="absolute top-0 right-10 text-[9rem] font-serif-jp text-gold/3 pointer-events-none select-none">
                  道
                </div>

                <div className="mb-6 space-y-1">
                  <span className="text-[9px] font-mono text-gold-glow uppercase tracking-widest block">WELCOME BACK</span>
                  <h2 className="text-2xl font-mincho font-bold text-paper">Dojo Gate Entrance</h2>
                  <p className="text-xs text-silver">Verify credentials to continue curriculum mapping.</p>
                </div>

                {authError && (
                  <div className="p-3 bg-red-950/25 border border-red-500/30 text-red-300 text-xs rounded-xl flex gap-2 mb-4">
                    <AlertTriangle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                    <span>{authError}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4 pointer-events-auto">
                  <div className="space-y-1 text-xs">
                    <label className="font-mono text-silver uppercase tracking-wider">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      placeholder="e.g. learner@majp.io" 
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      id="log-email-input"
                      className="w-full bg-ink/75 border border-gold/10 rounded-xl py-3 px-4 text-xs text-paper focus:outline-none focus:border-gold placeholder:text-silver/45"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="font-mono text-silver uppercase tracking-wider">PASSWORD</label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      value={authPass}
                      onChange={(e) => setAuthPass(e.target.value)}
                      id="log-password-input"
                      className="w-full bg-ink/75 border border-gold/10 rounded-xl py-3 px-4 text-xs text-paper focus:outline-none focus:border-gold placeholder:text-silver/45"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-login"
                    className="w-full py-4 rounded-xl gold-btn text-xs font-grotesk tracking-widest uppercase font-bold mt-4 cursor-pointer"
                  >
                    ENTER DOJO GATE
                  </button>
                </form>

                {/* Simulated profiles shortcuts for testing */}
                <div className="mt-8 border-t border-gold/15 pt-5 text-center space-y-4">
                  <span className="text-[10px] uppercase tracking-wider text-gold font-mono block">Offline Auditor Shortcuts</span>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => handleGuestLogin('user')}
                      id="guest-user-shortcut"
                      className="py-2.5 rounded-lg bg-ink/50 border border-gold/10 text-xs text-gold hover:border-gold transition-all cursor-pointer pointer-events-auto"
                    >
                      Student Account
                    </button>
                    <button 
                      onClick={() => handleGuestLogin('admin')}
                      id="guest-admin-shortcut"
                      className="py-2.5 rounded-lg bg-ink/50 border border-gold/10 text-xs text-[#E8A5B0] hover:border-[#E8A5B0] transition-all cursor-pointer pointer-events-auto"
                    >
                      Admin Account
                    </button>
                  </div>

                  <p className="text-xs text-silver mt-4">
                    New disciple inside this region?{' '}
                    <button 
                      onClick={() => setCurrentView('register')} 
                      className="text-gold-glow hover:underline font-bold pointer-events-auto cursor-pointer"
                    >
                      Enroll registry here
                    </button>
                  </p>
                </div>

              </div>
            </div>
          )}

          {/* VIEW: PLACEMENT TEST */}
          {currentView === 'placement-test' && user && (
            <PlacementTest onComplete={handlePlacementComplete} />
          )}

          {/* VIEW: DASHBOARD */}
          {currentView === 'dashboard' && user && (
            <Dashboard 
              user={user} 
              onNavigateTab={setCurrentView} 
              onStartLesson={handleStartLesson} 
            />
          )}

          {/* VIEW: LEARN (Curriculum Map) */}
          {currentView === 'learn' && user && (
            <Learn
              user={user}
              onStartLesson={handleStartLesson}
              onOpenReference={() => setCurrentView('reference')}
            />
          )}

          {/* VIEW: SUMMARY & APPENDICES REFERENCE */}
          {currentView === 'reference' && user && <Reference />}

          {/* VIEW: ACTIVE LESSON LOOP */}
          {currentView === 'active-lesson' && user && activeLessonRef && (() => {
            const activeModule = modules.find(m => m.id === activeLessonRef.moduleId);
            const activeLessonObj = activeModule?.lessons.find(l => l.id === activeLessonRef.lessonId);
            if (!activeLessonObj) return null;
            return (
              <ActiveLesson 
                user={user} 
                lesson={activeLessonObj} 
                onComplete={handleLessonComplete} 
                onQuit={() => setCurrentView('learn')} 
              />
            );
          })()}

          {/* VIEW: FLASHCARDS */}
          {currentView === 'flashcards' && user && (
            <Flashcards user={user} onUpdateUser={handleUpdateUser} />
          )}

          {/* VIEW: LIBRARY ARCHIVE */}
          {currentView === 'library' && user && (
            <Library user={user} onUpdateUser={handleUpdateUser} />
          )}

          {/* VIEW: ACHIEVEMENTS BADGE WALL */}
          {currentView === 'achievements' && user && (
            <Achievements user={user} />
          )}

          {/* VIEW: FINAL TEST MASTER */}
          {currentView === 'final-test' && user && (
            <FinalTest 
              user={user} 
              onUpdateUser={handleUpdateUser} 
              adminSettings={adminSettings} 
            />
          )}

          {/* VIEW: CERTIFICATE WALL */}
          {currentView === 'certificates' && user && (
            <Certificates user={user} onUpdateUser={handleUpdateUser} />
          )}

          {/* VIEW: PROFILE SETTINGS */}
          {currentView === 'profile' && user && (
            <Profile 
              user={user} 
              onUpdateUser={handleUpdateUser} 
              onRetakePlacementTest={handleRetakePlacementTest} 
            />
          )}

          {/* VIEW: ADMIN PANEL */}
          {currentView === 'admin' && user && user.role === 'admin' && (
            <Admin 
              user={user} 
              adminSettings={adminSettings} 
              onUpdateSettings={handleUpdateAdminSettings} 
              usersList={usersList} 
              onUpdateUsersList={handleUpdateUsersList} 
            />
          )}

        </main>
      </div>

      {/* Humble aesthetic footer */}
      <footer className="py-4 text-center text-[10px] font-mono text-silver/20 border-t border-gold/5 mt-12 bg-ink z-10 w-full select-none pointer-events-none">
        間 DOJO © {new Date().getFullYear()} — CRAFTED WITH SOUL AND LITERACY
      </footer>

    </div>
    </KanjiProvider>
  );
}
