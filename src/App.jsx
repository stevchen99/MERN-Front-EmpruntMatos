import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PersonManager from './components/PersonManager';
import MaterialManager from './components/MaterialManager';
import BorrowingManager from './components/BorrowingManager';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="container mx-auto">
          <Routes>
            <Route path="/persons" element={<PersonManager />} />
            <Route path="/materials" element={<MaterialManager />} />
            <Route path="/borrowings" element={<BorrowingManager />} />
            <Route path="/" element={<BorrowingManager />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;