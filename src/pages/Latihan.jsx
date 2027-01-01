import { useState } from 'react';
import bankSoal from '../data/bank-soal-cpp.json';

export default function Latihan() {
  const [selectedSoal, setSelectedSoal] = useState(null);
  const [showJawaban, setShowJawaban] = useState(false);

  return (
    <div className="p-6 text-left relative">
      <h2 className="text-3xl font-bold mb-4 text-slate-900">Bank Soal Latihan C++</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {bankSoal.soal.map((soal) => (
          <div
            key={soal.id}
            onClick={() => { setSelectedSoal(soal); setShowJawaban(false); }}
            className="border p-4 rounded shadow-sm bg-white text-left cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-lg text-slate-900">{soal.judul}</h4>
              <span className={`text-xs px-2 py-1 rounded ${soal.kesulitan === 'mudah' ? 'bg-green-100 text-green-800' : soal.kesulitan === 'sedang' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                {soal.kesulitan}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Level: {soal.level} | XP: {soal.xp}</p>
            <p className="text-sm text-gray-700">{soal.tipe === 'output' ? 'Tipe: Prediksi Output' : soal.tipe === 'koding' ? 'Tipe: Koding' : 'Tipe: Spot the Bug'}</p>
          </div>
        ))}
      </div>

      {selectedSoal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-2 text-slate-900">{selectedSoal.judul}</h2>
            <p className="text-sm text-gray-600 mb-4 font-mono">ID: {selectedSoal.id}</p>
            
            <div className="mb-4">
              <h4 className="font-semibold text-slate-800">Pertanyaan/Deskripsi:</h4>
              <p className="text-gray-700 whitespace-pre-line">{selectedSoal.deskripsi || 'Perhatikan cuplikan kode berikut:'}</p>
              {selectedSoal.kode && (
                <pre className="bg-gray-100 p-3 rounded mt-2 text-sm overflow-x-auto"><code>{selectedSoal.kode}</code></pre>
              )}
            </div>

            {selectedSoal.testCases && (
              <div className="mb-4">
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
              className="bg-blue-600 text-white px-4 py-2 rounded mb-4 hover:bg-blue-700"
            >
              {showJawaban ? 'Tutup Kunci Jawaban' : 'Lihat Pembahasan / Kunci Jawaban'}
            </button>

            {showJawaban && (
              <div className="bg-green-50 p-4 rounded border border-green-200 mb-4">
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
