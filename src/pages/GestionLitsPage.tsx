import React from 'react';

const GestionLitsPage: React.FC = () => {
  const stats = {
    total: 120,
    disponibles: 25,
    occupes: 85,
    maintenance: 10,
  };

  const lits = [
    { id: 1, numero: '101', chambre: '101A', statut: 'Occupé', patient: 'Jean Koffi' },
    { id: 2, numero: '102', chambre: '101A', statut: 'Disponible', patient: '-' },
    { id: 3, numero: '103', chambre: '101B', statut: 'Occupé', patient: 'Marie Bamba' },
    { id: 4, numero: '104', chambre: '101B', statut: 'Maintenance', patient: '-' },
  ];

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-secondary">Gestion des lits</h1>
            <div className="flex items-center gap-4">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center gap-2">
                <span className="text-xl font-bold">+</span>
                Ajouter
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-4">Total lits</h3>
            <p className="text-5xl font-bold text-secondary">{stats.total}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-4">Disponibles</h3>
            <p className="text-5xl font-bold text-primary">{stats.disponibles}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-4">Occupés</h3>
            <p className="text-5xl font-bold text-red-600">{stats.occupes}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-4">En maintenance</h3>
            <p className="text-5xl font-bold text-yellow-600">{stats.maintenance}</p>
          </div>
        </div>

        {/* Visual Chart */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-secondary mb-4">Statistiques</h2>
          <div className="flex items-end justify-between h-48">
            {[stats.disponibles, stats.occupes, stats.maintenance].map((height, index) => {
              const colors = ['bg-primary', 'bg-red-600', 'bg-yellow-600'];
              return (
                <div key={index} className="flex-1 mr-2">
                  <div
                    className={`${colors[index]} rounded-t`}
                    style={{ height: `${(height / stats.total) * 100}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-4 text-xs text-gray-500">
            <span>Disponibles</span>
            <span>Occupés</span>
            <span>Maintenance</span>
          </div>
        </div>

        {/* Liste des lits */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Numéro de lit</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Chambre</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Statut</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {lits.map((lit) => (
                  <tr key={lit.id} className="border-b border-gray-100 hover:bg-light transition-colors">
                    <td className="py-3 px-4">{lit.numero}</td>
                    <td className="py-3 px-4">{lit.chambre}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        lit.statut === 'Disponible' 
                          ? 'bg-green-100 text-green-800'
                          : lit.statut === 'Occupé'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {lit.statut}
                      </span>
                    </td>
                    <td className="py-3 px-4">{lit.patient}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="text-primary hover:text-opacity-80 text-sm">Voir</button>
                        <button className="text-primary hover:text-opacity-80 text-sm">Modifier</button>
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

export default GestionLitsPage;

