import { Link, useLocation } from 'react-router-dom';

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  
  const menuLearn = [
    { name: 'Beranda', path: '/' },
    { name: 'Modul Belajar', path: '/modul' },
    { name: 'Latihan', path: '/latihan' },
    { name: 'Goals', path: '/goals' },
  ];
  
  const menuResources = [
    { name: 'Glossary', path: '/glossary' },
    { name: 'Cheat Sheet', path: '/cheatsheet' },
  ];

  const NavItem = ({ item }) => {
    const isActive = location.pathname === item.path;
    return (
      <Link 
        to={item.path} 
        onClick={onClose}
        className={`flex items-center justify-between p-2 rounded-lg transition-colors ${
          isActive 
            ? 'bg-emerald-500/15 text-emerald-400' 
            : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
        }`}
      >
        <span>{item.name}</span>
        {isActive && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
      </Link>
    );
  };

  return (
    <>
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0D131A] border-r border-slate-800/80 p-6 transform transition-transform duration-200 lg:static lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-emerald-400 text-slate-950 rounded-lg flex items-center justify-center font-bold text-xl">
            &lt;/&gt;
          </div>
          <div>
            <h1 className="font-bold text-slate-100">Pintar C++</h1>
            <p className="text-[10px] text-emerald-400 font-bold tracking-wider">C++ LEARNING LAB</p>
          </div>
        </div>

        <nav className="space-y-8">
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">Learn</p>
            <ul className="space-y-1">
              {menuLearn.map((item) => <li key={item.path}><NavItem item={item} /></li>)}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">Resources</p>
            <ul className="space-y-1">
              {menuResources.map((item) => <li key={item.path}><NavItem item={item} /></li>)}
            </ul>
          </div>
        </nav>
      </aside>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
    </>
  );
}
