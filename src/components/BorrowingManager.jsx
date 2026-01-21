import { useState, useEffect } from 'react';
import { getBorrowings, getPersons, getMaterials, addBorrowing, returnMaterial } from '../services/api';

const BorrowingManager = () => {
  const [data, setData] = useState({ borrows: [], persons: [], materials: [] });
  const [form, setForm] = useState({ personId: '', materialId: '' });

  const loadAll = async () => {
    const [b, p, m] = await Promise.all([getBorrowings(), getPersons(), getMaterials()]);
    setData({ borrows: b.data, persons: p.data, materials: m.data });
  };

  useEffect(() => { loadAll(); }, []);

  const handleAction = async (e) => {
    e.preventDefault();
    await addBorrowing(form);
    setForm({ personId: '', materialId: '' });
    loadAll();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Prêts et Retours</h2>
      
      <form onSubmit={handleAction} className="bg-blue-50 p-4 rounded-lg flex gap-4 mb-8">
        <select className="border p-2 flex-1" value={form.personId} onChange={e => setForm({...form, personId: e.target.value})} required>
          <option value="">-- Qui emprunte ? --</option>
          {data.persons.map(p => <option key={p._id} value={p._id}>{p.nom} {p.prenom}</option>)}
        </select>

        <select className="border p-2 flex-1" value={form.materialId} onChange={e => setForm({...form, materialId: e.target.value})} required>
          <option value="">-- Quel matériel ? --</option>
          {data.materials.filter(m => m.disponible).map(m => (
            <option key={m._id} value={m._id}>{m.libelle}</option>
          ))}
        </select>

        <button className="bg-blue-700 text-white px-6 rounded">Valider le prêt</button>
      </form>

      <div className="space-y-3">
        {data.borrows.map(b => (
          <div key={b._id} className="flex justify-between items-center bg-white p-4 rounded shadow border">
            <div>
              <span className="font-bold text-blue-800">{b.personId?.nom}</span> a emprunté <span className="font-bold">{b.materialId?.libelle}</span>
              <p className="text-xs text-gray-400">Date: {new Date(b.dateEmprunt).toLocaleDateString()}</p>
            </div>
            {!b.estRendu ? (
              <button onClick={() => returnMaterial(b._id).then(loadAll)} className="bg-orange-100 text-orange-700 px-3 py-1 rounded border border-orange-300 hover:bg-orange-200">
                Marquer comme rendu
              </button>
            ) : (
              <span className="text-green-500 text-sm">✓ Rendu</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BorrowingManager;