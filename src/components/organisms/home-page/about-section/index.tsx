import React from 'react';
import H3Title from '../../../atoms/text/H3Title';

const About: React.FC = () => {
  return (
    <section id="apropos" className="w-full bg-white py-20">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <H3Title className='font-bold text-[#333333] mb-6 text-3xl sm:text-4xl'>
            À propos de Compta-AI
          </H3Title>
          <p className="text-lg sm:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Compta-AI est une solution d'intelligence artificielle comptable révolutionnaire 
            développée par IMPACT PRINT OF AFRICA pour automatiser et simplifier les tâches comptables complexes.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🤖</div>
            <h4 className="font-semibold text-blue-800 mb-3 text-lg">IA Comptable</h4>
            <p className="text-gray-600">Automatisation intelligente des tâches comptables répétitives</p>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📈</div>
            <h4 className="font-semibold text-green-800 mb-3 text-lg">Analyse Intelligente</h4>
            <p className="text-gray-600">Analyse automatique et prédictive des données financières</p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h4 className="font-semibold text-purple-800 mb-3 text-lg">Rapports Automatisés</h4>
            <p className="text-gray-600">Génération automatique de rapports comptables détaillés</p>
          </div>
          
          <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🔒</div>
            <h4 className="font-semibold text-red-800 mb-3 text-lg">Sécurité Avancée</h4>
            <p className="text-gray-600">Protection maximale de vos données financières sensibles</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;