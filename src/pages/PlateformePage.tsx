import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PlateformePage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'connexion' | 'inscription'>('connexion');
  const [userType, setUserType] = useState<'patient' | 'etablissement' | 'ministere' | 'professionnel' | null>(null);

  return (
    <div className="min-h-screen bg-neutral flex items-center justify-center py-12 px-4">
      <div className="max-w-6xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Logo and Info */}
          <div className="hidden lg:flex flex-col justify-center">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-light p-4 rounded-full w-16 h-16 flex items-center justify-center">
                  <span className="text-primary text-4xl font-bold">+</span>
                </div>
                <h1 className="text-4xl font-bold text-secondary">agbaza</h1>
              </div>
              <p className="text-2xl text-gray-700 mb-4">Système de gestion médicale</p>
              <p className="text-gray-600">Plateforme complète de gestion des soins de santé</p>
            </div>
            <div className="bg-light rounded-lg p-6">
              <h3 className="text-xl font-bold text-secondary mb-4">Fonctionnalités</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Gestion des patients</li>
                <li>✓ Consultations médicales</li>
                <li>✓ Dossiers médicaux numériques</li>
                <li>✓ Statistiques nationales</li>
                <li>✓ Cartographie médicale</li>
              </ul>
            </div>
          </div>

          {/* Right Side - Auth Forms */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            {/* Tabs */}
            <div className="flex mb-6 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('connexion')}
                className={`flex-1 py-3 font-semibold ${
                  activeTab === 'connexion'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-gray-600'
                }`}
              >
                Connexion
              </button>
              <button
                onClick={() => setActiveTab('inscription')}
                className={`flex-1 py-3 font-semibold ${
                  activeTab === 'inscription'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-gray-600'
                }`}
              >
                Inscription
              </button>
            </div>

            {/* Selection Type - Connexion: 4 rôles, Inscription: uniquement Professionnel & Établissement */}
            {!userType && (
              <div className="space-y-4">
                <p className="text-center text-gray-700 mb-4">
                  {activeTab === 'connexion' 
                    ? 'Connectez-vous en tant que' 
                    : 'Inscrivez-vous en tant que'}
                </p>
                {activeTab === 'connexion' && (
                  <>
                    <button
                      onClick={() => setUserType('ministere')}
                      className="w-full bg-light text-primary py-4 rounded-lg hover:bg-medium transition-colors font-semibold text-left px-4"
                    >
                      🏛️ Ministère
                    </button>
                    <button
                      onClick={() => setUserType('patient')}
                      className="w-full bg-light text-primary py-4 rounded-lg hover:bg-medium transition-colors font-semibold text-left px-4"
                    >
                      👤 Patient (NIP)
                    </button>
                  </>
                )}
                <button
                  onClick={() => setUserType('professionnel')}
                  className="w-full bg-light text-primary py-4 rounded-lg hover:bg-medium transition-colors font-semibold text-left px-4"
                >
                  👨‍⚕️ Professionnel de santé
                </button>
                <button
                  onClick={() => setUserType('etablissement')}
                  className="w-full bg-light text-primary py-4 rounded-lg hover:bg-medium transition-colors font-semibold text-left px-4"
                >
                  🏥 Établissement
                </button>
                {/* Accès Medical Maps pour tous */}
                <div className="pt-4">
                  <div className="flex gap-2">
                    <button onClick={() => navigate('/medical-maps')} className="flex-1 bg-light text-primary py-2 rounded-lg hover:bg-medium transition-colors font-semibold">
                      Medical Maps
                    </button>
                    {/* Mise à jour Maps réservée aux établissements */}
                    <button onClick={() => setUserType('etablissement')} className="flex-1 bg-light text-primary py-2 rounded-lg hover:bg-medium transition-colors font-semibold">
                      Mise à jour Maps (Etablissements)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Form based on type */}
            {userType && (
              <div>
                {activeTab === 'connexion' ? (
                  <div className="space-y-4">
                    {/* Champs selon type */}
                    {userType === 'professionnel' || userType === 'etablissement' ? (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                          <input
                            type="email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Votre email"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
                          <input
                            type="password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Votre mot de passe"
                          />
                        </div>
                        <button
                          onClick={() => {
                            alert('Code à 6 chiffres envoyé à votre email. Code de test : 123456');
                            navigate('/verification-code');
                          }}
                          className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
                        >
                          Se connecter
                        </button>
                      </>
                    ) : null}

                    {userType === 'ministere' ? (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Identifiant</label>
                          <input
                            type="text"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Identifiant"
                          />
                        </div>
                        <button
                          onClick={() => navigate('/ministere')}
                          className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
                        >
                          Se connecter
                        </button>
                      </>
                    ) : null}

                    {userType === 'patient' ? (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">NIP</label>
                          <input
                            type="text"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Votre NIP"
                          />
                        </div>
                        <button
                          onClick={() => navigate('/patient-app')}
                          className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
                        >
                          Se connecter
                        </button>
                      </>
                    ) : null}

                    <a href="#" className="text-center text-primary hover:text-opacity-80 block text-sm">
                      Mot de passe oublié ?
                    </a>
                    <p className="text-xs text-center text-gray-500 mt-4">
                      En cliquant sur le bouton, vous acceptez nos conditions d'utilisations et notre politique de confidentialité
                    </p>
                  </div>
                ) : (
                  <div>
                    <button
                      onClick={() => {
                        if (userType === 'professionnel') navigate('/inscription/professionnel');
                        if (userType === 'etablissement') navigate('/inscription/etablissement');
                      }}
                      className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
                    >
                      Continuer l'inscription
                    </button>
                  </div>
                )}
                
                <button
                  onClick={() => setUserType(null)}
                  className="mt-4 text-center text-gray-600 hover:text-gray-800 block text-sm w-full"
                >
                  ← Retour
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlateformePage;

