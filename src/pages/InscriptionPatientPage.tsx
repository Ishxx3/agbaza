import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const InscriptionPatientPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Étape 1 - Informations personnelles
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    motDePasse: '',
    confirmerMotDePasse: '',
    // Étape 2 - Adresse
    adresse: '',
    ville: '',
    codePostal: '',
    pays: '',
    // Étape 3 - Informations médicales Partie 1
    groupeSanguin: '',
    allergies: '',
    maladiesChroniques: '',
    // Étape 4 - Informations médicales Partie 2
    antecedentsChirurgicaux: '',
    medicamentsActuels: '',
    // Étape 5 - Contact d'urgence
    nomContact: '',
    relationContact: '',
    telephoneContact: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (step < 6) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/patient-app');
  };

  return (
    <div className="min-h-screen bg-neutral py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-light p-4 rounded-full w-16 h-16 flex items-center justify-center">
              <span className="text-primary text-4xl font-bold">+</span>
            </div>
            <h1 className="text-3xl font-bold text-secondary">Inscription Patient</h1>
          </div>
          <p className="text-gray-600">Étape {step} / 6</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  s <= step ? 'bg-primary text-white' : 'bg-light text-primary'
                }`}>
                  {s}
                </div>
                {s < 6 && <div className={`flex-1 h-1 ${s < step ? 'bg-primary' : 'bg-light'}`} />}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
          {/* Étape 1 - Informations personnelles */}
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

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
                <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe *</label>
                <input
                  type="password"
                  name="motDePasse"
                  value={formData.motDePasse}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe *</label>
                <input
                  type="password"
                  name="confirmerMotDePasse"
                  value={formData.confirmerMotDePasse}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          )}

          {/* Étape 2 - Adresse */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Adresse</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Adresse *</label>
                <input
                  type="text"
                  name="adresse"
                  value={formData.adresse}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ville *</label>
                  <input
                    type="text"
                    name="ville"
                    value={formData.ville}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Code postal</label>
                  <input
                    type="text"
                    name="codePostal"
                    value={formData.codePostal}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pays *</label>
                <input
                  type="text"
                  name="pays"
                  value={formData.pays}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          )}

          {/* Étape 3 - Informations médicales Partie 1 */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Informations médicales (1/2)</h2>
              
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
            </div>
          )}

          {/* Étape 4 - Informations médicales Partie 2 */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Informations médicales (2/2)</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Antécédents chirurgicaux</label>
                <input
                  type="text"
                  name="antecedentsChirurgicaux"
                  value={formData.antecedentsChirurgicaux}
                  onChange={handleChange}
                  placeholder="Ex: Appendicectomie (2010)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Médicaments actuels</label>
                <input
                  type="text"
                  name="medicamentsActuels"
                  value={formData.medicamentsActuels}
                  onChange={handleChange}
                  placeholder="Ex: Antihypertenseurs"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          )}

          {/* Étape 5 - Contact d'urgence */}
          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Contact d'urgence</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom du contact *</label>
                <input
                  type="text"
                  name="nomContact"
                  value={formData.nomContact}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Relation *</label>
                <select
                  name="relationContact"
                  value={formData.relationContact}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Sélectionner</option>
                  <option value="Epoux">Époux/Épouse</option>
                  <option value="Parent">Parent</option>
                  <option value="Enfant">Enfant</option>
                  <option value="Frere">Frère/Sœur</option>
                  <option value="Ami">Ami(e)</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone du contact *</label>
                <input
                  type="tel"
                  name="telephoneContact"
                  value={formData.telephoneContact}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          )}

          {/* Étape 6 - Conditions */}
          {step === 6 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Conditions d'utilisation</h2>
              
              <div className="p-4 border border-gray-300 rounded-lg">
                <p className="text-sm text-gray-600 mb-4">
                  En vous inscrivant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
                </p>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="conditions" required />
                  <label htmlFor="conditions" className="text-sm text-gray-700">
                    J'accepte les termes et conditions *
                  </label>
                </div>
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
            {step < 6 ? (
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
                S'inscrire
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default InscriptionPatientPage;

