import React, { useState } from 'react';

const MiseAJourMapsPage: React.FC = () => {
  const [updates, setUpdates] = useState([
    { id: 1, name: 'CHU de Cocody', region: 'Abidjan', type: 'Hôpital', status: 'En attente', date: '15/10/2024' },
    { id: 2, name: 'Centre de santé Attoban', region: 'Abidjan', type: 'Centre de santé', status: 'Validé', date: '14/10/2024' },
    { id: 3, name: 'Clinique Riviera', region: 'Abidjan', type: 'Clinique', status: 'En attente', date: '13/10/2024' },
  ]);

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-secondary">Mise à jour Maps</h1>
              <p className="text-gray-600 mt-1">Gestion des mises à jour des établissements sur la carte</p>
            </div>
            <div className="flex gap-2">
              <button className="bg-light text-primary px-6 py-2 rounded-lg hover:bg-medium transition-colors font-semibold">
                Exporter
              </button>
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">
                + Nouvelle demande
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-sm text-gray-600 mb-2">Demandes en attente</p>
            <p className="text-3xl font-bold text-secondary">12</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-sm text-gray-600 mb-2">Demandes validées</p>
            <p className="text-3xl font-bold text-primary">28</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-sm text-gray-600 mb-2">Mises à jour ce mois</p>
            <p className="text-3xl font-bold text-secondary">145</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-sm text-gray-600 mb-2">Taux de validation</p>
            <p className="text-3xl font-bold text-primary">87%</p>
          </div>
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Tous</option>
                <option>En attente</option>
                <option>Validé</option>
                <option>Rejeté</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Région</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Toutes</option>
                <option>Abidjan</option>
                <option>Bouaké</option>
                <option>San-Pédro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Tous</option>
                <option>Hôpital</option>
                <option>Centre de santé</option>
                <option>Clinique</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">
                Rechercher
              </button>
            </div>
          </div>
        </div>

        {/* Liste des demandes */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-secondary mb-6">Demandes de mise à jour</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Établissement</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Région</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Statut</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {updates.map((update) => (
                  <tr key={update.id} className="border-b border-gray-100 hover:bg-light transition-colors">
                    <td className="py-3 px-4">{update.name}</td>
                    <td className="py-3 px-4">{update.region}</td>
                    <td className="py-3 px-4">{update.type}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        update.status === 'Validé' 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {update.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">{update.date}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="text-primary hover:text-opacity-80 text-sm">Voir</button>
                        {update.status === 'En attente' && (
                          <>
                            <button className="text-green-600 hover:text-green-800 text-sm">Valider</button>
                            <button className="text-red-600 hover:text-red-800 text-sm">Rejeter</button>
                          </>
                        )}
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

export default MiseAJourMapsPage;

