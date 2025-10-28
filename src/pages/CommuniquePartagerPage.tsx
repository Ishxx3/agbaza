import React from 'react';

const CommuniquePartagerPage: React.FC = () => {
  const communiques = [
    { id: 1, titre: 'Campagne de vaccination', date: '10/10/2024', statut: 'Publié' },
    { id: 2, titre: 'Prévention paludisme', date: '08/10/2024', statut: 'Brouillon' },
  ];

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-secondary">Partager un communiqué</h1>
              <p className="text-gray-600 mt-1">Sélectionnez un communiqué à partager via divers canaux</p>
            </div>
            <a href="/ministere/communique/nouveau" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">+ Nouveau</a>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Titre</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Statut</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {communiques.map((c) => (
                  <tr key={c.id} className="border-b border-gray-100 hover:bg-light transition-colors">
                    <td className="py-3 px-4">{c.titre}</td>
                    <td className="py-3 px-4">{c.date}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${c.statut === 'Publié' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{c.statut}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="text-primary hover:text-opacity-80 text-sm">Voir</button>
                        <button className="text-primary hover:text-opacity-80 text-sm">Partager (Email)</button>
                        <button className="text-primary hover:text-opacity-80 text-sm">Partager (Plateforme)</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommuniquePartagerPage;
