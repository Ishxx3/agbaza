import React, { useState } from 'react';

const GestionProduitsPage: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  
  const products = [
    { id: 1, nom: 'Antibiotiques', categorie: 'Médicaments', prix: 5000, quantite: 150 },
    { id: 2, nom: 'Masques chirurgicaux', categorie: 'Fournitures', prix: 1500, quantite: 500 },
    { id: 3, nom: 'Gants latex', categorie: 'Fournitures', prix: 2000, quantite: 300 },
    { id: 4, nom: 'Seringues', categorie: 'Fournitures', prix: 300, quantite: 1000 },
    { id: 5, nom: 'Pansements', categorie: 'Fournitures', prix: 500, quantite: 250 },
  ];

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-secondary">Gestion des produits</h1>
            <div className="flex items-center gap-4">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center gap-2"
              >
                <span className="text-xl font-bold">+</span>
                Ajouter
              </button>
            </div>
          </div>
        </div>

        {/* Add Product Form */}
        {showAddForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-secondary mb-6">Ajouter un produit</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom du produit *</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie *</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Médicaments</option>
                  <option>Fournitures</option>
                  <option>Équipements</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Prix *</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantité *</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold">
                Enregistrer
              </button>
              <button 
                onClick={() => setShowAddForm(false)}
                className="bg-light text-primary px-6 py-2 rounded-lg hover:bg-medium transition-colors font-semibold"
              >
                Annuler
              </button>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Nom</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Catégorie</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Prix</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Quantité</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-light transition-colors">
                    <td className="py-3 px-4">{product.nom}</td>
                    <td className="py-3 px-4">{product.categorie}</td>
                    <td className="py-3 px-4">{product.prix.toLocaleString()} FCFA</td>
                    <td className="py-3 px-4">{product.quantite}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="text-primary hover:text-opacity-80 text-sm">Modifier</button>
                        <button className="text-red-600 hover:text-red-800 text-sm">Supprimer</button>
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

export default GestionProduitsPage;

