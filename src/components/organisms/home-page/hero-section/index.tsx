import React from 'react';

const Hero: React.FC = () => {
    return (
        <section id="accueil" className="min-h-screen w-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center py-20">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-800 mb-6">
                        Compta-AI
                    </h1>
                    <p className="text-xl sm:text-2xl lg:text-3xl text-blue-600 mb-4">
                        Intelligence Artificielle Comptable
                    </p>
                    <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        Révolutionnez votre comptabilité avec notre IA qui automatise les tâches complexes 
                        et améliore votre productivité
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="bg-blue-800 text-white px-8 py-3 rounded-lg hover:bg-blue-900 transition-colors text-lg font-semibold">
                            Commencer maintenant
                        </button>
                        <button className="border-2 border-blue-800 text-blue-800 px-8 py-3 rounded-lg hover:bg-blue-800 hover:text-white transition-colors text-lg font-semibold">
                            En savoir plus
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;