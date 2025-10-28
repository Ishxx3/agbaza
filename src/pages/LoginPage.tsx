import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<string>('professionnel');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigation vers le dashboard approprié selon le type d'utilisateur
    switch(userType) {
      case 'ministère':
        navigate('/ministere');
        break;
      case 'patient':
        navigate('/patient-app');
        break;
      case 'professionnel':
        navigate('/');
        break;
      case 'etablissement':
        navigate('/etablissement');
        break;
      default:
        navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-neutral flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="bg-light p-4 rounded-full w-16 h-16 flex items-center justify-center">
              <span className="text-primary text-3xl font-bold">+</span>
            </div>
          </div>

          {/* Form */}
          <h2 className="text-2xl font-bold text-secondary mb-6 text-center">Connexion</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Votre email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Votre mot de passe"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
            >
              Se connecter
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="#" className="text-primary hover:text-opacity-80 text-sm">
              Mot de passe oublié ?
            </a>
          </div>
        </div>

        {/* Type d'utilisateur */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <p className="text-sm font-medium text-gray-700 mb-3">Connectez-vous en tant que</p>
          <div className="space-y-2">
            <button 
              onClick={() => setUserType('ministère')}
              className={`w-full py-2 rounded-lg transition-colors text-sm font-semibold ${
                userType === 'ministère' ? 'bg-primary text-white' : 'bg-light text-primary hover:bg-medium'
              }`}
            >
              Ministère
            </button>
            <button 
              onClick={() => setUserType('patient')}
              className={`w-full py-2 rounded-lg transition-colors text-sm font-semibold ${
                userType === 'patient' ? 'bg-primary text-white' : 'bg-light text-primary hover:bg-medium'
              }`}
            >
              Patient
            </button>
            <button 
              onClick={() => setUserType('professionnel')}
              className={`w-full py-2 rounded-lg transition-colors text-sm font-semibold ${
                userType === 'professionnel' ? 'bg-primary text-white' : 'bg-light text-primary hover:bg-medium'
              }`}
            >
              Professionnel de santé
            </button>
            <button 
              onClick={() => setUserType('etablissement')}
              className={`w-full py-2 rounded-lg transition-colors text-sm font-semibold ${
                userType === 'etablissement' ? 'bg-primary text-white' : 'bg-light text-primary hover:bg-medium'
              }`}
            >
              Établissement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

