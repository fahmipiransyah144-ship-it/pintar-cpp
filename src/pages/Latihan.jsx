import { useState, useMemo } from 'react';
import bankSoal from '../data/bank-soal-cpp.json';

export default function Latihan() {
  const [selectedSoal, setSelectedSoal] = useState(null);
  const [showJawaban, setShowJawaban] = useState(false);
  const [search, setSearch] = useState('');
  const [filterKesulitan, setFilterKesulitan] = useState('Semua');
  const [filterTipe, setFilterTipe] = useState('Semua');

  const filteredSoal = useMemo(() => {
    return bankSoal.soal.filter((soal) => {
      const matchSearch = soal.judul.toLowerCase().includes(search.toLowerCase()) || 
                          soal.level.toString().includes(search.toLowerCase());
      const matchKesulitan = filterKesulitan === 'Semua' || soal.kesulitan === filterKesulitan.toLowerCase();
      const matchTipe = filterTipe === 'Semua' || 
                        (filterTipe === 'Prediksi Output' && soal.tipe === 'output') ||
                        (filterTipe === 'Koding' && soal.tipe === 'koding') ||
                        (filterTipe === 'Spot the Bug' && soal.tipe === 'spot_bug') ||
                        (filterTipe === 'Pilihan Ganda' && soal.tipe === 'pilihan');
      return matchSearch && matchKesulitan && matchTipe;
    });
  }, [search, filterKesulitan, filterTipe]);

  return (
    <div className="p-6 text-left">
      <h2 className="text-3xl font-bold mb-6 text-slate-100">Bank Soal Latihan C++</h2>
      
      <div className="mb-6 space-y-4">
        <input
          type="text"
          placeholder="Cari soal (judul atau level)..."
          className="w-full p-3 bg-[#111821] border border-slate-800 rounded-lg text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-semibold text-slate-400 mr-2">Kesulitan:</span>
          {['Semua', 'Mudah', 'Sedang', 'Sulit'].map((k) => (
            <button
              key={k}
              onClick={() => setFilterKesulitan(k)}
              className={`px-4 py-2 rounded-full text-sm transition ${filterKesulitan === k ? 'bg-emerald-400 text-slate-950 font-semibold' : 'bg-[#111821] border border-slate-800 text-slate-300 hover:bg-slate-800'}`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-semibold text-slate-400 mr-2">Tipe:</span>
          {['Semua', 'Prediksi Output', 'Koding', 'Spot the Bug', 'Pilihan Ganda'].map((t) => (
            <button
              key={t}
              onClick={() => setFilterTipe(t)}
              className={`px-4 py-2 rounded-full text-sm transition ${filterTipe === t ? 'bg-emerald-400 text-slate-950 font-semibold' : 'bg-[#111821] border border-slate-800 text-slate-300 hover:bg-slate-800'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filteredSoal.length === 0 ? (
        <p className="text-center py-10 text-slate-500 text-lg">Oops! Tidak ada soal yang cocok dengan filter kamu.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSoal.map((soal) => (
            <div
              key={soal.id}
              onClick={() => { setSelectedSoal(soal); setShowJawaban(false); }}
              className="border border-slate-800 p-4 rounded-xl bg-[#111821] text-left cursor-pointer hover:border-emerald-500/40 transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg text-slate-100">{soal.judul}</h4>
                <span className={`text-xs px-2 py-1 rounded-full capitalize border ${soal.kesulitan === 'mudah' ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : soal.kesulitan === 'sedang' ? 'bg-amber-500/15 text-amber-400 border-amber-500/30' : 'bg-rose-500/15 text-rose-400 border-rose-500/30'}`}>
                  {soal.kesulitan}
                </span>
              </div>
              <p className="text-sm text-slate-400 mb-2">Level: {soal.level} | XP: {soal.xp}</p>
              <p className="text-sm text-slate-400">{soal.tipe === 'output' ? 'Tipe: Prediksi Output' : soal.tipe === 'koding' ? 'Tipe: Koding' : soal.tipe === 'pilihan' ? 'Tipe: Pilihan Ganda' : 'Tipe: Spot the Bug'}</p>
            </div>
          ))}
        </div>
      )}

      {selectedSoal && (
        <div 
          className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedSoal(null)}
        >
          <div 
            className="bg-[#111821] p-6 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto cursor-default border border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-2 text-slate-100">{selectedSoal.judul}</h2>
            <p className="text-sm text-slate-400 mb-4 font-mono">ID: {selectedSoal.id}</p>
            
            <div className="mb-4 text-left">
              <h4 className="font-semibold text-slate-200">Pertanyaan/Deskripsi:</h4>
              <p className="text-slate-300 whitespace-pre-line">{selectedSoal.deskripsi || selectedSoal.pertanyaan || 'Perhatikan cuplikan kode berikut:'}</p>
              {selectedSoal.pilihan && (
                <div className="mt-4 space-y-2">
                  {selectedSoal.pilihan.map((p, i) => (
                    <div key={i} className="bg-slate-800 p-3 rounded-lg text-slate-200">
                      {String.fromCharCode(65 + i)}. {p}
                    </div>
                  ))}
                </div>
              )}
              {selectedSoal.kode && (
                <pre className="bg-[#0B1117] border border-slate-800 p-4 rounded-xl mt-2 text-sm overflow-x-auto text-emerald-300 font-mono"><code>{selectedSoal.kode}</code></pre>
              )}
            </div>

            {selectedSoal.testCases && !selectedSoal.pilihan && (
              <div className="mb-4 text-left">
                <h4 className="font-semibold text-slate-200">Contoh Input/Output:</h4>
                <div className="bg-[#0B1117] border border-slate-800 p-3 rounded-xl text-sm font-mono mt-1 text-emerald-300">
                  {selectedSoal.testCases.slice(0, 2).map((tc, i) => (
                    <div key={i} className="mb-1">Input: {tc.input} | Output: {tc.output}</div>
                  ))}
                </div>
              </div>
            )}

            <button 
              onClick={() => setShowJawaban(!showJawaban)}
              className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 px-4 py-2 rounded-xl mb-4 font-semibold w-full transition"
            >
              {showJawaban ? 'Tutup Kunci Jawaban' : 'Lihat Pembahasan / Kunci Jawaban'}
            </button>

            {showJawaban && (
              <div className="bg-[#0B1117] p-4 rounded-xl border border-emerald-500/30 mb-4 text-left">
                <h4 className="font-bold text-emerald-400">Jawaban:</h4>
                <pre className="whitespace-pre-wrap overflow-x-auto bg-[#0B1117] border border-slate-800 rounded-xl p-4 font-mono text-sm">
                  <code>{selectedSoal.jawaban || selectedSoal.solusi}</code>
                </pre>
                <p className="text-sm text-slate-300 mt-2">{selectedSoal.pembahasan}</p>
              </div>
            )}

            <button 
              onClick={() => setSelectedSoal(null)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 rounded-xl border border-slate-700 transition"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
