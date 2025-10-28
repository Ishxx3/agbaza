import React, { useState } from 'react';

const PatientAppPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'consultations' | 'dossier' | 'vaccinations'>('dashboard');

  return (
    <div className="min-h-screen bg-light">
      {/* Mobile Header */}
      <div className="bg-primary text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-full w-10 h-10 flex items-center justify-center">
              <span className="text-primary text-xl font-bold">+</span>
            </div>
            <h1 className="text-lg font-bold">Mon Espace</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md p-2 mb-4 flex gap-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 py-2 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-primary text-white' : 'bg-light text-primary'}`}
          >
            Accueil
          </button>
          <button
            onClick={() => setActiveTab('consultations')}
            className={`flex-1 py-2 rounded-lg transition-colors ${activeTab === 'consultations' ? 'bg-primary text-white' : 'bg-light text-primary'}`}
          >
            Consultations
          </button>
          <button
            onClick={() => setActiveTab('dossier')}
            className={`flex-1 py-2 rounded-lg transition-colors ${activeTab === 'dossier' ? 'bg-primary text-white' : 'bg-light text-primary'}`}
          >
            Dossier
          </button>
          <button
            onClick={() => setActiveTab('vaccinations')}
            className={`flex-1 py-2 rounded-lg transition-colors ${activeTab === 'vaccinations' ? 'bg-primary text-white' : 'bg-light text-primary'}`}
          >
            Vaccinations
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-secondary mb-4">Bonjour Jean Koffi</h2>
              <p className="text-gray-600">Bienvenue sur votre espace personnel</p>
            </div>

            {/* 4 cartes comme sur la maquette */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-sm text-gray-600 mb-1">Votre dossier médical</p>
                <p className="text-lg font-bold text-secondary">Complet</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-sm text-gray-600 mb-1">Vos consultations</p>
                <p className="text-2xl font-bold text-primary">12</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-sm text-gray-600 mb-1">Vos ordonnances</p>
                <p className="text-2xl font-bold text-primary">3</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-sm text-gray-600 mb-1">Carnet de vaccination</p>
                <p className="text-lg font-bold text-secondary">À jour</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-secondary mb-4">Consultations récentes</h3>
              <div className="space-y-3">
                <div className="p-3 border border-gray-200 rounded-lg">
                  <p className="font-semibold text-secondary">Consultation de routine</p>
                  <p className="text-sm text-gray-600">15/10/2024 - Dr. Kouassi</p>
                </div>
                <div className="p-3 border border-gray-200 rounded-lg">
                  <p className="font-semibold text-secondary">Contrôle annuel</p>
                  <p className="text-sm text-gray-600">03/09/2024 - Dr. Bamba</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'consultations' && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-secondary mb-4">Mes Consultations</h2>
              
              <div className="space-y-3">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-secondary">Consultation de routine</p>
                      <p className="text-sm text-gray-600">Dr. Kouassi</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                      Terminé
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">15/10/2024</p>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-secondary">Contrôle annuel</p>
                      <p className="text-sm text-gray-600">Dr. Bamba</p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                      En attente
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">20/11/2024</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dossier' && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-secondary mb-4">Mon Dossier Médical</h2>
              
              <div className="space-y-4">
                <div className="border-b border-gray-200 pb-4">
                  <p className="text-sm text-gray-600">Groupe sanguin</p>
                  <p className="font-semibold text-secondary">O+</p>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <p className="text-sm text-gray-600">Allergies</p>
                  <p className="font-semibold text-secondary">Aucune connue</p>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <p className="text-sm text-gray-600">Maladies chroniques</p>
                  <p className="font-semibold text-secondary">Hypertension</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Médicaments en cours</p>
                  <p className="font-semibold text-secondary">Antihypertenseurs</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'vaccinations' && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-secondary mb-4">Mes Vaccinations</h2>
              
              <div className="space-y-3">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <p className="font-semibold text-secondary">COVID-19</p>
                  <p className="text-sm text-gray-600">15/03/2021</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                    Administré
                  </span>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <p className="font-semibold text-secondary">Tétanos</p>
                  <p className="text-sm text-gray-600">10/12/2019</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                    Administré
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-primary p-3 flex justify-around items-center shadow-lg">
          <button className="text-white p-2">
            <span className="text-xl">🏠</span>
          </button>
          <button className="text-white p-2">
            <span className="text-xl">📋</span>
          </button>
          <button className="text-white p-2 bg-white rounded-full w-12 h-12 flex items-center justify-center">
            <span className="text-primary text-2xl font-bold">+</span>
          </button>
          <button className="text-white p-2">
            <span className="text-xl">📁</span>
          </button>
          <button className="text-white p-2">
            <span className="text-xl">💉</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientAppPage;

