import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddPatientPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Informations personnelles
    nom: '',
    prenom: '',
    dateNaissance: '',
    adresse: '',
    telephone: '',
    email: '',
    sexe: '',
    
    // Informations médicales
    groupeSanguin: '',
    allergies: '',
    maladiesChroniques: '',
    chirurgies: '',
    
    // Assurance
    assureur: '',
    numeroPolice: '',
    
    // Contact d'urgence
    contactNom: '',
    contactRelation: '',
    contactTelephone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigation vers le détail du patient
    navigate('/patients/1');
  };

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    s <= step ? 'bg-primary text-white' : 'bg-light text-primary'
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div className={`w-20 h-1 ${s < step ? 'bg-primary' : 'bg-light'}`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            <span className={step >= 1 ? 'text-primary font-semibold' : 'text-gray-500'}>
              Informations personnelles
            </span>
            <span className={step >= 2 ? 'text-primary font-semibold' : 'text-gray-500'}>
              Informations médicales
            </span>
            <span className={step >= 3 ? 'text-primary font-semibold' : 'text-gray-500'}>
              Assurances
            </span>
            <span className={step >= 4 ? 'text-primary font-semibold' : 'text-gray-500'}>
              Contact d'urgence
            </span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
          {/* Step 1: Informations personnelles */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Informations personnelles</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date de naissance *</label>
                <input
                  type="date"
                  name="dateNaissance"
                  value={formData.dateNaissance}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sexe *</label>
                <select
                  name="sexe"
                  value={formData.sexe}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Sélectionner</option>
                  <option value="M">Masculin</option>
                  <option value="F">Féminin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                <input
                  type="text"
                  name="adresse"
                  value={formData.adresse}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone *</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Informations médicales */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Informations médicales</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Groupe sanguin</label>
                <select
                  name="groupeSanguin"
                  value={formData.groupeSanguin}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Sélectionner</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
                <input
                  type="text"
                  name="allergies"
                  value={formData.allergies}
                  onChange={handleChange}
                  placeholder="Ex: Aucune connue"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Maladies chroniques</label>
                <input
                  type="text"
                  name="maladiesChroniques"
                  value={formData.maladiesChroniques}
                  onChange={handleChange}
                  placeholder="Ex: Hypertension, Diabète"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Chirurgies passées</label>
                <input
                  type="text"
                  name="chirurgies"
                  value={formData.chirurgies}
                  onChange={handleChange}
                  placeholder="Ex: Appendicectomie (2010)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          )}

          {/* Step 3: Assurances */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Informations d'assurance</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assureur</label>
                <input
                  type="text"
                  name="assureur"
                  value={formData.assureur}
                  onChange={handleChange}
                  placeholder="Ex: AXA Santé"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Numéro de police</label>
                <input
                  type="text"
                  name="numeroPolice"
                  value={formData.numeroPolice}
                  onChange={handleChange}
                  placeholder="Ex: AXA-2024-001234"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          )}

          {/* Step 4: Contact d'urgence */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Contact d'urgence</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom du contact *</label>
                <input
                  type="text"
                  name="contactNom"
                  value={formData.contactNom}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Relation *</label>
                <select
                  name="contactRelation"
                  value={formData.contactRelation}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Sélectionner</option>
                  <option value="Epoux/Epouse">Époux/Épouse</option>
                  <option value="Parent">Parent</option>
                  <option value="Enfant">Enfant</option>
                  <option value="Frere/Soeur">Frère/Sœur</option>
                  <option value="Ami(e)">Ami(e)</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone du contact *</label>
                <input
                  type="tel"
                  name="contactTelephone"
                  value={formData.contactTelephone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-between mt-8">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Précédent
            </button>
            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
              >
                Suivant
              </button>
            ) : (
              <button
                type="submit"
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
              >
                Ajouter le dossier
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddPatientPage;

