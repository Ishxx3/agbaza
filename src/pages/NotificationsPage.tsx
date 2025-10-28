import React from 'react';

const NotificationsPage: React.FC = () => {
  const notifications = [
    { id: 1, title: 'Nouvelle consultation', time: '14:30', value: '125 000', change: '500' },
    { id: 2, title: 'Tests effectués', time: '12:00', value: '4', change: '1131' },
    { id: 3, title: 'Patients admis', time: '10:15', value: '700', change: '645' },
  ];

  return (
    <section className="w-full bg-neutral min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-secondary">Notifications</h1>
        </div>

        {/* Notification Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {notifications.map((notif) => (
            <div key={notif.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-secondary">{notif.title}</h3>
                  <p className="text-sm text-gray-500">{notif.time}</p>
                </div>
              </div>
              <div className="mb-2">
                <p className="text-3xl font-bold text-secondary">{notif.value}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{notif.change}</span>
                <span className="text-green-500 text-xs">↗</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Notifications List */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
          <h2 className="text-xl font-bold text-secondary mb-4">Notifications récentes</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">+</span>
                </div>
                <div>
                  <p className="font-semibold text-secondary">Nouvelle admission</p>
                  <p className="text-sm text-gray-500">Patient admis aujourd'hui</p>
                </div>
              </div>
              <p className="text-sm text-gray-500">Il y a 5 min</p>
            </div>
            
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">+</span>
                </div>
                <div>
                  <p className="font-semibold text-secondary">Consultation programmée</p>
                  <p className="text-sm text-gray-500">Rendez-vous prévu demain</p>
                </div>
              </div>
              <p className="text-sm text-gray-500">Il y a 1h</p>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-light transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">+</span>
                </div>
                <div>
                  <p className="font-semibold text-secondary">Résultats de tests</p>
                  <p className="text-sm text-gray-500">Résultats disponibles</p>
                </div>
              </div>
              <p className="text-sm text-gray-500">Il y a 2h</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotificationsPage;

