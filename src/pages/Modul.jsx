import React, { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import modulContent from '../data/modul-belajar-cpp-dasar-lengkap.md?raw';

export default function Modul() {
  // Fungsi untuk scroll mulus
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Parsing daftar isi dinamis dari konten markdown
  const getDaftarIsi = () => {
    const lines = modulContent.split('\n');
    const modulList = [];
    lines.forEach((line) => {
      // Mencocokkan heading yang mengandung "Modul " (case insensitive)
      const match = line.match(/^#+\s+(Modul\s+\d+[:\s].*)/i);
      if (match) {
        const title = match[1];
        // Membuat id yang konsisten: "modul-0", "modul-1", dst
        const numberMatch = title.match(/Modul\s+(\d+)/i);
        if (numberMatch) {
          modulList.push({
            id: `modul-${numberMatch[1]}`,
            title: title,
          });
        }
      }
    });
    return modulList;
  };

  const daftarIsi = getDaftarIsi();

  return (
    <div className="p-6">
      {/* Daftar Isi */}
      <div className="bg-[#111821] p-6 rounded-xl mb-8 border border-slate-800">
        <h2 className="text-2xl font-bold text-slate-100 mb-4">Daftar Isi</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-left">
          {daftarIsi.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleScroll(item.id)}
                className="text-emerald-400 hover:text-emerald-300 text-left w-full"
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Konten Modul */}
      <div className="prose prose-lg max-w-none text-slate-300 text-left">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({node, ...props}) => {
              // Membuat id untuk h1 (Modul judul)
              const numberMatch = props.children.toString().match(/Modul\s+(\d+)/i);
              const id = numberMatch ? `modul-${numberMatch[1]}` : undefined;
              return <h1 id={id} className="text-4xl font-extrabold text-slate-100 border-b border-slate-700 pb-4 mb-8 scroll-mt-20" {...props} />;
            },
            h2: ({node, ...props}) => {
              // Tetap mendukung h2 biasa, dan juga bisa menangkap Modul heading jika h2
              const numberMatch = props.children.toString().match(/Modul\s+(\d+)/i);
              const id = numberMatch ? `modul-${numberMatch[1]}` : props.children.toString().toLowerCase().replace(/\s+/g, '-');
              return <h2 id={id} className="text-3xl font-bold text-slate-100 mt-12 mb-6 scroll-mt-20" {...props} />;
            },
            p: ({node, ...props}) => <p className="text-slate-300 leading-relaxed mb-6" {...props} />,
            ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-6 space-y-2" {...props} />,
            ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-6 space-y-2" {...props} />,
            li: ({node, ...props}) => <li className="text-slate-300" {...props} />,
            code: ({node, inline, className, children, ...props}) => {
              const isInline = inline || !String(children).includes('\n');
              return (
                <code 
                  className={isInline 
                    ? 'bg-slate-800/80 text-emerald-300 px-1.5 py-0.5 rounded text-sm' 
                    : 'block bg-[#0B1117] border border-slate-800 text-slate-100 p-6 rounded-lg overflow-x-auto my-8 font-mono'} 
                  {...props}
                >
                  {children}
                </code>
              );
            },
            pre: ({node, ...props}) => <pre className="bg-[#0B1117] border border-slate-800 p-6 rounded-lg overflow-x-auto my-8" {...props} />,

            blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-emerald-400 pl-6 italic bg-[#111821] text-slate-300 py-4 my-8 rounded-r-xl" {...props} />,
            table: ({node, ...props}) => <table className="min-w-full border-collapse border border-slate-800 my-8 shadow-sm" {...props} />,
            th: ({node, ...props}) => <th className="border border-slate-800 px-6 py-3 bg-slate-900 text-left font-bold text-slate-100" {...props} />,
            td: ({node, ...props}) => <td className="border border-slate-800 px-6 py-3" {...props} />,
          }}
        >
          {modulContent}
        </ReactMarkdown>
      </div>
    </div>
  );
}
