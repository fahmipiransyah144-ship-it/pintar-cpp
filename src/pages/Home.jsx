import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const savedXp = localStorage.getItem('pintar_cpp_xp') || 0;
    setXp(parseInt(savedXp));
    const savedStreak = localStorage.getItem('pintar_cpp_streak') || '0';
    setStreak(parseInt(savedStreak));
  }, []);

  const level = Math.floor(xp / 100) + 1;
  const progressPercent = xp % 100;

  return (
    <div className="min-h-screen bg-[#06090D] text-slate-100 p-6 md:p-12">
      {/* 1. Header Atas */}
      <div className="mb-10">
        <div className="text-emerald-400 text-xs tracking-widest uppercase font-mono mb-2">// BELAJAR C++ DARI NOL</div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-2">Kembali ke Lab.</h1>
        <p className="text-slate-400">Lanjutkan belajarmu dan asah kemampuan coding C++ langkah demi langkah.</p>
      </div>

      {/* 2. Baris Utama */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {/* Kiri: Hero Card */}
        <div className="lg:col-span-2 bg-gradient-to-br from-[#101D1A] to-[#0D131A] border border-emerald-500/20 rounded-2xl p-6 flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <span className="inline-block bg-emerald-500/15 text-emerald-400 text-xs font-bold px-2 py-1 rounded mb-3">
              {xp === 0 ? 'MULAI BELAJAR' : 'LANJUTKAN BELAJAR'}
            </span>
            <h2 className="text-xl font-bold mb-2">Dasar-dasar C++</h2>
            <p className="text-slate-400 text-sm mb-6">Modul 01: Memahami struktur program, variabel, dan tipe data C++.</p>
            <button 
              onClick={() => navigate('/modul')}
              className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold px-5 py-2.5 rounded-lg transition"
            >
              Mulai Belajar →
            </button>
          </div>
          <pre className="bg-[#0B1117] border border-slate-800 rounded-xl p-4 font-mono text-xs w-full md:w-auto self-start whitespace-nowrap">
            <div className="text-slate-500 mb-2">// hello.cpp</div>
            <span className="text-emerald-400">#include &lt;iostream&gt;</span><br/>
            <span className="text-emerald-400">int</span> <span className="text-white">main</span>() {'{'}<br/>
            &nbsp;&nbsp;<span className="text-white">std</span>::<span className="text-white">cout</span> &lt;&lt; <span className="text-emerald-300">"Halo, C++!"</span>;<br/>
            &nbsp;&nbsp;<span className="text-emerald-400">return</span> <span className="text-amber-300">0</span>;<br/>
            {'}'}
          </pre>
        </div>

        {/* Kanan: XP & Streak */}
        <div className="bg-[#111821] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-sm mb-4">
              <span>⚡</span> PENGALAMAN <span className="bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px]">LEVEL {level}</span>
            </div>
            <div className="text-3xl font-bold mb-1">{xp} <span className="text-sm font-normal text-slate-500">XP</span></div>
            <div className="w-full bg-slate-800 h-2 rounded-full mt-4">
              <div className="bg-emerald-400 h-2 rounded-full" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <p className="text-[10px] text-slate-500 mt-2">{100 - progressPercent} XP lagi ke Level {level + 1}</p>
          </div>
          <div className="mt-6 text-sm text-slate-400 flex items-center gap-2">
            <span>🔥</span> {streak > 0 ? `${streak}-hari streak` : 'Mulai streak hari ini!'}
          </div>
        </div>
      </div>

      {/* 3. Modul Pembelajaran */}
      <div className="mb-12">
        <h3 className="text-xl font-bold mb-1">Modul Pembelajaran</h3>
        <p className="text-slate-400 text-sm mb-6">Pilih modul untuk memulai atau melanjutkan pelajaran.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Dasar-dasar C++', desc: 'Konsep dasar program C++', status: 'SEDANG BERJALAN', color: 'text-emerald-400', locked: false },
            { title: 'Pointers & Memory', desc: 'Manajemen memori C++', status: 'TERKUNCI', color: 'text-slate-500', locked: true },
            { title: 'OOP', desc: 'Pemrograman objek', status: 'TERKUNCI', color: 'text-slate-500', locked: true }
          ].map((modul, i) => (
            <div key={i} className={`p-5 rounded-2xl bg-[#111821] border ${modul.locked ? 'border-slate-800 opacity-75' : 'border-emerald-500/40'}`}>
              <div className={`text-[10px] font-bold uppercase mb-2 ${modul.color}`}>
                {modul.locked ? '🔒 TERKUNCI' : modul.status}
              </div>
              <h4 className="font-semibold text-lg">{modul.title}</h4>
              <p className="text-slate-400 text-xs mb-4">{modul.desc}</p>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mb-4">
                <div className={`h-1.5 rounded-full ${modul.locked ? 'bg-slate-700' : 'bg-emerald-400'}`} style={{ width: i === 0 ? `${progressPercent}%` : '0%' }}></div>
              </div>
              <button 
                onClick={() => !modul.locked && navigate('/modul')}
                className={`text-sm font-medium ${modul.locked ? 'text-slate-600 cursor-not-allowed' : 'text-emerald-400 hover:text-emerald-300'}`}
              >
                {modul.locked ? 'Terkunci' : 'Mulai modul →'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Banner Latihan */}
      <div className="bg-[#111821] border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex gap-4">
          <div className="text-2xl mt-1">💻</div>
          <div>
            <div className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-1">LATIHAN HARIAN</div>
            <h4 className="font-semibold">Tukar Nilai dengan Referensi</h4>
            <p className="text-slate-400 text-sm">Gunakan reference untuk menukar nilai variabel secara efisien.</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-emerald-400 bg-emerald-500/15 px-3 py-1 rounded text-sm font-bold">+50 XP</span>
          <button 
            onClick={() => navigate('/latihan')}
            className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 px-4 py-2 rounded-lg text-sm"
          >
            Mulai Tantangan →
          </button>
        </div>
      </div>
    </div>
  );
}

