import React from 'react';

const Dashboard: React.FC = () => {
  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with search and add button */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-secondary">Tableau de bord</h1>
            <div className="flex items-center gap-4">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="bg-primary text-white p-2 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-90 transition-colors">
                <span className="text-xl font-bold">+</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Total Patients</h3>
              <span className="text-green-500 text-xs">↗</span>
            </div>
            <p className="text-3xl font-bold text-secondary mb-2">125 200</p>
            <p className="text-sm text-gray-600">92.00%</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Consultations</h3>
              <span className="text-green-500 text-xs">↗</span>
            </div>
            <p className="text-3xl font-bold text-secondary mb-2">125 000</p>
            <p className="text-sm text-gray-600">75%</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Revenus</h3>
              <span className="text-red-500 text-xs">↘</span>
            </div>
            <p className="text-3xl font-bold text-secondary mb-2">175</p>
            <p className="text-sm text-gray-600">20%</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Dépenses</h3>
              <span className="text-green-500 text-xs">↗</span>
            </div>
            <p className="text-3xl font-bold text-secondary mb-2">225</p>
            <p className="text-sm text-gray-600">60.3%</p>
          </div>
        </div>

        {/* Recent Patients Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-secondary mb-6">Derniers patients</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Nom</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Prénom</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date de naissance</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Téléphone</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-light transition-colors">
                  <td className="py-3 px-4">Koffi</td>
                  <td className="py-3 px-4">Jean</td>
                  <td className="py-3 px-4">15/03/1985</td>
                  <td className="py-3 px-4">+225 07 12 34 56 78</td>
                  <td className="py-3 px-4">koffi.jean@email.com</td>
                  <td className="py-3 px-4">
                    <button className="text-primary hover:text-opacity-80 mr-2">Voir</button>
                    <button className="text-primary hover:text-opacity-80">Modifier</button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-light transition-colors">
                  <td className="py-3 px-4">Bamba</td>
                  <td className="py-3 px-4">Marie</td>
                  <td className="py-3 px-4">22/08/1990</td>
                  <td className="py-3 px-4">+225 05 98 76 54 32</td>
                  <td className="py-3 px-4">bamba.marie@email.com</td>
                  <td className="py-3 px-4">
                    <button className="text-primary hover:text-opacity-80 mr-2">Voir</button>
                    <button className="text-primary hover:text-opacity-80">Modifier</button>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-light transition-colors">
                  <td className="py-3 px-4">Diabaté</td>
                  <td className="py-3 px-4">Paul</td>
                  <td className="py-3 px-4">08/12/1978</td>
                  <td className="py-3 px-4">+225 01 23 45 67 89</td>
                  <td className="py-3 px-4">diabate.paul@email.com</td>
                  <td className="py-3 px-4">
                    <button className="text-primary hover:text-opacity-80 mr-2">Voir</button>
                    <button className="text-primary hover:text-opacity-80">Modifier</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;

