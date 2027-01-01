import { Link } from 'react-router-dom';

export default function Sidebar() {
  const menu = [
    { name: 'Beranda', path: '/' },
    { name: 'Modul Belajar', path: '/modul' },
    { name: 'Latihan', path: '/latihan' },
    { name: 'Goals', path: '/goals' },
    { name: 'Glossary', path: '/glossary' },
    { name: 'Cheat Sheet', path: '/cheatsheet' },
  ];

  return (
    <aside className="w-64 bg-gray-800 text-white p-4">
      <nav>
        <ul className="space-y-2">
          {menu.map((item) => (
            <li key={item.path}>
              <Link to={item.path} className="block p-2 hover:bg-gray-700 rounded">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
