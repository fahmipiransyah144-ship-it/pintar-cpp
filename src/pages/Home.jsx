import goals from '../data/goals-sistem.json';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="p-6 text-left">
      <h2 className="text-3xl font-bold mb-4 text-slate-900">Selamat Datang di Pintar C++</h2>
      <p className="text-gray-700 mb-6">Website belajar C++ berbahasa Indonesia yang lengkap untuk membimbingmu dari pemula hingga menguasai struktur data & algoritma.</p>
      
      <h3 className="text-xl font-semibold mb-4 text-slate-900">Jalur Belajar</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.levels.map((level) => (
          <div 
            key={level.id} 
            className="border p-4 rounded shadow-sm bg-white text-left cursor-pointer hover:shadow-lg transition-shadow duration-200"
            onClick={() => navigate(level.id === 'dasar' ? '/modul' : '/goals')}
          >
            <h4 className="font-bold text-lg text-slate-900">{level.nama}</h4>
            <p className="text-sm text-gray-600 mb-2">{level.subjudul}</p>
            <p className="text-sm text-gray-700">{level.deskripsi}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

