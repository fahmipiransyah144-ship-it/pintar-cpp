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
          h1: ({node, ...props}) => <h1 className="text-3xl font-bold text-gray-900 border-b pb-2 mb-4" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3" {...props} />,
          p: ({node, ...props}) => <p className="text-gray-700 leading-relaxed mb-4" {...props} />,
          code: ({node, inline, ...props}) => (
            <code className={`${inline ? 'bg-gray-200 px-1 rounded' : 'block bg-gray-900 text-white p-4 rounded-lg overflow-x-auto my-4'}`} {...props} />
          ),
          blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-blue-500 pl-4 italic bg-blue-50 py-2 my-4" {...props} />,
          table: ({node, ...props}) => <table className="min-w-full border-collapse border border-gray-300 my-4" {...props} />,
          th: ({node, ...props}) => <th className="border border-gray-300 px-4 py-2 bg-gray-100" {...props} />,
          td: ({node, ...props}) => <td className="border border-gray-300 px-4 py-2" {...props} />,
        }}
      >
        {modulContent}
      </ReactMarkdown>
    </div>
  );
}
