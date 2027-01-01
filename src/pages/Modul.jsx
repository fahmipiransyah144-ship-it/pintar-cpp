import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import modulContent from '../data/modul-belajar-cpp-dasar-lengkap.md?raw';

export default function Modul() {
  return (
    <div className="prose prose-lg max-w-none p-6 text-gray-800 text-left">
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({node, ...props}) => <h1 className="text-4xl font-extrabold text-gray-900 border-b pb-4 mb-8" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-3xl font-bold text-gray-800 mt-12 mb-6" {...props} />,
          p: ({node, ...props}) => <p className="text-gray-700 leading-relaxed mb-6" {...props} />,
          ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-6 space-y-2" {...props} />,
          ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-6 space-y-2" {...props} />,
          li: ({node, ...props}) => <li className="text-gray-700" {...props} />,
          code: ({node, inline, ...props}) => (
            <code className={`${inline ? 'bg-gray-200 px-1 rounded font-mono' : 'block bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto my-8 font-mono'}`} {...props} />
          ),
          blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-blue-500 pl-6 italic bg-blue-50 py-4 my-8 text-gray-700" {...props} />,
          table: ({node, ...props}) => <table className="min-w-full border-collapse border border-gray-300 my-8 shadow-sm" {...props} />,
          th: ({node, ...props}) => <th className="border border-gray-300 px-6 py-3 bg-gray-100 text-left font-bold" {...props} />,
          td: ({node, ...props}) => <td className="border border-gray-300 px-6 py-3" {...props} />,
        }}
      >
        {modulContent}
      </ReactMarkdown>
    </div>
  );
}
