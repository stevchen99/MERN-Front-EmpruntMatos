import axios from 'axios';

// URL de base (ex: http://localhost:5000/)
const API_URL = import.meta.env.VITE_REACT_APP_API_URL;;

// Endpoints
const PERSONS_ENDPOINT = 'api/persons';
const MATERIALS_ENDPOINT = 'api/materials';
const BORROWINGS_ENDPOINT = 'api/borrowings';

// --- PERSONS CRUD ---
export const getPersons = () => axios.get(`${API_URL}${PERSONS_ENDPOINT}`);
export const createPerson = (data) => axios.post(`${API_URL}${PERSONS_ENDPOINT}`, data);
export const deletePerson = (id) => axios.delete(`${API_URL}${PERSONS_ENDPOINT}/${id}`);
export const updatePerson = (id, data) => axios.put(`${API_URL}${PERSONS_ENDPOINT}/${id}`, data);

// --- MATERIALS CRUD ---
export const getMaterials = () => axios.get(`${API_URL}${MATERIALS_ENDPOINT}`);
export const getMaterialById = (id) => axios.get(`${API_URL}${MATERIALS_ENDPOINT}/${id}`);
export const createMaterial = (data) => axios.post(`${API_URL}${MATERIALS_ENDPOINT}`, data);
export const updateMaterial = (id, data) => axios.put(`${API_URL}${MATERIALS_ENDPOINT}/${id}`, data);
export const deleteMaterial = (id) => axios.delete(`${API_URL}${MATERIALS_ENDPOINT}/${id}`);

// --- BORROWINGS (Logic Spécifique) ---
export const getBorrowings = () => axios.get(`${API_URL}${BORROWINGS_ENDPOINT}`);

// Enregistrer un prêt (Liaison Personne <-> Matériel)
export const addBorrowing = (data) => axios.post(`${API_URL}${BORROWINGS_ENDPOINT}/add`, data);

// Marquer comme rendu (Remet le matériel en disponible)
export const returnMaterial = (borrowingId) => axios.put(`${API_URL}${BORROWINGS_ENDPOINT}/return/${borrowingId}`);