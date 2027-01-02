import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Navbar({ onMenuClick }) {
  const [xp, setXp] = useState(0);
  const location = useLocation();

  const updateXP = () => {
    const savedXP = localStorage.getItem('pintar_cpp_xp') || '0';
    setXp(parseInt(savedXP, 10));
  };

  useEffect(() => {
    updateXP();
    window.addEventListener('xpUpdated', updateXP);
    window.addEventListener('storage', updateXP);
    return () => {
      window.removeEventListener('xpUpdated', updateXP);
      window.removeEventListener('storage', updateXP);
    };
  }, []);

  const pathMap = {
    '/': 'Beranda',
    '/modul': 'Modul Belajar',
    '/latihan': 'Latihan',
    '/goals': 'Goals',
    '/glossary': 'Glossary',
    '/cheatsheet': 'Cheat Sheet'
  };

  return (
    <header className="bg-[#0B1117]/90 backdrop-blur border-b border-slate-800/80 p-4 flex justify-between items-center sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden p-2 text-slate-400 hover:text-slate-100">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
        <div className="text-sm text-slate-400 font-medium">
          Workspace / <span className="text-slate-100">{pathMap[location.pathname] || 'Pintar C++'}</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="px-3 py-1 bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium rounded-md">
          C++ TRACK
        </div>
        <div className="px-3 py-1 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold rounded-md">
          XP: {xp}
        </div>
      </div>
    </header>
  );
}

