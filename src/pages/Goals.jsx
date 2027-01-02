import React, { useState, useEffect } from 'react';
import goalsData from '../data/goals-sistem.json';

const Goals = () => {
  const [checkedItems, setCheckedItems] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem('kriteriaKelulusan');
    if (saved) {
      setCheckedItems(JSON.parse(saved));
    }
  }, []);

  const calculateXP = (currentCheckedItems) => {
    let totalXP = 0;
    goalsData.levels.forEach((level) => {
      const totalKriteria = level.kriteriaKelulusan.length;
      const completed = level.kriteriaKelulusan.filter((_, idx) => currentCheckedItems[`${level.id}-${idx}`]).length;
      if (completed === totalKriteria && totalKriteria > 0) {
        totalXP += level.xpKelulusan;
      }
    });
    return totalXP;
  };

  const toggleItem = (id) => {
    const newState = { ...checkedItems, [id]: !checkedItems[id] };
    setCheckedItems(newState);
    localStorage.setItem('kriteriaKelulusan', JSON.stringify(newState));

    const totalXP = calculateXP(newState);
    localStorage.setItem('pintar_cpp_xp', totalXP.toString());
    window.dispatchEvent(new Event('xpUpdated'));
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-slate-100">{goalsData.meta.judul}</h1>
      <p className="text-slate-400 mb-8 text-left">{goalsData.meta.catatan}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {goalsData.levels.map((level) => {
          const totalKriteria = level.kriteriaKelulusan.length;
          const completedCount = level.kriteriaKelulusan.filter((_, idx) => checkedItems[`${level.id}-${idx}`]).length;
          const progressPercentage = totalKriteria > 0 ? Math.round((completedCount / totalKriteria) * 100) : 0;

          return (
            <div key={level.id} className="bg-[#111821] p-6 rounded-xl border border-slate-800 border-l-4 border-l-emerald-400">
              <h2 className="text-xl font-semibold mb-1 text-slate-100">{level.nama}</h2>
              <p className="text-sm text-slate-400 mb-3 italic">{level.subjudul}</p>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Progress</span>
                  <span className="font-semibold text-emerald-400">{progressPercentage}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5">
                  <div 
                    className="bg-emerald-400 h-2.5 rounded-full transition-all duration-500 ease-out" 
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>

              <p className="text-slate-300 mb-4">{level.deskripsi}</p>
              <div className="mb-4">
                <h4 className="font-medium text-slate-100 mb-1">Selesaikan checklist kriteria di bawah ini untuk naik level dan mengumpulkan XP:</h4>
                <ul className="text-slate-300 text-sm space-y-2">
                  {level.kriteriaKelulusan.map((kriteria, idx) => {
                    const itemId = `${level.id}-${idx}`;
                    return (
                      <li key={idx} className="flex items-start">
                        <input 
                          type="checkbox" 
                          id={itemId}
                          checked={!!checkedItems[itemId]}
                          onChange={() => toggleItem(itemId)}
                          className="mt-1 mr-2"
                        />
                        <label htmlFor={itemId} className={`cursor-pointer ${checkedItems[itemId] ? 'line-through text-slate-500' : ''}`}>
                          {kriteria}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded">XP: {level.xpKelulusan}</span>
                <span className="text-slate-400">Est: {level.estimasiJam} Jam</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Goals;

