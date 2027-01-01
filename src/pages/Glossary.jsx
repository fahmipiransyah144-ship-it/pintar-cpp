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
      <h2 className="text-3xl font-bold mb-4 text-slate-900">Glosarium C++</h2>
      
      <div className="mb-6">
        <input
          type="text"
          placeholder="Cari istilah atau penjelasan..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <div className="space-y-4">
        {filteredGlossary.length > 0 ? (
          filteredGlossary.map((item, index) => (
            <div key={index} className="border-b pb-4">
              <h4 className="font-bold text-lg text-blue-700">{item.istilah} ({item.english})</h4>
              <p className="text-gray-700">{item.definisi}</p>
              {item.contoh && <code className="text-sm bg-gray-100 p-1 block mt-1 rounded">{item.contoh}</code>}
            </div>
          ))
        ) : (
          <p className="text-gray-600 italic">Maaf, istilah yang kamu cari tidak ditemukan.</p>
        )}
      </div>
    </div>
  );
}
