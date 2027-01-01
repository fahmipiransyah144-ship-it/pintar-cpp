import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Glossary from './pages/Glossary';
import Latihan from './pages/Latihan';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto p-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/glossary" element={<Glossary />} />
              <Route path="/latihan" element={<Latihan />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;

