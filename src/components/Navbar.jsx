import { Link } from 'react-router-dom';

import { Users, Package, ClipboardList } from 'lucide-react';

const Navbar = () => (
  <nav className="bg-slate-800 text-white p-4 shadow-md">
    <div className="container mx-auto flex justify-between items-center">
      <Link to="/" className="text-xl font-bold tracking-tight">MATOS-GÉRANT</Link>
      <div className="flex gap-6">
        <Link to="/persons" className="hover:text-blue-400 flex items-center gap-2">
           <Users size={18}/> Personnes
        </Link>
        <Link to="/materials" className="hover:text-blue-400 flex items-center gap-2">
           <Package size={18}/> Matériel
        </Link>
        <Link to="/borrowings" className="hover:text-blue-400 flex items-center gap-2">
           {/* CHANGEZ ICI AUSSI */}
           <ClipboardList size={18}/> Emprunts
        </Link>
      </div>
    </div>
  </nav>
);

export default Navbar;