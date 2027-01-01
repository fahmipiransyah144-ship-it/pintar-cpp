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
                       (filterTipe === 'Spot the Bug' && soal.tipe === 'bug');
      return matchSearch && matchKesulitan && matchTipe;
    });
  }, [search, filterKesulitan, filterTipe]);

  return (
    <div className="p-6 text-left">
      <h2 className="text-3xl font-bold mb-6 text-slate-900">Bank Soal Latihan C++</h2>
      
      <div className="mb-6 space-y-4">
        <input
          type="text"
          placeholder="Cari soal (judul atau level)..."
          className="w-full p-3 border rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-semibold text-slate-700 mr-2">Kesulitan:</span>
          {['Semua', 'Mudah', 'Sedang', 'Sulit'].map((k) => (
            <button
              key={k}
              onClick={() => setFilterKesulitan(k)}
              className={`px-4 py-2 rounded-full text-sm transition ${filterKesulitan === k ? 'bg-blue-600 text-white' : 'bg-gray-200 text-slate-700 hover:bg-gray-300'}`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-semibold text-slate-700 mr-2">Tipe:</span>
          {['Semua', 'Prediksi Output', 'Koding', 'Spot the Bug'].map((t) => (
            <button
              key={t}
              onClick={() => setFilterTipe(t)}
              className={`px-4 py-2 rounded-full text-sm transition ${filterTipe === t ? 'bg-blue-600 text-white' : 'bg-gray-200 text-slate-700 hover:bg-gray-300'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filteredSoal.length === 0 ? (
        <p className="text-center py-10 text-gray-500 text-lg">Oops! Tidak ada soal yang cocok dengan filter kamu.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSoal.map((soal) => (
            <div
              key={soal.id}
              onClick={() => { setSelectedSoal(soal); setShowJawaban(false); }}
              className="border p-4 rounded shadow-sm bg-white text-left cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg text-slate-900">{soal.judul}</h4>
                <span className={`text-xs px-2 py-1 rounded capitalize ${soal.kesulitan === 'mudah' ? 'bg-green-100 text-green-800' : soal.kesulitan === 'sedang' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                  {soal.kesulitan}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">Level: {soal.level} | XP: {soal.xp}</p>
              <p className="text-sm text-gray-700">{soal.tipe === 'output' ? 'Tipe: Prediksi Output' : soal.tipe === 'koding' ? 'Tipe: Koding' : 'Tipe: Spot the Bug'}</p>
            </div>
          ))}
        </div>
      )}

      {selectedSoal && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedSoal(null)}
        >
          <div 
            className="bg-white p-6 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-2 text-slate-900">{selectedSoal.judul}</h2>
            <p className="text-sm text-gray-600 mb-4 font-mono">ID: {selectedSoal.id}</p>
            
            <div className="mb-4 text-left">
              <h4 className="font-semibold text-slate-800">Pertanyaan/Deskripsi:</h4>
              <p className="text-gray-700 whitespace-pre-line">{selectedSoal.deskripsi || 'Perhatikan cuplikan kode berikut:'}</p>
              {selectedSoal.kode && (
                <pre className="bg-gray-100 p-3 rounded mt-2 text-sm overflow-x-auto text-left"><code>{selectedSoal.kode}</code></pre>
              )}
            </div>

            {selectedSoal.testCases && (
              <div className="mb-4 text-left">
                <h4 className="font-semibold text-slate-800">Contoh Input/Output:</h4>
                <div className="bg-gray-50 p-2 rounded text-sm font-mono mt-1">
                  {selectedSoal.testCases.slice(0, 2).map((tc, i) => (
                    <div key={i} className="mb-1">Input: {tc.input} | Output: {tc.output}</div>
                  ))}
                </div>
              </div>
            )}

            <button 
              onClick={() => setShowJawaban(!showJawaban)}
              className="bg-blue-600 text-white px-4 py-2 rounded mb-4 hover:bg-blue-700 w-full"
            >
              {showJawaban ? 'Tutup Kunci Jawaban' : 'Lihat Pembahasan / Kunci Jawaban'}
            </button>

            {showJawaban && (
              <div className="bg-green-50 p-4 rounded border border-green-200 mb-4 text-left">
                <h4 className="font-bold text-green-800">Jawaban:</h4>
                <p className="text-gray-800 mb-2 font-mono">{selectedSoal.jawaban || selectedSoal.solusi}</p>
                <p className="text-sm text-gray-700">{selectedSoal.pembahasan}</p>
              </div>
            )}

            <button 
              onClick={() => setSelectedSoal(null)}
              className="w-full bg-gray-200 text-slate-800 py-2 rounded hover:bg-gray-300"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
