import { useState } from 'react';
import glossary from '../data/glossary.json';

export default function Glossary() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGlossary = glossary.istilah.filter((item) =>
    item.istilah.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definisi.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 text-left">
      <h2 className="text-3xl font-bold mb-4 text-slate-100">Glosarium C++</h2>
      
      <div className="mb-6">
        <input
          type="text"
          placeholder="Cari istilah atau penjelasan..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 bg-[#111821] border border-slate-700 text-slate-100 placeholder-slate-500 rounded-lg focus:border-emerald-400 focus:outline-none"
        />
      </div>

      <div className="space-y-4">
        {filteredGlossary.length > 0 ? (
          filteredGlossary.map((item, index) => (
            <div key={index} className="border-b border-slate-800/80 pb-4">
              <h4 className="font-bold text-lg text-emerald-400">{item.istilah} ({item.english})</h4>
              <p className="text-slate-300">{item.definisi}</p>
              {item.contoh && <code className="text-sm bg-[#111821] border border-slate-800 text-emerald-300 p-2 block mt-1 rounded">{item.contoh}</code>}
            </div>
          ))
        ) : (
          <p className="text-slate-400 italic">Maaf, istilah yang kamu cari tidak ditemukan.</p>
        )}
      </div>
    </div>
  );
}
