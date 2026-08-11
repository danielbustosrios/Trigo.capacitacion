import React, { useState, useEffect } from 'react';
import { UserProfile, StudentStats, WorldDefinition } from './types';
import { StorageService, DEFAULT_STUDENT_STATS } from './services/storage';
import { Header } from './components/common/Header';
import { WorldMap } from './components/student/WorldMap';
import { WorldDetailModal } from './components/student/WorldDetailModal';
import { GamifiedArcade } from './components/student/GamifiedArcade';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { ProfileModal } from './components/student/ProfileModal';
import { AuthModal } from './components/auth/AuthModal';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => StorageService.getCurrentUser());
  const [stats, setStats] = useState<StudentStats>(() => StorageService.getStudentStats(currentUser?.uid));
  
  const [currentTab, setCurrentTab] = useState<'worlds' | 'arcade' | 'teacher' | 'profile'>('worlds');
  const [selectedWorld, setSelectedWorld] = useState<WorldDefinition | null>(null);
  
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Auto-time tracker timer (updates total seconds studied)
  useEffect(() => {
    const timer = setInterval(() => {
      setStats(prev => {
        const updated = {
          ...prev,
          totalTimeSeconds: prev.totalTimeSeconds + 10
        };
        StorageService.saveStudentStats(updated, currentUser?.uid);
        return updated;
      });
    }, 10000);

    return () => clearInterval(timer);
  }, [currentUser]);

  const handleTabChange = (tab: 'worlds' | 'arcade' | 'teacher' | 'profile') => {
    if (tab === 'profile') {
      setIsProfileOpen(true);
    } else {
      setCurrentTab(tab);
    }
  };

  const handleUserLogin = (user: UserProfile) => {
    setCurrentUser(user);
    const newStats = StorageService.getStudentStats(user.uid);
    setStats(newStats);
    if (user.role === 'teacher') {
      setCurrentTab('teacher');
    }
  };

  const handleLogout = () => {
    StorageService.setCurrentUser(null);
    setCurrentUser(null);
    setStats(DEFAULT_STUDENT_STATS);
    setCurrentTab('worlds');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-indigo-500 selection:text-white flex flex-col">
      {/* Navbar Header */}
      <Header
        currentUser={currentUser}
        stats={stats}
        currentTab={currentTab}
        setCurrentTab={handleTabChange}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Container View */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {currentTab === 'worlds' && (
          <WorldMap
            stats={stats}
            onSelectWorld={(world) => setSelectedWorld(world)}
          />
        )}

        {currentTab === 'arcade' && <GamifiedArcade />}

        {currentTab === 'teacher' && <TeacherDashboard />}
      </main>

      {/* World Detail Modal (Theory + GeoGebra + Quiz) */}
      <WorldDetailModal
        world={selectedWorld}
        stats={stats}
        onClose={() => setSelectedWorld(null)}
        onRewardClaimed={() => {
          setStats(StorageService.getStudentStats(currentUser?.uid));
        }}
      />

      {/* Student Profile & Badges Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        user={currentUser}
        stats={stats}
        onClose={() => setIsProfileOpen(false)}
        onUpdateUser={(updated) => setCurrentUser(updated)}
      />

      {/* Auth & Registration Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleUserLogin}
      />

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-center text-xs mt-auto">
        <p className="font-semibold">Plataforma Web Educativa de Trigonometría & Pensamiento Lógico Matemático - Grado 10°</p>
        <p className="text-[11px] text-slate-500 mt-1">Integración con GeoGebra, Firebase Firestore, Simulacro Saber 11° y Gamificación.</p>
      </footer>
    </div>
  );
}
