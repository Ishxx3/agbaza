import React, { useState } from 'react';

const ConsultationsPage: React.FC = () => {
  const [selectedConsultation, setSelectedConsultation] = useState<number | null>(null);

  const consultations = [
    { id: 1, date: '15/10/2024', patient: 'Jean Koffi', motif: 'Consultation de routine', medecin: 'Dr. Kouassi', statut: 'Terminé' },
    { id: 2, date: '16/10/2024', patient: 'Marie Bamba', motif: 'Suivi post-opératoire', medecin: 'Dr. Bamba', statut: 'En attente' },
    { id: 3, date: '17/10/2024', patient: 'Paul Diabaté', motif: 'Contrôle annuel', medecin: 'Dr. Kouassi', statut: 'Programmé' },
  ];

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-secondary">Consultations</h1>
            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center gap-2">
              <span className="text-xl font-bold">+</span>
              Nouvelle consultation
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Consultations List */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-secondary mb-4">Liste des consultations</h2>
            <div className="space-y-3">
              {consultations.map((consultation) => (
                <div
                  key={consultation.id}
                  onClick={() => setSelectedConsultation(consultation.id)}
                  className={`p-4 border border-gray-200 rounded-lg cursor-pointer transition-colors ${
                    selectedConsultation === consultation.id ? 'bg-light border-primary' : 'hover:bg-light'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-secondary">{consultation.patient}</p>
                      <p className="text-sm text-gray-600">{consultation.motif}</p>
                      <p className="text-sm text-gray-500 mt-1">{consultation.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      consultation.statut === 'Terminé' ? 'bg-green-100 text-green-800' :
                      consultation.statut === 'En attente' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {consultation.statut}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">Médecin: {consultation.medecin}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Details Panel */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-secondary mb-4">Détails</h2>
            {selectedConsultation ? (
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-semibold text-secondary">15/10/2024</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Patient</p>
                  <p className="font-semibold text-secondary">Jean Koffi</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Motif</p>
                  <p className="font-semibold text-secondary">Consultation de routine</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Médecin</p>
                  <p className="font-semibold text-secondary">Dr. Kouassi</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Statut</p>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                    Terminé
                  </span>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">Notes</p>
                  <p className="text-sm text-secondary">Patient en bonne santé générale. Tension normale.</p>
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold text-sm">
                    Voir le dossier
                  </button>
                  <button className="flex-1 bg-light text-primary py-2 rounded-lg hover:bg-medium transition-colors font-semibold text-sm">
                    Modifier
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Sélectionnez une consultation pour voir les détails</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationsPage;

