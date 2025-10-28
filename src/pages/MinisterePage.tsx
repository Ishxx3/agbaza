import React from 'react';

const MinisterePage: React.FC = () => {
  const statsMinistere = [
    { title: 'Établissements enregistrés', value: '125 200', change: '+5.2%', trend: 'up' },
    { title: 'Professionnels actifs', value: '25 000', change: '+12.5%', trend: 'up' },
    { title: 'Patients enregistrés', value: '1 250 000', change: '+8.3%', trend: 'up' },
    { title: 'Consultations ce mois', value: '850 000', change: '+15.7%', trend: 'up' },
  ];

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-secondary">Tableau de bord - Ministère</h1>
          <p className="text-gray-600 mt-2">Vue d'ensemble du système de santé national</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {statsMinistere.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-600">{stat.title}</h3>
                <span className={`text-xs ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-3xl font-bold text-secondary mb-2">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-secondary mb-4">Évolution des établissements</h2>
            <div className="flex items-end justify-between h-48">
              {[65, 80, 75, 90, 85, 95, 100].map((height, index) => (
                <div key={index} className="flex-1 mr-2">
                  <div
                    className="bg-primary rounded-t"
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-gray-500">
              <span>Jan</span>
              <span>Fév</span>
              <span>Mar</span>
              <span>Avr</span>
              <span>Mai</span>
              <span>Juin</span>
              <span>Juil</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-secondary mb-4">Répartition par région</h2>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Abidjan</span>
                  <span className="text-sm font-semibold">35%</span>
                </div>
                <div className="w-full bg-light rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '35%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Bouaké</span>
                  <span className="text-sm font-semibold">25%</span>
                </div>
                <div className="w-full bg-light rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '25%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">San-Pédro</span>
                  <span className="text-sm font-semibold">15%</span>
                </div>
                <div className="w-full bg-light rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '15%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Autres</span>
                  <span className="text-sm font-semibold">25%</span>
                </div>
                <div className="w-full bg-light rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '25%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Établissements par type */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-secondary mb-4">Établissements par type</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="text-lg font-semibold text-secondary mb-2">Hôpitaux</h3>
              <p className="text-3xl font-bold text-primary">45</p>
              <p className="text-sm text-gray-600 mt-2">Centres hospitaliers régionaux</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="text-lg font-semibold text-secondary mb-2">Centres de santé</h3>
              <p className="text-3xl font-bold text-primary">520</p>
              <p className="text-sm text-gray-600 mt-2">Centres de santé primaires</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="text-lg font-semibold text-secondary mb-2">Cliniques</h3>
              <p className="text-3xl font-bold text-primary">890</p>
              <p className="text-sm text-gray-600 mt-2">Cliniques privées</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MinisterePage;

