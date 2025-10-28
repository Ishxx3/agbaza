import React from 'react';

const EtablissementPage: React.FC = () => {
  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-secondary">CHU de Cocody</h1>
              <p className="text-gray-600 mt-1">Établissement: CHU-COC-001</p>
            </div>
            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">
              Paramètres
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Professionnels</h3>
              <span className="text-green-500 text-xs">↗</span>
            </div>
            <p className="text-3xl font-bold text-secondary mb-2">125</p>
            <p className="text-sm text-gray-600">médecins actifs</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Lits disponibles</h3>
              <span className="text-red-500 text-xs">↘</span>
            </div>
            <p className="text-3xl font-bold text-secondary mb-2">45</p>
            <p className="text-sm text-gray-600">sur 500 lits</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Patients ce mois</h3>
              <span className="text-green-500 text-xs">↗</span>
            </div>
            <p className="text-3xl font-bold text-secondary mb-2">1 250</p>
            <p className="text-sm text-gray-600">consultations</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Taux d'occupation</h3>
              <span className="text-green-500 text-xs">↗</span>
            </div>
            <p className="text-3xl font-bold text-secondary mb-2">78%</p>
            <p className="text-sm text-gray-600">performance</p>
          </div>
        </div>

        {/* Services */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-secondary mb-4">Services disponibles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
              <h3 className="font-semibold text-secondary mb-2">Cardiologie</h3>
              <p className="text-sm text-gray-600">5 médecins - 20 lits</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
              <h3 className="font-semibold text-secondary mb-2">Pédiatrie</h3>
              <p className="text-sm text-gray-600">8 médecins - 35 lits</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
              <h3 className="font-semibold text-secondary mb-2">Urgences</h3>
              <p className="text-sm text-gray-600">12 médecins - 60 lits</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
              <h3 className="font-semibold text-secondary mb-2">Chirurgie</h3>
              <p className="text-sm text-gray-600">6 médecins - 40 lits</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
              <h3 className="font-semibold text-secondary mb-2">Maternité</h3>
              <p className="text-sm text-gray-600">10 médecins - 30 lits</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
              <h3 className="font-semibold text-secondary mb-2">Radiologie</h3>
              <p className="text-sm text-gray-600">4 médecins - 15 lits</p>
            </div>
          </div>
        </div>

        {/* Personnel */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-secondary mb-4">Personnel médical</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Nom</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Service</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Spécialité</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Statut</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-light transition-colors">
                  <td className="py-3 px-4">Dr. Kouassi</td>
                  <td className="py-3 px-4">Cardiologie</td>
                  <td className="py-3 px-4">Cardiologue</td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                      Actif
                    </span>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-light transition-colors">
                  <td className="py-3 px-4">Dr. Bamba</td>
                  <td className="py-3 px-4">Pédiatrie</td>
                  <td className="py-3 px-4">Pédiatre</td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                      Actif
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EtablissementPage;

