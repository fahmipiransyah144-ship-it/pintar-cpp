import glossary from '../data/glossary.json';

export default function Glossary() {
  return (
    <div className="p-6 text-left">
      <h2 className="text-3xl font-bold mb-4">Glosarium C++</h2>
      <div className="space-y-4">
        {glossary.istilah.map((item, index) => (
          <div key={index} className="border-b pb-2">
            <h4 className="font-bold text-lg text-blue-700">{item.istilah} ({item.english})</h4>
            <p className="text-gray-700">{item.definisi}</p>
            {item.contoh && <code className="text-sm bg-gray-100 p-1 block mt-1">{item.contoh}</code>}
          </div>
        ))}
      </div>
    </div>
  );
}
