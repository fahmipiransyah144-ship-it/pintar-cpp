import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Glossary from './pages/Glossary';
import Latihan from './pages/Latihan';
import Modul from './pages/Modul';
import Goals from './pages/Goals';
import CheatSheet from './pages/CheatSheet';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex h-screen bg-[#0B1117] text-slate-100">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto p-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/glossary" element={<Glossary />} />
              <Route path="/modul" element={<Modul />} />
              <Route path="/latihan" element={<Latihan />} />
              <Route path="/goals" element={<Goals />} />
              <Route path="/cheatsheet" element={<CheatSheet />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;


