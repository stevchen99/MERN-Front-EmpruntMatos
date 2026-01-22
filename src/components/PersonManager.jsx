import { useState, useEffect } from 'react';
import { getPersons, createPerson, deletePerson } from '../services/api';
import { Trash2, UserPlus, AlertTriangle } from 'lucide-react';

const PersonManager = () => {
  const [persons, setPersons] = useState([]);
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', tel: '' });

  // Chargement des données
  const load = async () => {
    try {
      const res = await getPersons();
      setPersons(res.data);
    } catch (err) {
      console.error("Erreur de chargement:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Gestion de l'ajout
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPerson(form);
      setForm({ nom: '', prenom: '', email: '', tel: '' });
      load();
    } catch (err) {
      const msg = err.response?.data?.message || "Erreur lors de l'ajout";
      alert("❌ " + msg);
    }
  };

  // NOUVELLE FONCTION : Gestion de la suppression avec erreur 400
  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette personne ?")) {
      try {
        await deletePerson(id);
        load(); // Rafraîchir la liste si succès
      } catch (err) {
        // Si le backend renvoie une erreur 400 (ex: personne liée à un emprunt)
        const errorMsg = err.response?.data?.message || "Une erreur est survenue.";
        alert("⚠️ " + errorMsg);
      }
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">Gestion des Personnes</h2>
      
      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <input placeholder="Nom" className="border border-slate-300 p-2 rounded-lg text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none" 
               value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} required />
        
        <input placeholder="Prénom" className="border border-slate-300 p-2 rounded-lg text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none" 
               value={form.prenom} onChange={e => setForm({...form, prenom: e.target.value})} required />
        
        <input placeholder="Téléphone" className="border border-slate-300 p-2 rounded-lg text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none" 
               value={form.tel} onChange={e => setForm({...form, tel: e.target.value})} required />
        
        <input placeholder="Email" className="border border-slate-300 p-2 rounded-lg text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none" 
               value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <UserPlus size={18}/> Ajouter
        </button>
      </form>

      {/* Liste */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 p-3 grid grid-cols-3 font-semibold text-slate-600 italic">
          <span>Nom & Prénom</span>
          <span>Email</span>
          <span className="text-right px-4">Action</span>
        </div>

        {persons.length === 0 && <p className="p-6 text-center text-slate-400">Aucune personne enregistrée.</p>}
        
        {persons.map(p => (
          <div key={p._id} className="grid grid-cols-3 p-4 border-b border-slate-100 items-center hover:bg-slate-50 transition-colors">
            <span className="font-medium text-slate-800">{p.nom.toUpperCase()} {p.prenom}</span>
            <span className="text-slate-600">{p.email}</span>
            <div className="text-right px-2">
              <button 
                onClick={() => handleDelete(p._id)} // Utilisation de la nouvelle fonction
                className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors inline-flex items-center"
                title="Supprimer"
              >
                <Trash2 size={18}/>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PersonManager;