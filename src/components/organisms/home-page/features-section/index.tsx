import React from 'react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: "🤖",
      title: "Automatisation Complète",
      description: "Automatisez vos tâches comptables répétitives et gagnez du temps précieux"
    },
    {
      icon: "📊",
      title: "Rapports Intelligents",
      description: "Générez automatiquement des rapports détaillés et personnalisés"
    },
    {
      icon: "🔍",
      title: "Analyse Prédictive",
      description: "Anticipez les tendances financières avec notre IA prédictive"
    },
    {
      icon: "🛡️",
      title: "Sécurité Maximale",
      description: "Vos données sont protégées par les meilleures technologies de sécurité"
    },
    {
      icon: "🌍",
      title: "Localisation Africaine",
      description: "Optimisé pour les spécificités comptables du marché africain"
    },
    {
      icon: "📱",
      title: "Multi-Plateforme",
      description: "Accessible sur tous vos appareils : web, mobile, tablette"
    }
  ];

  return (
    <section id="fonctionnalites" className="w-full bg-gray-50 py-20">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Fonctionnalités Avancées
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez toutes les fonctionnalités qui font de Compta-AI la solution comptable 
            la plus innovante du marché africain
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-5xl mb-6 text-center">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <button className="bg-blue-800 text-white px-8 py-4 rounded-lg hover:bg-blue-900 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl">
            Découvrir toutes les fonctionnalités
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

