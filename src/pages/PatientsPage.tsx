import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PatientsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const patients = [
    { id: 1, nom: 'Koffi', prenom: 'Jean', naissance: '15/03/1985', sexe: 'M', telephone: '+225 07 12 34 56 78', email: 'koffi.jean@email.com' },
    { id: 2, nom: 'Bamba', prenom: 'Marie', naissance: '22/08/1990', sexe: 'F', telephone: '+225 05 98 76 54 32', email: 'bamba.marie@email.com' },
    { id: 3, nom: 'Diabaté', prenom: 'Paul', naissance: '08/12/1978', sexe: 'M', telephone: '+225 01 23 45 67 89', email: 'diabate.paul@email.com' },
    { id: 4, nom: 'Kouassi', prenom: 'Amina', naissance: '05/07/1995', sexe: 'F', telephone: '+225 06 54 32 10 98', email: 'kouassi.amina@email.com' },
    { id: 5, nom: 'Toure', prenom: 'Mohamed', naissance: '12/11/1988', sexe: 'M', telephone: '+225 04 78 90 12 34', email: 'toure.mohamed@email.com' },
  ];

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with search and add button */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h1 className="text-2xl font-bold text-secondary">Gestion des patients</h1>
            <div className="flex items-center gap-4 w-full md:w-auto">
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rechercher un patient..." 
                className="flex-1 md:flex-initial border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button 
                onClick={() => navigate('/patients/add')}
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center gap-2"
              >
                <span className="text-xl font-bold">+</span>
                Ajouter
              </button>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-secondary mb-4">Filtres</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
              <input type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sexe</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Tous</option>
                <option>Masculin</option>
                <option>Féminin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
              <input type="text" placeholder="Ville" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-light text-primary py-2 rounded-lg hover:bg-medium transition-colors font-semibold">
                Appliquer
              </button>
            </div>
          </div>
        </div>

        {/* Patients Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Nom</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Prénom</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date de naissance</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Sexe</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Téléphone</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients
                  .filter(patient => 
                    patient.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    patient.prenom.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((patient) => (
                  <tr key={patient.id} className="border-b border-gray-100 hover:bg-light transition-colors">
                    <td className="py-3 px-4">{patient.nom}</td>
                    <td className="py-3 px-4">{patient.prenom}</td>
                    <td className="py-3 px-4">{patient.naissance}</td>
                    <td className="py-3 px-4">{patient.sexe}</td>
                    <td className="py-3 px-4">{patient.telephone}</td>
                    <td className="py-3 px-4">{patient.email}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => navigate(`/patients/${patient.id}`)}
                          className="text-primary hover:text-opacity-80 text-sm"
                        >
                          Voir
                        </button>
                        <button className="text-primary hover:text-opacity-80 text-sm">Modifier</button>
                        <button className="text-red-600 hover:text-red-800 text-sm">Supprimer</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PatientsPage;

