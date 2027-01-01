import React, { useState } from 'react';

const CodeBlock = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group mt-2">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 px-2 py-1 text-xs bg-slate-800 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-400 rounded transition-colors"
      >
        {copied ? 'Tersalin!' : 'Copy'}
      </button>
      <pre className="bg-[#0B1117] border border-slate-800/80 text-gray-100 p-4 rounded text-sm overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
};

const CheatSheet = () => {
  const sections = [
    {
      title: "Struktur Program",
      code: `#include <iostream>\n\nint main() {\n    std::cout << "Hello, World!";\n    return 0;\n}`
    },
    {
      title: "Variabel & Tipe Data",
      code: `int angka = 10;\ndouble desimal = 3.14;\nchar karakter = 'A';\nbool benar = true;\nstd::string teks = "C++";`
    },
    {
      title: "Input/Output",
      code: `// Input\nint x;\nstd::cin >> x;\n\n// Output\nstd::cout << "Nilai x adalah: " << x << std::endl;`
    },
    {
      title: "Kondisi if/else",
      code: `if (x > 0) {\n    // Jika positif\n} else {\n    // Jika negatif/nol\n}`
    },
    {
      title: "Perulangan for/while",
      code: `// for\nfor(int i = 0; i < 5; i++) { ... }\n\n// while\nwhile(condition) { ... }`
    },
    {
      title: "Fungsi",
      code: `int tambah(int a, int b) {\n    return a + b;\n}`
    },
    {
      title: "Array",
      code: `int arr[3] = {1, 2, 3};\narr[0] = 10; // Mengakses`
    }
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-slate-100">C++ Cheat Sheet</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, idx) => (
          <div key={idx} className="bg-[#111821] p-6 rounded-xl border border-slate-800 text-left">
            <h2 className="text-lg font-bold mb-3 text-slate-100 border-b border-slate-800 pb-2">{section.title}</h2>
            <CodeBlock code={section.code} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheatSheet;
