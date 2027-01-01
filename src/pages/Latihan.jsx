import bankSoal from '../data/bank-soal-cpp.json';

export default function Latihan() {
  return (
    <div className="p-6 text-left">
      <h2 className="text-3xl font-bold mb-4 text-slate-900">Bank Soal Latihan C++</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {bankSoal.soal.map((soal) => (
          <div key={soal.id} className="border p-4 rounded shadow-sm bg-white text-left">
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
    </div>
  );
}
