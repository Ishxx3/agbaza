import React, { useState } from 'react';

const MedicalMapsPage: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string>('abidjan');

  const regions = [
    { id: 'abidjan', name: 'Abidjan', establishments: 450, professionals: 3200 },
    { id: 'bouake', name: 'Bouaké', establishments: 180, professionals: 950 },
    { id: 'sanpedro', name: 'San-Pédro', establishments: 95, professionals: 420 },
    { id: 'korhogo', name: 'Korhogo', establishments: 130, professionals: 680 },
    { id: 'man', name: 'Man', establishments: 88, professionals: 380 },
  ];

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-secondary">Medical Maps</h1>
              <p className="text-gray-600 mt-1">Cartographie des établissements de santé</p>
            </div>
            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">
              Exporter les données
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Filtres */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-bold text-secondary mb-4">Filtres</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type d'établissement</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Tous</option>
                  <option>Hôpitaux</option>
                  <option>Centres de santé</option>
                  <option>Cliniques</option>
                  <option>Pharmacies</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Région</label>
                <select 
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="abidjan">Abidjan</option>
                  <option value="bouake">Bouaké</option>
                  <option value="sanpedro">San-Pédro</option>
                  <option value="korhogo">Korhogo</option>
                  <option value="man">Man</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rayon de recherche (km)</label>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  defaultValue="50"
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0</span>
                  <span>100</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">
                Appliquer
              </button>
            </div>
          </div>

          {/* Carte et Liste */}
          <div className="lg:col-span-3 space-y-6">
            {/* Carte */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-secondary mb-4">Carte des établissements</h2>
              <div className="bg-light rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🗺️</div>
                  <p className="text-gray-600">Carte interactive des établissements de santé</p>
                  <p className="text-sm text-gray-500 mt-2">Région: {selectedRegion}</p>
                </div>
              </div>
            </div>

            {/* Statistiques par région */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {regions.map((region) => (
                <div key={region.id} className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold text-secondary mb-4">{region.name}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Établissements</span>
                      <span className="font-bold text-primary">{region.establishments}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Professionnels</span>
                      <span className="font-bold text-primary">{region.professionals}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Liste des établissements */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-secondary mb-4">Établissements proches</h2>
              <div className="space-y-3">
                <div className="p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
                  <h3 className="font-semibold text-secondary">CHU de Cocody</h3>
                  <p className="text-sm text-gray-600">Établissement hospitalier public</p>
                  <p className="text-sm text-gray-500">Distance: 2.5 km</p>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
                  <h3 className="font-semibold text-secondary">Centre Hospitalier Universitaire</h3>
                  <p className="text-sm text-gray-600">Établissement hospitalier public</p>
                  <p className="text-sm text-gray-500">Distance: 5.8 km</p>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
                  <h3 className="font-semibold text-secondary">Clinique Bon Séjour</h3>
                  <p className="text-sm text-gray-600">Établissement privé</p>
                  <p className="text-sm text-gray-500">Distance: 3.2 km</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MedicalMapsPage;

