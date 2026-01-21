import { useState, useEffect } from 'react';
import { getMaterials, createMaterial, deleteMaterial } from '../services/api';

const MaterialManager = () => {
  const [materials, setMaterials] = useState([]);
  const [form, setForm] = useState({ libelle: '', kaution: '' });

  const load = async () => {
    const res = await getMaterials();
    setMaterials(res.data);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createMaterial(form);
    setForm({ libelle: '', kaution: '' });
    load();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Stock Matériel</h2>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-6 bg-white p-4 rounded shadow">
        <input placeholder="Libellé" className="border p-2 flex-1" value={form.libelle} onChange={e => setForm({...form, libelle: e.target.value})} required />
        <input type="number" min="0" placeholder="Caution" className="border p-2 w-24" value={form.kaution} onChange={e => setForm({...form, kaution: e.target.value})} required />
        <button className="bg-green-600 text-white px-6 py-2 rounded">Enregistrer</button>
      </form>

      <div className="grid grid-cols-3 gap-4">
        {materials.map(m => (
          <div key={m._id} className="bg-white p-4 rounded shadow border-l-4 border-blue-500">
            <h3 className="font-bold">{m.libelle}</h3>
            <p className="text-gray-600">Caution: {m.kaution}€</p>
            <div className={`text-sm mt-2 ${m.disponible ? 'text-green-600' : 'text-red-500'}`}>
              ● {m.disponible ? 'Disponible' : 'En cours de prêt'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MaterialManager;