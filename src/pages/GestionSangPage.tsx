import React, { useState } from 'react';

const GestionSangPage: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);

  const stocks = [
    { id: 1, groupe: 'O+', quantite: 120, peremption: '15/12/2024', statut: 'OK' },
    { id: 2, groupe: 'A+', quantite: 90, peremption: '30/11/2024', statut: 'OK' },
    { id: 3, groupe: 'B+', quantite: 40, peremption: '10/11/2024', statut: 'Faible' },
    { id: 4, groupe: 'AB-', quantite: 10, peremption: '05/11/2024', statut: 'Critique' },
  ];

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-secondary">Gestion du sang</h1>
            <div className="flex items-center gap-4">
              <input type="text" placeholder="Rechercher..." className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
              <button onClick={() => setShowAddForm(!showAddForm)} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center gap-2">
                <span className="text-xl font-bold">+</span>
                Ajouter
              </button>
            </div>
          </div>
        </div>

        {/* Add Stock Form */}
        {showAddForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-secondary mb-6">Ajouter un stock de sang</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Groupe *</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>O+</option>
                  <option>O-</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantité (poches) *</label>
                <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date de péremption *</label>
                <input type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="flex items-end">
                <button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">Enregistrer</button>
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-4">Stock total</h3>
            <p className="text-5xl font-bold text-secondary">260</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-4">Groupes critiques</h3>
            <p className="text-5xl font-bold text-red-600">2</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-4">Poches à expirer (30j)</h3>
            <p className="text-5xl font-bold text-yellow-600">18</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-4">Poches distribuées (mois)</h3>
            <p className="text-5xl font-bold text-primary">74</p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Groupe</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Quantité</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Péremption</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Statut</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {stocks.map((sang) => (
                  <tr key={sang.id} className="border-b border-gray-100 hover:bg-light transition-colors">
                    <td className="py-3 px-4">{sang.groupe}</td>
                    <td className="py-3 px-4">{sang.quantite}</td>
                    <td className="py-3 px-4">{sang.peremption}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        sang.statut === 'OK' ? 'bg-green-100 text-green-800' :
                        sang.statut === 'Faible' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                      }`}>{sang.statut}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="text-primary hover:text-opacity-80 text-sm">Voir</button>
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

export default GestionSangPage;
