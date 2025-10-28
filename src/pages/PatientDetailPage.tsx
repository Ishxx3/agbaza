import React from 'react';

const PatientDetailPage: React.FC = () => {
  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-secondary">Dossier médical de Jean Koffi</h1>
              <p className="text-gray-600 mt-1">ID: PAT-001 | Né le 15/03/1985</p>
            </div>
            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">
              Modifier
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Information personnelles */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-secondary mb-4">Informations personnelles</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Nom</p>
                <p className="font-semibold text-secondary">Koffi</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Prénom</p>
                <p className="font-semibold text-secondary">Jean</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date de naissance</p>
                <p className="font-semibold text-secondary">15/03/1985</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Sexe</p>
                <p className="font-semibold text-secondary">Masculin</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Téléphone</p>
                <p className="font-semibold text-secondary">+225 07 12 34 56 78</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold text-secondary">koffi.jean@email.com</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Adresse</p>
                <p className="font-semibold text-secondary">Rue de la Santé, Cocody</p>
              </div>
            </div>
          </div>

          {/* Informations médicales */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-secondary mb-4">Informations médicales</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Groupe sanguin</p>
                <p className="font-semibold text-secondary">O+</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Allergies</p>
                <p className="font-semibold text-secondary">Aucune connue</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Maladies chroniques</p>
                <p className="font-semibold text-secondary">Hypertension</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Chirurgies passées</p>
                <p className="font-semibold text-secondary">Appendicectomie (2010)</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Médicaments en cours</p>
                <p className="font-semibold text-secondary">Antihypertenseurs</p>
              </div>
            </div>
          </div>

          {/* Assurance */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-secondary mb-4">Assurance</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Assureur</p>
                <p className="font-semibold text-secondary">AXA Santé</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Numéro de police</p>
                <p className="font-semibold text-secondary">AXA-2024-001234</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date d'expiration</p>
                <p className="font-semibold text-secondary">31/12/2024</p>
              </div>
            </div>
          </div>
        </div>

        {/* Historique des consultations */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
          <h2 className="text-xl font-bold text-secondary mb-4">Historique des consultations</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Motif</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Médecin</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-light transition-colors">
                  <td className="py-3 px-4">15/10/2024</td>
                  <td className="py-3 px-4">Consultation de routine</td>
                  <td className="py-3 px-4">Dr. Kouassi</td>
                  <td className="py-3 px-4">
                    <button className="text-primary hover:text-opacity-80 text-sm">Voir</button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-light transition-colors">
                  <td className="py-3 px-4">03/09/2024</td>
                  <td className="py-3 px-4">Suivi hypertension</td>
                  <td className="py-3 px-4">Dr. Kouassi</td>
                  <td className="py-3 px-4">
                    <button className="text-primary hover:text-opacity-80 text-sm">Voir</button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-light transition-colors">
                  <td className="py-3 px-4">20/07/2024</td>
                  <td className="py-3 px-4">Examen général</td>
                  <td className="py-3 px-4">Dr. Bamba</td>
                  <td className="py-3 px-4">
                    <button className="text-primary hover:text-opacity-80 text-sm">Voir</button>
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

export default PatientDetailPage;

