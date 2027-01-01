import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [xp, setXp] = useState(0);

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

  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-slate-900">Pintar C++</h1>
      <div className="flex items-center gap-4">
        <span className="text-yellow-600 font-bold bg-yellow-50 px-3 py-1 rounded-full border border-yellow-200">
          ⭐ {xp} XP
        </span>
        <div className="text-sm text-gray-600">User: Lokal-ABC123</div>
      </div>
    </header>
  );
}

