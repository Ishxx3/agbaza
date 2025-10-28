import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const InscriptionEtablissementPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Étape 1 - Infos établissement
    nom: '',
    type: '',
    email: '',
    telephone: '',
    motDePasse: '',
    confirmerMotDePasse: '',
    // Étape 2 - Localisation
    adresse: '',
    ville: '',
    region: '',
    // Étape 3 - Capacité
    litsTotal: '',
    services: '',
    // Étape 4 - Documents
    agrement: '',
    responsable: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep((s) => Math.min(5, s + 1));
  const handleBack = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/etablissement');
  };

  return (
    <div className="min-h-screen bg-neutral py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-light p-4 rounded-full w-16 h-16 flex items-center justify-center">
              <span className="text-primary text-4xl font-bold">+</span>
            </div>
            <h1 className="text-3xl font-bold text-secondary">Inscription - Établissement</h1>
          </div>
          <p className="text-gray-600">Étape {step} / 5</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${s <= step ? 'bg-primary text-white' : 'bg-light text-primary'}`}>{s}</div>
                {s < 5 && <div className={`flex-1 h-1 ${s < step ? 'bg-primary' : 'bg-light'}`} />}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Informations établissement</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                <input name="nom" value={formData.nom} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type *</label>
                  <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required>
                    <option value="">Sélectionner</option>
                    <option>Hôpital</option>
                    <option>Centre de santé</option>
                    <option>Clinique</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone *</label>
                  <input name="telephone" value={formData.telephone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe *</label>
                  <input type="password" name="motDePasse" value={formData.motDePasse} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Localisation</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Adresse *</label>
                <input name="adresse" value={formData.adresse} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ville *</label>
                  <input name="ville" value={formData.ville} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Région *</label>
                  <input name="region" value={formData.region} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Capacité & services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre de lits *</label>
                  <input name="litsTotal" value={formData.litsTotal} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Services proposés *</label>
                  <input name="services" value={formData.services} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Documents</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Agrément (réf)</label>
                  <input name="agrement" value={formData.agrement} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Responsable</label>
                  <input name="responsable" value={formData.responsable} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-secondary mb-6">Conditions</h2>
              <div className="p-4 border border-gray-300 rounded-lg">
                <p className="text-sm text-gray-600 mb-4">En vous inscrivant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.</p>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="cgu" required />
                  <label htmlFor="cgu" className="text-sm text-gray-700">J'accepte les termes et conditions *</label>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <button type="button" onClick={handleBack} disabled={step === 1} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Précédent</button>
            {step < 5 ? (
              <button type="button" onClick={handleNext} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors">Suivant</button>
            ) : (
              <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors">S'inscrire</button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default InscriptionEtablissementPage;
