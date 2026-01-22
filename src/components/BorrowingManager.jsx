import { useState, useEffect } from 'react';
import { getBorrowings, getPersons, getMaterials, addBorrowing, returnMaterial } from '../services/api';
import { Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const BorrowingManager = () => {
  const [data, setData] = useState({ borrows: [], persons: [], materials: [] });
  // Ajout de dureeJours dans le form initial
  const [form, setForm] = useState({ personId: '', materialId: '', dureeJours: '' });

  const loadAll = async () => {
    const [b, p, m] = await Promise.all([getBorrowings(), getPersons(), getMaterials()]);
    setData({ borrows: b.data, persons: p.data, materials: m.data });
  };

  useEffect(() => { loadAll(); }, []);

  const handleAction = async (e) => {
    e.preventDefault();
    await addBorrowing(form);
    setForm({ personId: '', materialId: '', dureeJours: '' }); // Reset
    loadAll();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">Prêts et Retours</h2>
      
      {/* Formulaire de prêt mis à jour */}
      <form onSubmit={handleAction} className="bg-blue-50 p-6 rounded-xl flex flex-wrap gap-4 mb-8 border border-blue-100 shadow-sm">
        <select className="border border-blue-200 p-2 rounded-lg flex-1 min-w-[200px] text-slate-800" 
                value={form.personId} onChange={e => setForm({...form, personId: e.target.value})} required>
          <option value="">-- Qui emprunte ? --</option>
          {data.persons.map(p => <option key={p._id} value={p._id}>{p.nom} {p.prenom}</option>)}
        </select>

        <select className="border border-blue-200 p-2 rounded-lg flex-1 min-w-[200px] text-slate-800" 
                value={form.materialId} onChange={e => setForm({...form, materialId: e.target.value})} required>
          <option value="">-- Quel matériel ? --</option>
          {data.materials.filter(m => m.disponible).map(m => (
            <option key={m._id} value={m._id}>{m.libelle}</option>
          ))}
        </select>

        {/* NOUVEAU CHAMP : DURÉE */}
        <input type="number" placeholder="Jours" min="1"
               className="border border-blue-200 p-2 w-24 rounded-lg text-slate-800"
               value={form.dureeJours} onChange={e => setForm({...form, dureeJours: e.target.value})} required />

        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg transition-colors">
          Valider le prêt
        </button>
      </form>

      {/* Liste des emprunts mise à jour */}
      <div className="space-y-4">
        {data.borrows.map(b => (
          <div key={b._id} className={`flex justify-between items-center bg-white p-5 rounded-xl shadow-sm border ${b.estRendu ? 'border-slate-100 opacity-75' : 'border-blue-200'}`}>
            <div className="flex gap-4 items-center">
                <div className={`${b.estRendu ? 'bg-slate-100' : 'bg-blue-100'} p-3 rounded-full`}>
                    {b.estRendu ? <CheckCircle className="text-slate-400"/> : <Clock className="text-blue-600"/>}
                </div>
                <div>
                    <p className="text-slate-800 font-medium">
                        <span className="font-bold text-blue-900">{b.personId?.nom}</span> a emprunté <span className="font-bold text-slate-900">{b.materialId?.libelle}</span>
                    </p>
                    <div className="flex gap-4 mt-1 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><Calendar size={14}/> {new Date(b.dateEmprunt).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1 font-semibold text-blue-600">
                            <Clock size={14}/> Durée : {b.dureeJours} jours
                        </span>
                        {!b.estRendu && (
                            <span className="text-orange-600 italic">Retour prévu : {new Date(b.dateRetourPrevue).toLocaleDateString()}</span>
                        )}
                    </div>
                </div>
            </div>

            <div>
              {!b.estRendu ? (
                <button onClick={() => returnMaterial(b._id).then(loadAll)} 
                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-bold transition-colors">
                  Rendre
                </button>
              ) : (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Rendu</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BorrowingManager;