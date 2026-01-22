import { useState, useEffect } from 'react';
import { getMaterials, createMaterial, updateMaterial, deleteMaterial } from '../services/api';
import { Trash2, Edit, X, Save, PlusCircle } from 'lucide-react';

const MaterialManager = () => {
  const [materials, setMaterials] = useState([]);
  const [form, setForm] = useState({ libelle: '', kaution: '' });
  const [editingId, setEditingId] = useState(null); // Pour savoir si on modifie ou on ajoute

  const load = async () => {
    try {
      const res = await getMaterials();
      setMaterials(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { load(); }, []);

  // Action de validation (Ajout ou Modification)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateMaterial(editingId, form);
      } else {
        await createMaterial(form);
      }
      cancelEdit(); // Réinitialise le form et l'ID
      load();
    } catch (err) { alert("Erreur lors de l'enregistrement"); }
  };

  // Action de suppression
  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce matériel ?")) {
      try {
        await deleteMaterial(id);
        load();
      } catch (err) { alert("Impossible de supprimer : le matériel est peut-être lié à un emprunt."); }
    }
  };

  // Préparer la modification
  const startEdit = (mat) => {
    setEditingId(mat._id);
    setForm({ libelle: mat.libelle, kaution: mat.kaution });
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Remonte au formulaire
  };

  // Annuler la modification
  const cancelEdit = () => {
    setEditingId(null);
    setForm({ libelle: '', kaution: '' });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">Gestion du Stock Matériel</h2>
      
      {/* Formulaire Dynamique (Ajout / Modif) */}
      <form onSubmit={handleSubmit} 
            className={`flex flex-wrap gap-3 mb-8 p-6 rounded-xl shadow-sm border transition-all ${editingId ? 'bg-orange-50 border-orange-200' : 'bg-white border-slate-200'}`}>
        
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nom du matériel</label>
          <input className="w-full border border-slate-300 p-2 rounded-lg text-slate-800 outline-none focus:ring-2 focus:ring-blue-500" 
                 placeholder="ex: Vidéoprojecteur" 
                 value={form.libelle} onChange={e => setForm({...form, libelle: e.target.value})} required />
        </div>

        <div className="w-32">
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Caution (€)</label>
          <input type="number" min="0" className="w-full border border-slate-300 p-2 rounded-lg text-slate-800 outline-none focus:ring-2 focus:ring-blue-500" 
                 placeholder="0"
                 value={form.kaution} onChange={e => setForm({...form, kaution: e.target.value})} required />
        </div>

        <div className="flex items-end gap-2">
          <button type="submit" className={`font-bold py-2 px-6 rounded-lg flex items-center gap-2 text-white transition-all ${editingId ? 'bg-orange-600 hover:bg-orange-700' : 'bg-green-600 hover:bg-green-700'}`}>
            {editingId ? <><Save size={18}/> Mettre à jour</> : <><PlusCircle size={18}/> Ajouter</>}
          </button>
          
          {editingId && (
            <button type="button" onClick={cancelEdit} className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2 px-4 rounded-lg flex items-center gap-2">
              <X size={18}/> Annuler
            </button>
          )}
        </div>
      </form>

      {/* Grille de matériels */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materials.map(m => (
          <div key={m._id} className={`bg-white rounded-xl shadow-sm border p-5 flex flex-col justify-between transition-all ${!m.disponible ? 'opacity-70 border-slate-100' : 'border-slate-200 hover:shadow-md'}`}>
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-800 leading-tight">{m.libelle}</h3>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${m.disponible ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {m.disponible ? 'Disponible' : 'Prêté'}
                </span>
              </div>
              <p className="text-slate-500 text-sm">Caution demandée : <span className="font-bold text-slate-700">{m.kaution} €</span></p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50 flex justify-end gap-2">
              <button onClick={() => startEdit(m)} 
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors" title="Modifier">
                <Edit size={18}/>
              </button>
              
              <button onClick={() => handleDelete(m._id)} 
                      className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors" title="Supprimer">
                <Trash2 size={18}/>
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {materials.length === 0 && (
        <div className="text-center py-12 text-slate-400 italic">Aucun matériel dans le stock.</div>
      )}
    </div>
  );
};

export default MaterialManager;